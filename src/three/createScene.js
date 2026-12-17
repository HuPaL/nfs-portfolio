import * as THREE from 'three'
import { CHAPTERS } from '../data/chapters'
import { state } from '../store'

/**
 * Builds the procedural NFS-style highway scene on the given canvas and starts
 * the render loop. Telemetry (speed, gear, N2O) is written to the shared `state`.
 * Returns a small imperative API for the Vue layer.
 */
export function createScene(canvas) {
  let scene, camera, renderer
  let carGroup, bodyMat, accentMat, neonMat, spoilerMesh
  let policeCar, policeRedLight, policeBlueLight, policeRedMesh, policeBlueMesh
  let ambientLight, sunLight, neonUnderLight
  const wheels = []
  const roadLines = []
  const buildings = []
  const streetLights = []
  const nitroFlames = []

  let currentChapterIdx = 0
  let targetLaneX = 1.8
  let currentLaneX = 1.8
  const first = CHAPTERS[0]
  const targetBodyColor = new THREE.Color(first.carConfig.bodyColor)
  const targetAccentColor = new THREE.Color(first.carConfig.accentColor)
  const targetNeonColor = new THREE.Color(first.carConfig.neonColor)
  const targetSkyColor = new THREE.Color(first.envConfig.skyColor)
  const targetFogColor = new THREE.Color(first.envConfig.fogColor)
  const targetBuildingColor = new THREE.Color(first.envConfig.buildingColor)
  const targetWindowColor = new THREE.Color(first.envConfig.windowEmissive)

  const baseSpeed = 0.75
  let scrollVelocity = 0
  let nitroTimer = 0
  let mouseNormX = 0
  let mouseNormY = 0
  let rafId = 0

  // ---------------------------------------------------------------- setup
  function init() {
    scene = new THREE.Scene()
    scene.background = new THREE.Color(first.envConfig.skyColor)
    scene.fog = new THREE.FogExp2(first.envConfig.fogColor, first.envConfig.fogDensity)

    camera = new THREE.PerspectiveCamera(58, window.innerWidth / window.innerHeight, 0.1, 220)
    camera.position.set(0, 3.2, 8.2)

    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' })
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

    ambientLight = new THREE.AmbientLight(0xffffff, 0.55)
    scene.add(ambientLight)

    sunLight = new THREE.DirectionalLight(first.envConfig.sunColor, 1.35)
    sunLight.position.set(12, 22, 10)
    scene.add(sunLight)

    const rimLight = new THREE.DirectionalLight(0x38bdf8, 0.5)
    rimLight.position.set(-10, 8, -15)
    scene.add(rimLight)

    buildHighwayEnvironment()
    buildHeroCar()
    buildPoliceInterceptor()
  }

  function buildHighwayEnvironment() {
    // Asphalt road surface
    const road = new THREE.Mesh(
      new THREE.PlaneGeometry(14, 240),
      new THREE.MeshStandardMaterial({ color: 0x161618, roughness: 0.78, metalness: 0.15 })
    )
    road.rotation.x = -Math.PI / 2
    road.position.z = -90
    scene.add(road)

    // Concrete barriers
    const barrierGeo = new THREE.BoxGeometry(1.1, 0.85, 240)
    const barrierMat = new THREE.MeshStandardMaterial({ color: 0x2c2825, roughness: 0.9 })

    const leftBarrier = new THREE.Mesh(barrierGeo, barrierMat)
    leftBarrier.position.set(-7.4, 0.42, -90)
    scene.add(leftBarrier)

    const rightBarrier = new THREE.Mesh(barrierGeo, barrierMat)
    rightBarrier.position.set(7.4, 0.42, -90)
    scene.add(rightBarrier)

    // Dashed lane lines
    const dashGeo = new THREE.PlaneGeometry(0.18, 3.2)
    const dashMat = new THREE.MeshBasicMaterial({ color: 0xf59e0b })
    for (let i = 0; i < 28; i++) {
      const dash = new THREE.Mesh(dashGeo, dashMat)
      dash.rotation.x = -Math.PI / 2
      dash.position.set(0, 0.02, 15 - i * 8)
      scene.add(dash)
      roadLines.push(dash)
    }

    // Buildings & street lights along both sides
    const bldgMat = new THREE.MeshStandardMaterial({
      color: first.envConfig.buildingColor,
      emissive: first.envConfig.windowEmissive,
      emissiveIntensity: 0.12,
      roughness: 0.7
    })
    const poleMat = new THREE.MeshStandardMaterial({ color: 0x3f3f46, metalness: 0.6 })
    const lampMat = new THREE.MeshBasicMaterial({ color: 0xfde68a })

    for (let i = 0; i < 36; i++) {
      const zPos = 12 - i * 6.5

      ;[-1, 1].forEach((side) => {
        const width = 4 + Math.random() * 4
        const depth = 4.5 + Math.random() * 2
        const height = 8 + Math.random() * 24
        const mesh = new THREE.Mesh(new THREE.BoxGeometry(width, height, depth), bldgMat)
        mesh.position.set(side * (11.5 + width * 0.5 + Math.random() * 2), height * 0.5, zPos)
        scene.add(mesh)
        buildings.push(mesh)
      })

      if (i % 2 === 0) {
        ;[-6.8, 6.8].forEach((xPos) => {
          const poleGroup = new THREE.Group()
          const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 5.5, 6), poleMat)
          pole.position.y = 2.75
          poleGroup.add(pole)

          const arm = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.08, 0.08), poleMat)
          arm.position.set(xPos < 0 ? 0.6 : -0.6, 5.45, 0)
          poleGroup.add(arm)

          const bulb = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.1, 0.2), lampMat)
          bulb.position.set(xPos < 0 ? 1.1 : -1.1, 5.38, 0)
          poleGroup.add(bulb)

          poleGroup.position.set(xPos, 0, zPos)
          scene.add(poleGroup)
          streetLights.push(poleGroup)
        })
      }
    }
  }

  function buildHeroCar() {
    carGroup = new THREE.Group()

    bodyMat = new THREE.MeshStandardMaterial({ color: first.carConfig.bodyColor, metalness: 0.72, roughness: 0.22 })
    accentMat = new THREE.MeshStandardMaterial({ color: first.carConfig.accentColor, metalness: 0.55, roughness: 0.3 })
    const glassMat = new THREE.MeshStandardMaterial({ color: 0x09090b, metalness: 0.9, roughness: 0.1 })
    neonMat = new THREE.MeshBasicMaterial({ color: first.carConfig.neonColor })

    // Lower chassis
    const chassis = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.56, 4.45), bodyMat)
    chassis.position.y = 0.56
    carGroup.add(chassis)

    // Racing vinyl stripes
    const stripeLeft = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.58, 4.48), accentMat)
    stripeLeft.position.set(-0.42, 0.565, 0)
    carGroup.add(stripeLeft)

    const stripeRight = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.58, 4.48), accentMat)
    stripeRight.position.set(0.42, 0.565, 0)
    carGroup.add(stripeRight)

    // Side skirts
    const sideSkirts = new THREE.Mesh(new THREE.BoxGeometry(2.16, 0.16, 3.8), accentMat)
    sideSkirts.position.y = 0.32
    carGroup.add(sideSkirts)

    // Cabin / roof
    const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.62, 0.48, 2.15), glassMat)
    cabin.position.set(0, 1.02, -0.15)
    carGroup.add(cabin)

    const roofCap = new THREE.Mesh(new THREE.BoxGeometry(1.54, 0.08, 1.45), bodyMat)
    roofCap.position.set(0, 1.26, -0.2)
    carGroup.add(roofCap)

    // Rear GT spoiler wing
    const wingGroup = new THREE.Group()
    const strutGeo = new THREE.BoxGeometry(0.08, 0.36, 0.22)
    const strutL = new THREE.Mesh(strutGeo, accentMat)
    strutL.position.set(-0.62, 0.18, 0)
    const strutR = new THREE.Mesh(strutGeo, accentMat)
    strutR.position.set(0.62, 0.18, 0)
    const blade = new THREE.Mesh(new THREE.BoxGeometry(1.96, 0.07, 0.34), accentMat)
    blade.position.y = 0.36
    wingGroup.add(strutL, strutR, blade)
    wingGroup.position.set(0, 0.84, 1.92)
    carGroup.add(wingGroup)
    spoilerMesh = wingGroup

    // Headlights & taillights
    const headMat = new THREE.MeshBasicMaterial({ color: 0xe0f2fe })
    const tailMat = new THREE.MeshBasicMaterial({ color: 0xef4444 })
    ;[-0.72, 0.72].forEach((x) => {
      const hl = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.14, 0.08), headMat)
      hl.position.set(x, 0.62, -2.23)
      carGroup.add(hl)

      const tl = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.15, 0.08), tailMat)
      tl.position.set(x, 0.65, 2.23)
      carGroup.add(tl)
    })

    // Twin exhaust pipes + nitro flames
    const exhaustMat = new THREE.MeshStandardMaterial({ color: 0x71717a, metalness: 0.9 })
    const flameMat = new THREE.MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.9 })
    ;[-0.52, 0.52].forEach((x) => {
      const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.25, 8), exhaustMat)
      pipe.rotation.x = Math.PI / 2
      pipe.position.set(x, 0.32, 2.25)
      carGroup.add(pipe)

      const flame = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.95, 8), flameMat)
      flame.rotation.x = Math.PI / 2
      flame.position.set(x, 0.32, 2.75)
      flame.scale.set(0.01, 0.01, 0.01)
      carGroup.add(flame)
      nitroFlames.push(flame)
    })

    // Underglow neon strip & point light
    const neonBar = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 3.9), neonMat)
    neonBar.rotation.x = -Math.PI / 2
    neonBar.position.y = 0.04
    carGroup.add(neonBar)

    neonUnderLight = new THREE.PointLight(first.carConfig.neonColor, 1.8, 7)
    neonUnderLight.position.set(0, 0.35, 0)
    carGroup.add(neonUnderLight)

    // 4 wheels
    const tireGeo = new THREE.CylinderGeometry(0.38, 0.38, 0.28, 16)
    tireGeo.rotateZ(Math.PI / 2)
    const tireMat = new THREE.MeshStandardMaterial({ color: 0x111113, roughness: 0.85 })
    const rimGeo = new THREE.CylinderGeometry(0.24, 0.24, 0.3, 10)
    rimGeo.rotateZ(Math.PI / 2)
    const rimMat = new THREE.MeshStandardMaterial({ color: 0xd4d4d8, metalness: 0.85, roughness: 0.2 })

    ;[
      [-1.02, 0.38, -1.38],
      [1.02, 0.38, -1.38],
      [-1.02, 0.38, 1.38],
      [1.02, 0.38, 1.38]
    ].forEach((pos) => {
      const wGroup = new THREE.Group()
      wGroup.add(new THREE.Mesh(tireGeo, tireMat))
      wGroup.add(new THREE.Mesh(rimGeo, rimMat))
      wGroup.position.set(...pos)
      carGroup.add(wGroup)
      wheels.push(wGroup)
    })

    carGroup.position.set(currentLaneX, 0, 1.2)
    scene.add(carGroup)
  }

  function buildPoliceInterceptor() {
    policeCar = new THREE.Group()

    const pdBlackMat = new THREE.MeshStandardMaterial({ color: 0x09090b, metalness: 0.6, roughness: 0.3 })
    const pdWhiteMat = new THREE.MeshStandardMaterial({ color: 0xf4f4f5, metalness: 0.4, roughness: 0.35 })
    const glassMat = new THREE.MeshStandardMaterial({ color: 0x09090b, metalness: 0.9, roughness: 0.1 })

    const chassis = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.54, 4.3), pdBlackMat)
    chassis.position.y = 0.54
    policeCar.add(chassis)

    const doors = new THREE.Mesh(new THREE.BoxGeometry(2.04, 0.52, 1.75), pdWhiteMat)
    doors.position.set(0, 0.55, -0.1)
    policeCar.add(doors)

    const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.58, 0.46, 2.05), glassMat)
    cabin.position.set(0, 1.0, -0.12)
    policeCar.add(cabin)

    const roof = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.08, 1.45), pdWhiteMat)
    roof.position.set(0, 1.24, -0.14)
    policeCar.add(roof)

    const headMat = new THREE.MeshBasicMaterial({ color: 0xfef08a })
    const tailMat = new THREE.MeshBasicMaterial({ color: 0xef4444 })
    ;[-0.7, 0.7].forEach((x) => {
      const hl = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.13, 0.08), headMat)
      hl.position.set(x, 0.6, -2.16)
      policeCar.add(hl)

      const tl = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.13, 0.08), tailMat)
      tl.position.set(x, 0.62, 2.16)
      policeCar.add(tl)
    })

    // Lightbar
    const barBase = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.08, 0.28), pdBlackMat)
    barBase.position.set(0, 1.32, -0.15)
    policeCar.add(barBase)

    const redMat = new THREE.MeshBasicMaterial({ color: 0xef4444 })
    const blueMat = new THREE.MeshBasicMaterial({ color: 0x3b82f6 })

    policeRedMesh = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.14, 0.26), redMat)
    policeRedMesh.position.set(-0.34, 1.38, -0.15)
    policeCar.add(policeRedMesh)

    policeBlueMesh = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.14, 0.26), blueMat)
    policeBlueMesh.position.set(0.34, 1.38, -0.15)
    policeCar.add(policeBlueMesh)

    policeRedLight = new THREE.PointLight(0xef4444, 2.8, 18)
    policeRedLight.position.set(-0.5, 1.9, -0.15)
    policeCar.add(policeRedLight)

    policeBlueLight = new THREE.PointLight(0x3b82f6, 2.8, 18)
    policeBlueLight.position.set(0.5, 1.9, -0.15)
    policeCar.add(policeBlueLight)

    // 4 wheels
    const tireGeo = new THREE.CylinderGeometry(0.36, 0.36, 0.26, 12)
    tireGeo.rotateZ(Math.PI / 2)
    const tireMat = new THREE.MeshStandardMaterial({ color: 0x111113, roughness: 0.85 })
    ;[[-0.98, 0.36, -1.35], [0.98, 0.36, -1.35], [-0.98, 0.36, 1.35], [0.98, 0.36, 1.35]].forEach((pos) => {
      const w = new THREE.Mesh(tireGeo, tireMat)
      w.position.set(...pos)
      policeCar.add(w)
      wheels.push(w)
    })

    policeCar.position.set(-2.4, 0, -14)
    scene.add(policeCar)
  }

  // ----------------------------------------------------------- public API
  function setChapter(idx) {
    if (idx === currentChapterIdx || !CHAPTERS[idx]) return false
    currentChapterIdx = idx
    const chap = CHAPTERS[idx]

    targetLaneX = chap.carConfig.laneX
    targetBodyColor.setHex(chap.carConfig.bodyColor)
    targetAccentColor.setHex(chap.carConfig.accentColor)
    targetNeonColor.setHex(chap.carConfig.neonColor)
    targetSkyColor.setHex(chap.envConfig.skyColor)
    targetFogColor.setHex(chap.envConfig.fogColor)
    targetBuildingColor.setHex(chap.envConfig.buildingColor)
    targetWindowColor.setHex(chap.envConfig.windowEmissive)

    if (spoilerMesh) {
      spoilerMesh.scale.set(chap.carConfig.wingScale, chap.carConfig.wingScale, 1)
    }
    return true
  }

  function nitro() {
    nitroTimer = 1.0
  }

  function addScrollVelocity(deltaY) {
    scrollVelocity = Math.min(1.8, scrollVelocity + deltaY * 0.008)
  }

  // ---------------------------------------------------------- render loop
  const clock = new THREE.Clock()

  function animate() {
    rafId = requestAnimationFrame(animate)
    const dt = Math.min(0.05, clock.getDelta())

    scrollVelocity *= 0.92
    nitroTimer = Math.max(0, nitroTimer - dt * 1.3)

    const speedFactor = baseSpeed + scrollVelocity * 1.4 + nitroTimer * 1.8

    roadLines.forEach((dash) => {
      dash.position.z += speedFactor * 42 * dt
      if (dash.position.z > 18) dash.position.z -= 224
    })
    buildings.forEach((bldg) => {
      bldg.position.z += speedFactor * 42 * dt
      if (bldg.position.z > 20) bldg.position.z -= 234
    })
    streetLights.forEach((pole) => {
      pole.position.z += speedFactor * 42 * dt
      if (pole.position.z > 20) pole.position.z -= 234
    })

    if (carGroup) {
      const prevX = currentLaneX
      currentLaneX += (targetLaneX - currentLaneX) * Math.min(1, dt * 4.5)
      const lateralVel = (currentLaneX - prevX) / Math.max(0.001, dt)

      carGroup.position.x = currentLaneX
      carGroup.rotation.z = -lateralVel * 0.035
      carGroup.rotation.y = -lateralVel * 0.04
      carGroup.position.y = Math.sin(clock.elapsedTime * 28) * 0.012

      wheels.forEach((w) => {
        w.rotation.x -= speedFactor * 16 * dt
      })

      const flameScale = nitroTimer > 0.05 ? (0.8 + Math.random() * 0.6) * nitroTimer : 0.01
      nitroFlames.forEach((f) => {
        f.scale.set(flameScale, flameScale * 1.4, flameScale)
      })
    }

    if (policeCar) {
      const t = clock.elapsedTime
      const targetPoliceX = -currentLaneX * 0.85 + Math.sin(t * 1.2) * 0.6
      policeCar.position.x += (targetPoliceX - policeCar.position.x) * dt * 2.2
      policeCar.position.z = -12 + Math.sin(t * 0.9) * 3.5 + nitroTimer * -4.5
      policeCar.position.y = Math.sin(t * 26) * 0.015

      const flashOn = Math.sin(t * 16) > 0
      if (policeRedLight && policeBlueLight) {
        policeRedLight.intensity = flashOn ? 4.2 : 0.25
        policeBlueLight.intensity = flashOn ? 0.25 : 4.2
      }
      if (policeRedMesh && policeBlueMesh) {
        policeRedMesh.material.color.setHex(flashOn ? 0xff2222 : 0x330000)
        policeBlueMesh.material.color.setHex(flashOn ? 0x001133 : 0x2288ff)
      }
    }

    if (bodyMat) bodyMat.color.lerp(targetBodyColor, dt * 4)
    if (accentMat) accentMat.color.lerp(targetAccentColor, dt * 4)
    if (neonMat) neonMat.color.lerp(targetNeonColor, dt * 4)
    if (neonUnderLight) neonUnderLight.color.lerp(targetNeonColor, dt * 4)
    if (scene && scene.background) scene.background.lerp(targetSkyColor, dt * 3)
    if (scene && scene.fog) scene.fog.color.lerp(targetFogColor, dt * 3)
    if (buildings.length > 0 && buildings[0].material) {
      buildings[0].material.color.lerp(targetBuildingColor, dt * 3)
      buildings[0].material.emissive.lerp(targetWindowColor, dt * 3)
    }

    if (camera) {
      const targetCamX = currentLaneX * 0.55 + mouseNormX * 0.9
      const targetCamY = 2.9 - mouseNormY * 0.35
      const targetCamZ = 7.8 + nitroTimer * 0.7

      camera.position.x += (targetCamX - camera.position.x) * dt * 4
      camera.position.y += (targetCamY - camera.position.y) * dt * 4
      camera.position.z += (targetCamZ - camera.position.z) * dt * 4
      camera.lookAt(currentLaneX * 0.75, 0.95, -6)

      const targetFov = 58 + nitroTimer * 12 + scrollVelocity * 5
      camera.fov += (targetFov - camera.fov) * dt * 5
      camera.updateProjectionMatrix()
    }

    // HUD telemetry -> reactive state
    const kmh = Math.round(118 + scrollVelocity * 110 + nitroTimer * 135)
    state.speed = kmh
    state.gear = kmh > 260 ? '6G' : kmh > 215 ? '5G' : kmh > 170 ? '4G' : '3G'
    state.nitroPct = nitroTimer > 0 ? Math.max(15, Math.round((1 - nitroTimer) * 100)) : 100

    renderer.render(scene, camera)
  }

  // ------------------------------------------------------------- listeners
  function onMouseMove(e) {
    mouseNormX = (e.clientX / window.innerWidth) * 2 - 1
    mouseNormY = (e.clientY / window.innerHeight) * 2 - 1
  }

  function onResize() {
    if (!camera || !renderer) return
    camera.aspect = window.innerWidth / window.innerHeight
    camera.updateProjectionMatrix()
    renderer.setSize(window.innerWidth, window.innerHeight)
  }

  function dispose() {
    cancelAnimationFrame(rafId)
    window.removeEventListener('mousemove', onMouseMove)
    window.removeEventListener('resize', onResize)
    scene.traverse((obj) => {
      if (obj.geometry) obj.geometry.dispose()
      if (obj.material) obj.material.dispose()
    })
    renderer.dispose()
  }

  init()
  window.addEventListener('mousemove', onMouseMove, { passive: true })
  window.addEventListener('resize', onResize)
  animate()

  return { setChapter, nitro, addScrollVelocity, dispose }
}
