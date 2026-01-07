function setActiveCamera(type) {
  window.activeCamera = type;

  const cams = {
    // Main Cameras
    first: document.querySelector('#firstCam'),
    third: document.querySelector('#thirdCam'),
    overview: document.querySelector('#overviewCam'), // Front View
    bird: document.querySelector('#birdEyeCam'),      // Jauh/Bird View

    // Special Mode
    explore: document.querySelector('#exploreCamera')
  };

  Object.values(cams).forEach(cam => {
    if (cam) {
      cam.setAttribute('camera', 'active', false);
      // Disable look-controls to prevent ghost rotation while inactive
      cam.setAttribute('look-controls-enabled', 'false');
    }
  });

  if (cams[type]) {
    cams[type].setAttribute('camera', 'active', true);
    cams[type].setAttribute('look-controls-enabled', 'true');
    console.log(`Camera switch -> active: ${type}`, cams[type]);

    // RESET RIG POSITION for consistent view
    if (type === 'third') {
      const rig = document.querySelector('#thirdCamRig');
      if (rig) {
        rig.setAttribute('position', '0 2 3');
        rig.setAttribute('rotation', '0 0 0');
        console.log('🔄 Third Person Rig reset to default');
      }
    } else if (type === 'first') {
      const rig = document.querySelector('#firstCamRig');
      if (rig) {
        rig.setAttribute('position', '0 -0.4 0.05');
        rig.setAttribute('rotation', '0 0 0');
      }
    }

    // Hide ship model in 'overview' (Front View) mode so it doesn't obstruct view
    // Also ensure it is visible in other modes
    const shipModel = document.querySelector('#ship');
    const pilot = document.querySelector('#pilot');

    if (type === 'overview') {
      if (shipModel) {
        shipModel.setAttribute('visible', 'false');
        shipModel.setAttribute('scale', '0 0 0'); // Force hide
      }
      if (pilot) {
        pilot.setAttribute('visible', 'false');
        pilot.setAttribute('scale', '0 0 0');
      }
      console.log('👻 Ship & Pilot forcefully hidden for Front View');
    } else {
      if (shipModel) {
        shipModel.setAttribute('visible', 'true');
        shipModel.setAttribute('scale', '1 1 1'); // Restore
      }
      if (pilot) {
        pilot.setAttribute('visible', 'true');
        pilot.setAttribute('scale', '1 1 1');
      }
    }
  } else {
    console.warn('setActiveCamera: requested camera not found ->', type);
  }
}

function adjustCamera(dx, dy, dz) {
  // Move the rig that corresponds to the currently active camera.
  try {
    const active = window.activeCamera || 'first';
    const rigMap = {
      first: '#firstCamRig',
      third: '#thirdCamRig',
      explore: '#exploreRig',
      overview: '#overviewCamRig',
      bird: '#birdEyeRig'
    };
    const selector = rigMap[active] || '#firstCamRig';
    const rig = document.querySelector(selector);
    if (!rig) { console.warn('adjustCamera: rig not found for active camera ->', active); return; }

    // Read current position (handles both string and object formats)
    let x = 0, y = 0, z = 0;
    const posAttr = rig.getAttribute('position');
    if (typeof posAttr === 'string') {
      const parts = posAttr.split(' ').map(Number);
      x = parts[0] || 0; y = parts[1] || 0; z = parts[2] || 0;
    } else if (posAttr && typeof posAttr === 'object') {
      x = parseFloat(posAttr.x) || 0; y = parseFloat(posAttr.y) || 0; z = parseFloat(posAttr.z) || 0;
    } else if (rig.object3D && rig.object3D.position) {
      x = rig.object3D.position.x; y = rig.object3D.position.y; z = rig.object3D.position.z;
    }

    const before = { x, y, z };
    x += dx; y += dy; z += dz;
    rig.setAttribute('position', `${x} ${y} ${z}`);
    // If object3D exists, also update it to keep consistency
    if (rig.object3D && rig.object3D.position) {
      rig.object3D.position.set(x, y, z);
    }

    console.log('adjustCamera:', { dx, dy, dz }, 'activeCamera:', active, 'before:', before, 'after:', { x, y, z });
  } catch (e) {
    console.warn('adjustCamera error', e);
  }
}

window.setActiveCamera = setActiveCamera;
window.adjustCamera = adjustCamera;
