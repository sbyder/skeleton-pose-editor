window.EDITOR_LOCAL_CHARACTER_MOTIONS = window.EDITOR_LOCAL_CHARACTER_MOTIONS || {};
window.EDITOR_LOCAL_CHARACTER_MOTIONS.giant_goblin_cragbreaker = window.EDITOR_LOCAL_CHARACTER_MOTIONS.giant_goblin_cragbreaker || [];
const unarmedJumpSlam = {
  "assetType": "motion_clip",
  "schemaVersion": "1.0.0",
  "id": "cragbreaker_unarmed_jump_slam_v1",
  "name": "巨人哥布林 · 空手跃起砸地",
  "description": "先屈膝前探，胸肩带动双拳跃起。660 毫秒砸地后继续沉髋，低位撑地再起身。",
  "target": {
    "type": "character",
    "id": "giant_goblin_cragbreaker"
  },
  "rig": {
    "id": "humanoid_biped_3q_right",
    "version": 2
  },
  "durationMs": 1080,
  "loop": false,
  "layer": "primary",
  "blendMode": "override",
  "weaponId": "",
  "motionRole": "attack",
  "actionType": "heavy_attack",
  "attackMethod": "unarmed",
  "allowAirborne": true,
  "renderOrder": {
    "rightArm": {
      "upperArm": "rear",
      "forearmWeapon": "front"
    }
  },
  "tracks": [
    {
      "boneId": "root",
      "channel": "translateY",
      "interpolation": "linear",
      "keyframes": [
        {
          "timeMs": 0,
          "value": 0
        },
        {
          "timeMs": 50,
          "value": 39.89
        },
        {
          "timeMs": 100,
          "value": 53
        },
        {
          "timeMs": 130,
          "value": 46.81
        },
        {
          "timeMs": 155,
          "value": 36
        },
        {
          "timeMs": 172,
          "value": 24.73
        },
        {
          "timeMs": 190,
          "value": 7
        },
        {
          "timeMs": 220,
          "value": -49.27
        },
        {
          "timeMs": 250,
          "value": -104
        },
        {
          "timeMs": 300,
          "value": -149.62
        },
        {
          "timeMs": 360,
          "value": -175
        },
        {
          "timeMs": 400,
          "value": -169.73
        },
        {
          "timeMs": 440,
          "value": -158
        },
        {
          "timeMs": 485,
          "value": -132.31
        },
        {
          "timeMs": 530,
          "value": -95
        },
        {
          "timeMs": 570,
          "value": -60.37
        },
        {
          "timeMs": 610,
          "value": -12
        },
        {
          "timeMs": 635,
          "value": 55.82
        },
        {
          "timeMs": 660,
          "value": 116
        },
        {
          "timeMs": 690,
          "value": 139.45
        },
        {
          "timeMs": 725,
          "value": 151
        },
        {
          "timeMs": 765,
          "value": 150.29
        },
        {
          "timeMs": 810,
          "value": 148
        },
        {
          "timeMs": 855,
          "value": 126.23
        },
        {
          "timeMs": 900,
          "value": 91
        },
        {
          "timeMs": 950,
          "value": 52.39
        },
        {
          "timeMs": 1000,
          "value": 21
        },
        {
          "timeMs": 1040,
          "value": 7.43
        },
        {
          "timeMs": 1080,
          "value": 0
        }
      ]
    },
    {
      "boneId": "pelvis",
      "channel": "rotationDeg",
      "interpolation": "linear",
      "keyframes": [
        {
          "timeMs": 0,
          "value": 0
        },
        {
          "timeMs": 50,
          "value": 0
        },
        {
          "timeMs": 100,
          "value": 0
        },
        {
          "timeMs": 130,
          "value": 0
        },
        {
          "timeMs": 155,
          "value": 0
        },
        {
          "timeMs": 172,
          "value": 0
        },
        {
          "timeMs": 190,
          "value": 0
        },
        {
          "timeMs": 220,
          "value": 0
        },
        {
          "timeMs": 250,
          "value": 0
        },
        {
          "timeMs": 300,
          "value": 0
        },
        {
          "timeMs": 360,
          "value": 0
        },
        {
          "timeMs": 400,
          "value": 0
        },
        {
          "timeMs": 440,
          "value": 0
        },
        {
          "timeMs": 485,
          "value": 0
        },
        {
          "timeMs": 530,
          "value": 0
        },
        {
          "timeMs": 570,
          "value": 0
        },
        {
          "timeMs": 610,
          "value": 0
        },
        {
          "timeMs": 635,
          "value": 0
        },
        {
          "timeMs": 660,
          "value": 0
        },
        {
          "timeMs": 690,
          "value": 0
        },
        {
          "timeMs": 725,
          "value": 0
        },
        {
          "timeMs": 765,
          "value": 0
        },
        {
          "timeMs": 810,
          "value": 0
        },
        {
          "timeMs": 855,
          "value": 0
        },
        {
          "timeMs": 900,
          "value": 0
        },
        {
          "timeMs": 950,
          "value": 0
        },
        {
          "timeMs": 1000,
          "value": 0
        },
        {
          "timeMs": 1040,
          "value": 0
        },
        {
          "timeMs": 1080,
          "value": 0
        }
      ]
    },
    {
      "boneId": "spine_lower",
      "channel": "rotationDeg",
      "interpolation": "linear",
      "keyframes": [
        {
          "timeMs": 0,
          "value": 0
        },
        {
          "timeMs": 50,
          "value": 9.49
        },
        {
          "timeMs": 100,
          "value": 17
        },
        {
          "timeMs": 130,
          "value": 21.21
        },
        {
          "timeMs": 155,
          "value": 23
        },
        {
          "timeMs": 172,
          "value": 21.98
        },
        {
          "timeMs": 190,
          "value": 20
        },
        {
          "timeMs": 220,
          "value": 16.54
        },
        {
          "timeMs": 250,
          "value": 13
        },
        {
          "timeMs": 300,
          "value": 7.79
        },
        {
          "timeMs": 360,
          "value": 3
        },
        {
          "timeMs": 400,
          "value": 0.98
        },
        {
          "timeMs": 440,
          "value": 0
        },
        {
          "timeMs": 485,
          "value": 3.61
        },
        {
          "timeMs": 530,
          "value": 10
        },
        {
          "timeMs": 570,
          "value": 15.24
        },
        {
          "timeMs": 610,
          "value": 21
        },
        {
          "timeMs": 635,
          "value": 24.95
        },
        {
          "timeMs": 660,
          "value": 29
        },
        {
          "timeMs": 690,
          "value": 34.79
        },
        {
          "timeMs": 725,
          "value": 39
        },
        {
          "timeMs": 765,
          "value": 38.76
        },
        {
          "timeMs": 810,
          "value": 38
        },
        {
          "timeMs": 855,
          "value": 33.44
        },
        {
          "timeMs": 900,
          "value": 26
        },
        {
          "timeMs": 950,
          "value": 17.32
        },
        {
          "timeMs": 1000,
          "value": 9
        },
        {
          "timeMs": 1040,
          "value": 4.03
        },
        {
          "timeMs": 1080,
          "value": 0
        }
      ]
    },
    {
      "boneId": "chest",
      "channel": "rotationDeg",
      "interpolation": "linear",
      "keyframes": [
        {
          "timeMs": 0,
          "value": 0
        },
        {
          "timeMs": 50,
          "value": 10.73
        },
        {
          "timeMs": 100,
          "value": 15
        },
        {
          "timeMs": 130,
          "value": 14.69
        },
        {
          "timeMs": 155,
          "value": 14
        },
        {
          "timeMs": 172,
          "value": 11.85
        },
        {
          "timeMs": 190,
          "value": 9
        },
        {
          "timeMs": 220,
          "value": 6.88
        },
        {
          "timeMs": 250,
          "value": 5
        },
        {
          "timeMs": 300,
          "value": -0.26
        },
        {
          "timeMs": 360,
          "value": -6
        },
        {
          "timeMs": 400,
          "value": -8.03
        },
        {
          "timeMs": 440,
          "value": -9
        },
        {
          "timeMs": 485,
          "value": 0
        },
        {
          "timeMs": 530,
          "value": 9
        },
        {
          "timeMs": 570,
          "value": 2.03
        },
        {
          "timeMs": 610,
          "value": -12
        },
        {
          "timeMs": 635,
          "value": -26.7
        },
        {
          "timeMs": 660,
          "value": -37
        },
        {
          "timeMs": 690,
          "value": -36.66
        },
        {
          "timeMs": 725,
          "value": -36
        },
        {
          "timeMs": 765,
          "value": -35.61
        },
        {
          "timeMs": 810,
          "value": -35
        },
        {
          "timeMs": 855,
          "value": -27.18
        },
        {
          "timeMs": 900,
          "value": -15
        },
        {
          "timeMs": 950,
          "value": -1.8
        },
        {
          "timeMs": 1000,
          "value": 6
        },
        {
          "timeMs": 1040,
          "value": 5.02
        },
        {
          "timeMs": 1080,
          "value": 0
        }
      ]
    },
    {
      "boneId": "head",
      "channel": "rotationDeg",
      "interpolation": "linear",
      "keyframes": [
        {
          "timeMs": 0,
          "value": 0
        },
        {
          "timeMs": 50,
          "value": -7.45
        },
        {
          "timeMs": 100,
          "value": -13
        },
        {
          "timeMs": 130,
          "value": -15.83
        },
        {
          "timeMs": 155,
          "value": -17
        },
        {
          "timeMs": 172,
          "value": -16.33
        },
        {
          "timeMs": 190,
          "value": -15
        },
        {
          "timeMs": 220,
          "value": -12.7
        },
        {
          "timeMs": 250,
          "value": -10
        },
        {
          "timeMs": 300,
          "value": -4.26
        },
        {
          "timeMs": 360,
          "value": 2
        },
        {
          "timeMs": 400,
          "value": 4.67
        },
        {
          "timeMs": 440,
          "value": 6
        },
        {
          "timeMs": 485,
          "value": -1.5
        },
        {
          "timeMs": 530,
          "value": -9
        },
        {
          "timeMs": 570,
          "value": -6.2
        },
        {
          "timeMs": 610,
          "value": 0
        },
        {
          "timeMs": 635,
          "value": 8.56
        },
        {
          "timeMs": 660,
          "value": 15
        },
        {
          "timeMs": 690,
          "value": 12.79
        },
        {
          "timeMs": 725,
          "value": 10
        },
        {
          "timeMs": 765,
          "value": 10
        },
        {
          "timeMs": 810,
          "value": 10
        },
        {
          "timeMs": 855,
          "value": 6.12
        },
        {
          "timeMs": 900,
          "value": 0
        },
        {
          "timeMs": 950,
          "value": -5.75
        },
        {
          "timeMs": 1000,
          "value": -9
        },
        {
          "timeMs": 1040,
          "value": -6.53
        },
        {
          "timeMs": 1080,
          "value": 0
        }
      ]
    },
    {
      "boneId": "shoulder_r",
      "channel": "rotationDeg",
      "interpolation": "linear",
      "keyframes": [
        {
          "timeMs": 0,
          "value": 0
        },
        {
          "timeMs": 50,
          "value": 0
        },
        {
          "timeMs": 100,
          "value": 0
        },
        {
          "timeMs": 130,
          "value": 0
        },
        {
          "timeMs": 155,
          "value": 0
        },
        {
          "timeMs": 172,
          "value": 0
        },
        {
          "timeMs": 190,
          "value": 0
        },
        {
          "timeMs": 220,
          "value": 0
        },
        {
          "timeMs": 250,
          "value": 0
        },
        {
          "timeMs": 300,
          "value": 0
        },
        {
          "timeMs": 360,
          "value": 0
        },
        {
          "timeMs": 400,
          "value": 0
        },
        {
          "timeMs": 440,
          "value": 0
        },
        {
          "timeMs": 485,
          "value": 0
        },
        {
          "timeMs": 530,
          "value": 0
        },
        {
          "timeMs": 570,
          "value": 0
        },
        {
          "timeMs": 610,
          "value": 0
        },
        {
          "timeMs": 635,
          "value": 0
        },
        {
          "timeMs": 660,
          "value": 0
        },
        {
          "timeMs": 690,
          "value": 0
        },
        {
          "timeMs": 725,
          "value": 0
        },
        {
          "timeMs": 765,
          "value": 0
        },
        {
          "timeMs": 810,
          "value": 0
        },
        {
          "timeMs": 855,
          "value": 0
        },
        {
          "timeMs": 900,
          "value": 0
        },
        {
          "timeMs": 950,
          "value": 0
        },
        {
          "timeMs": 1000,
          "value": 0
        },
        {
          "timeMs": 1040,
          "value": 0
        },
        {
          "timeMs": 1080,
          "value": 0
        }
      ]
    },
    {
      "boneId": "upper_arm_r",
      "channel": "rotationDeg",
      "interpolation": "linear",
      "keyframes": [
        {
          "timeMs": 0,
          "value": 0
        },
        {
          "timeMs": 50,
          "value": 16.62
        },
        {
          "timeMs": 100,
          "value": 19
        },
        {
          "timeMs": 130,
          "value": 3.21
        },
        {
          "timeMs": 155,
          "value": -21
        },
        {
          "timeMs": 172,
          "value": -42.43
        },
        {
          "timeMs": 190,
          "value": -64
        },
        {
          "timeMs": 220,
          "value": -84.84
        },
        {
          "timeMs": 250,
          "value": -97
        },
        {
          "timeMs": 300,
          "value": -105.71
        },
        {
          "timeMs": 360,
          "value": -110
        },
        {
          "timeMs": 400,
          "value": -109.45
        },
        {
          "timeMs": 440,
          "value": -108
        },
        {
          "timeMs": 485,
          "value": -99.98
        },
        {
          "timeMs": 530,
          "value": -85
        },
        {
          "timeMs": 570,
          "value": -64.11
        },
        {
          "timeMs": 610,
          "value": -40
        },
        {
          "timeMs": 635,
          "value": -26.76
        },
        {
          "timeMs": 660,
          "value": -16
        },
        {
          "timeMs": 690,
          "value": -6.78
        },
        {
          "timeMs": 725,
          "value": -1
        },
        {
          "timeMs": 765,
          "value": -0.28
        },
        {
          "timeMs": 810,
          "value": 0
        },
        {
          "timeMs": 855,
          "value": -10
        },
        {
          "timeMs": 900,
          "value": -20
        },
        {
          "timeMs": 950,
          "value": -17.32
        },
        {
          "timeMs": 1000,
          "value": -12
        },
        {
          "timeMs": 1040,
          "value": -6.76
        },
        {
          "timeMs": 1080,
          "value": 0
        }
      ]
    },
    {
      "boneId": "forearm_r",
      "channel": "rotationDeg",
      "interpolation": "linear",
      "keyframes": [
        {
          "timeMs": 0,
          "value": 0
        },
        {
          "timeMs": 50,
          "value": -22.02
        },
        {
          "timeMs": 100,
          "value": -39
        },
        {
          "timeMs": 130,
          "value": -47.81
        },
        {
          "timeMs": 155,
          "value": -52
        },
        {
          "timeMs": 172,
          "value": -52.51
        },
        {
          "timeMs": 190,
          "value": -53
        },
        {
          "timeMs": 220,
          "value": -56.05
        },
        {
          "timeMs": 250,
          "value": -60
        },
        {
          "timeMs": 300,
          "value": -65.86
        },
        {
          "timeMs": 360,
          "value": -70
        },
        {
          "timeMs": 400,
          "value": -69.45
        },
        {
          "timeMs": 440,
          "value": -68
        },
        {
          "timeMs": 485,
          "value": -57.24
        },
        {
          "timeMs": 530,
          "value": -42
        },
        {
          "timeMs": 570,
          "value": -33.42
        },
        {
          "timeMs": 610,
          "value": -25
        },
        {
          "timeMs": 635,
          "value": -17.03
        },
        {
          "timeMs": 660,
          "value": -12
        },
        {
          "timeMs": 690,
          "value": -39.87
        },
        {
          "timeMs": 725,
          "value": -75
        },
        {
          "timeMs": 765,
          "value": -75
        },
        {
          "timeMs": 810,
          "value": -75
        },
        {
          "timeMs": 855,
          "value": -58.23
        },
        {
          "timeMs": 900,
          "value": -35
        },
        {
          "timeMs": 950,
          "value": -23.29
        },
        {
          "timeMs": 1000,
          "value": -14
        },
        {
          "timeMs": 1040,
          "value": -6.69
        },
        {
          "timeMs": 1080,
          "value": 0
        }
      ]
    },
    {
      "boneId": "wrist_r",
      "channel": "rotationDeg",
      "interpolation": "linear",
      "keyframes": [
        {
          "timeMs": 0,
          "value": 0
        },
        {
          "timeMs": 50,
          "value": 0
        },
        {
          "timeMs": 100,
          "value": 0
        },
        {
          "timeMs": 130,
          "value": 0
        },
        {
          "timeMs": 155,
          "value": 0
        },
        {
          "timeMs": 172,
          "value": 0
        },
        {
          "timeMs": 190,
          "value": 0
        },
        {
          "timeMs": 220,
          "value": 0
        },
        {
          "timeMs": 250,
          "value": 0
        },
        {
          "timeMs": 300,
          "value": 0
        },
        {
          "timeMs": 360,
          "value": 0
        },
        {
          "timeMs": 400,
          "value": 0
        },
        {
          "timeMs": 440,
          "value": 0
        },
        {
          "timeMs": 485,
          "value": 0
        },
        {
          "timeMs": 530,
          "value": 0
        },
        {
          "timeMs": 570,
          "value": 0
        },
        {
          "timeMs": 610,
          "value": 0
        },
        {
          "timeMs": 635,
          "value": 5.65
        },
        {
          "timeMs": 660,
          "value": 12
        },
        {
          "timeMs": 690,
          "value": 13.38
        },
        {
          "timeMs": 725,
          "value": 14
        },
        {
          "timeMs": 765,
          "value": 14
        },
        {
          "timeMs": 810,
          "value": 14
        },
        {
          "timeMs": 855,
          "value": 12.69
        },
        {
          "timeMs": 900,
          "value": 10
        },
        {
          "timeMs": 950,
          "value": 4.24
        },
        {
          "timeMs": 1000,
          "value": 0
        },
        {
          "timeMs": 1040,
          "value": 0
        },
        {
          "timeMs": 1080,
          "value": 0
        }
      ]
    },
    {
      "boneId": "shoulder_l",
      "channel": "rotationDeg",
      "interpolation": "linear",
      "keyframes": [
        {
          "timeMs": 0,
          "value": 0
        },
        {
          "timeMs": 50,
          "value": 0
        },
        {
          "timeMs": 100,
          "value": 0
        },
        {
          "timeMs": 130,
          "value": 0
        },
        {
          "timeMs": 155,
          "value": 0
        },
        {
          "timeMs": 172,
          "value": 0
        },
        {
          "timeMs": 190,
          "value": 0
        },
        {
          "timeMs": 220,
          "value": 0
        },
        {
          "timeMs": 250,
          "value": 0
        },
        {
          "timeMs": 300,
          "value": 0
        },
        {
          "timeMs": 360,
          "value": 0
        },
        {
          "timeMs": 400,
          "value": 0
        },
        {
          "timeMs": 440,
          "value": 0
        },
        {
          "timeMs": 485,
          "value": 0
        },
        {
          "timeMs": 530,
          "value": 0
        },
        {
          "timeMs": 570,
          "value": 0
        },
        {
          "timeMs": 610,
          "value": 0
        },
        {
          "timeMs": 635,
          "value": 0
        },
        {
          "timeMs": 660,
          "value": 0
        },
        {
          "timeMs": 690,
          "value": 0
        },
        {
          "timeMs": 725,
          "value": 0
        },
        {
          "timeMs": 765,
          "value": 0
        },
        {
          "timeMs": 810,
          "value": 0
        },
        {
          "timeMs": 855,
          "value": 0
        },
        {
          "timeMs": 900,
          "value": 0
        },
        {
          "timeMs": 950,
          "value": 0
        },
        {
          "timeMs": 1000,
          "value": 0
        },
        {
          "timeMs": 1040,
          "value": 0
        },
        {
          "timeMs": 1080,
          "value": 0
        }
      ]
    },
    {
      "boneId": "upper_arm_l",
      "channel": "rotationDeg",
      "interpolation": "linear",
      "keyframes": [
        {
          "timeMs": 0,
          "value": 0
        },
        {
          "timeMs": 50,
          "value": -2.33
        },
        {
          "timeMs": 100,
          "value": -9
        },
        {
          "timeMs": 130,
          "value": -26.78
        },
        {
          "timeMs": 155,
          "value": -50
        },
        {
          "timeMs": 172,
          "value": -68.71
        },
        {
          "timeMs": 190,
          "value": -87
        },
        {
          "timeMs": 220,
          "value": -107.26
        },
        {
          "timeMs": 250,
          "value": -117
        },
        {
          "timeMs": 300,
          "value": -114.41
        },
        {
          "timeMs": 360,
          "value": -110
        },
        {
          "timeMs": 400,
          "value": -109.04
        },
        {
          "timeMs": 440,
          "value": -108
        },
        {
          "timeMs": 485,
          "value": -104.93
        },
        {
          "timeMs": 530,
          "value": -99
        },
        {
          "timeMs": 570,
          "value": -84.11
        },
        {
          "timeMs": 610,
          "value": -62
        },
        {
          "timeMs": 635,
          "value": -43.7
        },
        {
          "timeMs": 660,
          "value": -32
        },
        {
          "timeMs": 690,
          "value": -38.64
        },
        {
          "timeMs": 725,
          "value": -47
        },
        {
          "timeMs": 765,
          "value": -47
        },
        {
          "timeMs": 810,
          "value": -47
        },
        {
          "timeMs": 855,
          "value": -50.5
        },
        {
          "timeMs": 900,
          "value": -54
        },
        {
          "timeMs": 950,
          "value": -42.75
        },
        {
          "timeMs": 1000,
          "value": -24
        },
        {
          "timeMs": 1040,
          "value": -12
        },
        {
          "timeMs": 1080,
          "value": 0
        }
      ]
    },
    {
      "boneId": "forearm_l",
      "channel": "rotationDeg",
      "interpolation": "linear",
      "keyframes": [
        {
          "timeMs": 0,
          "value": 0
        },
        {
          "timeMs": 50,
          "value": -20.33
        },
        {
          "timeMs": 100,
          "value": -35
        },
        {
          "timeMs": 130,
          "value": -41.5
        },
        {
          "timeMs": 155,
          "value": -45
        },
        {
          "timeMs": 172,
          "value": -46.02
        },
        {
          "timeMs": 190,
          "value": -47
        },
        {
          "timeMs": 220,
          "value": -50.1
        },
        {
          "timeMs": 250,
          "value": -54
        },
        {
          "timeMs": 300,
          "value": -62.82
        },
        {
          "timeMs": 360,
          "value": -70
        },
        {
          "timeMs": 400,
          "value": -69.46
        },
        {
          "timeMs": 440,
          "value": -68
        },
        {
          "timeMs": 485,
          "value": -54.31
        },
        {
          "timeMs": 530,
          "value": -35
        },
        {
          "timeMs": 570,
          "value": -24.11
        },
        {
          "timeMs": 610,
          "value": -15
        },
        {
          "timeMs": 635,
          "value": -9.21
        },
        {
          "timeMs": 660,
          "value": -6
        },
        {
          "timeMs": 690,
          "value": -7.33
        },
        {
          "timeMs": 725,
          "value": -9
        },
        {
          "timeMs": 765,
          "value": -9
        },
        {
          "timeMs": 810,
          "value": -9
        },
        {
          "timeMs": 855,
          "value": -9
        },
        {
          "timeMs": 900,
          "value": -9
        },
        {
          "timeMs": 950,
          "value": -9.5
        },
        {
          "timeMs": 1000,
          "value": -10
        },
        {
          "timeMs": 1040,
          "value": -6.85
        },
        {
          "timeMs": 1080,
          "value": 0
        }
      ]
    },
    {
      "boneId": "wrist_l",
      "channel": "rotationDeg",
      "interpolation": "linear",
      "keyframes": [
        {
          "timeMs": 0,
          "value": 0
        },
        {
          "timeMs": 50,
          "value": 0
        },
        {
          "timeMs": 100,
          "value": 0
        },
        {
          "timeMs": 130,
          "value": 0
        },
        {
          "timeMs": 155,
          "value": 0
        },
        {
          "timeMs": 172,
          "value": 0
        },
        {
          "timeMs": 190,
          "value": 0
        },
        {
          "timeMs": 220,
          "value": 0
        },
        {
          "timeMs": 250,
          "value": 0
        },
        {
          "timeMs": 300,
          "value": 0
        },
        {
          "timeMs": 360,
          "value": 0
        },
        {
          "timeMs": 400,
          "value": 0
        },
        {
          "timeMs": 440,
          "value": 0
        },
        {
          "timeMs": 485,
          "value": 0
        },
        {
          "timeMs": 530,
          "value": 0
        },
        {
          "timeMs": 570,
          "value": 0
        },
        {
          "timeMs": 610,
          "value": 0
        },
        {
          "timeMs": 635,
          "value": 5.65
        },
        {
          "timeMs": 660,
          "value": 12
        },
        {
          "timeMs": 690,
          "value": 13.38
        },
        {
          "timeMs": 725,
          "value": 14
        },
        {
          "timeMs": 765,
          "value": 14
        },
        {
          "timeMs": 810,
          "value": 14
        },
        {
          "timeMs": 855,
          "value": 12.69
        },
        {
          "timeMs": 900,
          "value": 10
        },
        {
          "timeMs": 950,
          "value": 4.24
        },
        {
          "timeMs": 1000,
          "value": 0
        },
        {
          "timeMs": 1040,
          "value": 0
        },
        {
          "timeMs": 1080,
          "value": 0
        }
      ]
    },
    {
      "boneId": "thigh_r",
      "channel": "rotationDeg",
      "interpolation": "linear",
      "keyframes": [
        {
          "timeMs": 0,
          "value": 0
        },
        {
          "timeMs": 50,
          "value": -33.49
        },
        {
          "timeMs": 100,
          "value": -43.36
        },
        {
          "timeMs": 130,
          "value": -35.96
        },
        {
          "timeMs": 155,
          "value": -23.65
        },
        {
          "timeMs": 172,
          "value": -7.93
        },
        {
          "timeMs": 190,
          "value": 4.4
        },
        {
          "timeMs": 220,
          "value": 1.1
        },
        {
          "timeMs": 250,
          "value": -5
        },
        {
          "timeMs": 300,
          "value": -19.45
        },
        {
          "timeMs": 360,
          "value": -32
        },
        {
          "timeMs": 400,
          "value": -31.68
        },
        {
          "timeMs": 440,
          "value": -31
        },
        {
          "timeMs": 485,
          "value": -29.3
        },
        {
          "timeMs": 530,
          "value": -28
        },
        {
          "timeMs": 570,
          "value": -30.41
        },
        {
          "timeMs": 610,
          "value": -36
        },
        {
          "timeMs": 635,
          "value": -42.46
        },
        {
          "timeMs": 660,
          "value": -52.09
        },
        {
          "timeMs": 690,
          "value": -72.82
        },
        {
          "timeMs": 725,
          "value": -90.84
        },
        {
          "timeMs": 765,
          "value": -90.73
        },
        {
          "timeMs": 810,
          "value": -90.36
        },
        {
          "timeMs": 855,
          "value": -78.41
        },
        {
          "timeMs": 900,
          "value": -58.7
        },
        {
          "timeMs": 950,
          "value": -40.19
        },
        {
          "timeMs": 1000,
          "value": -22.68
        },
        {
          "timeMs": 1040,
          "value": -10.68
        },
        {
          "timeMs": 1080,
          "value": 0
        }
      ]
    },
    {
      "boneId": "shin_r",
      "channel": "rotationDeg",
      "interpolation": "linear",
      "keyframes": [
        {
          "timeMs": 0,
          "value": 0
        },
        {
          "timeMs": 50,
          "value": 53.2
        },
        {
          "timeMs": 100,
          "value": 72.48
        },
        {
          "timeMs": 130,
          "value": 67.84
        },
        {
          "timeMs": 155,
          "value": 58.49
        },
        {
          "timeMs": 172,
          "value": 35.5
        },
        {
          "timeMs": 190,
          "value": 14.63
        },
        {
          "timeMs": 220,
          "value": 23.85
        },
        {
          "timeMs": 250,
          "value": 39
        },
        {
          "timeMs": 300,
          "value": 63.02
        },
        {
          "timeMs": 360,
          "value": 81
        },
        {
          "timeMs": 400,
          "value": 79.43
        },
        {
          "timeMs": 440,
          "value": 76
        },
        {
          "timeMs": 485,
          "value": 66.45
        },
        {
          "timeMs": 530,
          "value": 59
        },
        {
          "timeMs": 570,
          "value": 60.23
        },
        {
          "timeMs": 610,
          "value": 64
        },
        {
          "timeMs": 635,
          "value": 89.12
        },
        {
          "timeMs": 660,
          "value": 118.41
        },
        {
          "timeMs": 690,
          "value": 130.52
        },
        {
          "timeMs": 725,
          "value": 136.75
        },
        {
          "timeMs": 765,
          "value": 136.25
        },
        {
          "timeMs": 810,
          "value": 134.63
        },
        {
          "timeMs": 855,
          "value": 122.48
        },
        {
          "timeMs": 900,
          "value": 101.13
        },
        {
          "timeMs": 950,
          "value": 72.72
        },
        {
          "timeMs": 1000,
          "value": 41.84
        },
        {
          "timeMs": 1040,
          "value": 20.29
        },
        {
          "timeMs": 1080,
          "value": 0
        }
      ]
    },
    {
      "boneId": "foot_r",
      "channel": "rotationDeg",
      "interpolation": "linear",
      "keyframes": [
        {
          "timeMs": 0,
          "value": 0
        },
        {
          "timeMs": 50,
          "value": -17.87
        },
        {
          "timeMs": 100,
          "value": -29.11
        },
        {
          "timeMs": 130,
          "value": -33.27
        },
        {
          "timeMs": 155,
          "value": -34.83
        },
        {
          "timeMs": 172,
          "value": -27.56
        },
        {
          "timeMs": 190,
          "value": -19.03
        },
        {
          "timeMs": 220,
          "value": -17.5
        },
        {
          "timeMs": 250,
          "value": -17
        },
        {
          "timeMs": 300,
          "value": -20.89
        },
        {
          "timeMs": 360,
          "value": -26
        },
        {
          "timeMs": 400,
          "value": -25.5
        },
        {
          "timeMs": 440,
          "value": -25
        },
        {
          "timeMs": 485,
          "value": -25
        },
        {
          "timeMs": 530,
          "value": -25
        },
        {
          "timeMs": 570,
          "value": -25
        },
        {
          "timeMs": 610,
          "value": -25
        },
        {
          "timeMs": 635,
          "value": -45.66
        },
        {
          "timeMs": 660,
          "value": -66.32
        },
        {
          "timeMs": 690,
          "value": -57.57
        },
        {
          "timeMs": 725,
          "value": -45.91
        },
        {
          "timeMs": 765,
          "value": -44.94
        },
        {
          "timeMs": 810,
          "value": -44.27
        },
        {
          "timeMs": 855,
          "value": -43.54
        },
        {
          "timeMs": 900,
          "value": -42.43
        },
        {
          "timeMs": 950,
          "value": -33.28
        },
        {
          "timeMs": 1000,
          "value": -19.16
        },
        {
          "timeMs": 1040,
          "value": -9.64
        },
        {
          "timeMs": 1080,
          "value": 0
        }
      ]
    },
    {
      "boneId": "toe_r",
      "channel": "rotationDeg",
      "interpolation": "linear",
      "keyframes": [
        {
          "timeMs": 0,
          "value": 0
        },
        {
          "timeMs": 50,
          "value": 0
        },
        {
          "timeMs": 100,
          "value": 0
        },
        {
          "timeMs": 130,
          "value": 0
        },
        {
          "timeMs": 155,
          "value": 0
        },
        {
          "timeMs": 172,
          "value": 0
        },
        {
          "timeMs": 190,
          "value": 0
        },
        {
          "timeMs": 220,
          "value": 0
        },
        {
          "timeMs": 250,
          "value": 0
        },
        {
          "timeMs": 300,
          "value": 0
        },
        {
          "timeMs": 360,
          "value": 0
        },
        {
          "timeMs": 400,
          "value": 0
        },
        {
          "timeMs": 440,
          "value": 0
        },
        {
          "timeMs": 485,
          "value": 0
        },
        {
          "timeMs": 530,
          "value": 0
        },
        {
          "timeMs": 570,
          "value": 0
        },
        {
          "timeMs": 610,
          "value": 0
        },
        {
          "timeMs": 635,
          "value": 0
        },
        {
          "timeMs": 660,
          "value": 0
        },
        {
          "timeMs": 690,
          "value": 0
        },
        {
          "timeMs": 725,
          "value": 0
        },
        {
          "timeMs": 765,
          "value": 0
        },
        {
          "timeMs": 810,
          "value": 0
        },
        {
          "timeMs": 855,
          "value": 0
        },
        {
          "timeMs": 900,
          "value": 0
        },
        {
          "timeMs": 950,
          "value": 0
        },
        {
          "timeMs": 1000,
          "value": 0
        },
        {
          "timeMs": 1040,
          "value": 0
        },
        {
          "timeMs": 1080,
          "value": 0
        }
      ]
    },
    {
      "boneId": "thigh_l",
      "channel": "rotationDeg",
      "interpolation": "linear",
      "keyframes": [
        {
          "timeMs": 0,
          "value": -5.17
        },
        {
          "timeMs": 50,
          "value": -40.48
        },
        {
          "timeMs": 100,
          "value": -50.85
        },
        {
          "timeMs": 130,
          "value": -43.3
        },
        {
          "timeMs": 155,
          "value": -29.86
        },
        {
          "timeMs": 172,
          "value": -8.81
        },
        {
          "timeMs": 190,
          "value": 8.61
        },
        {
          "timeMs": 220,
          "value": 3.57
        },
        {
          "timeMs": 250,
          "value": -5
        },
        {
          "timeMs": 300,
          "value": -20.16
        },
        {
          "timeMs": 360,
          "value": -32
        },
        {
          "timeMs": 400,
          "value": -31.68
        },
        {
          "timeMs": 440,
          "value": -31
        },
        {
          "timeMs": 485,
          "value": -29.3
        },
        {
          "timeMs": 530,
          "value": -28
        },
        {
          "timeMs": 570,
          "value": -30.38
        },
        {
          "timeMs": 610,
          "value": -36
        },
        {
          "timeMs": 635,
          "value": -43.11
        },
        {
          "timeMs": 660,
          "value": -53.2
        },
        {
          "timeMs": 690,
          "value": -70.51
        },
        {
          "timeMs": 725,
          "value": -84.84
        },
        {
          "timeMs": 765,
          "value": -85.54
        },
        {
          "timeMs": 810,
          "value": -85.8
        },
        {
          "timeMs": 855,
          "value": -77.76
        },
        {
          "timeMs": 900,
          "value": -63.36
        },
        {
          "timeMs": 950,
          "value": -47.51
        },
        {
          "timeMs": 1000,
          "value": -30.66
        },
        {
          "timeMs": 1040,
          "value": -17.84
        },
        {
          "timeMs": 1080,
          "value": -5.17
        }
      ]
    },
    {
      "boneId": "shin_l",
      "channel": "rotationDeg",
      "interpolation": "linear",
      "keyframes": [
        {
          "timeMs": 0,
          "value": 10.04
        },
        {
          "timeMs": 50,
          "value": 68.95
        },
        {
          "timeMs": 100,
          "value": 89.61
        },
        {
          "timeMs": 130,
          "value": 83.44
        },
        {
          "timeMs": 155,
          "value": 70.75
        },
        {
          "timeMs": 172,
          "value": 36.54
        },
        {
          "timeMs": 190,
          "value": 5.02
        },
        {
          "timeMs": 220,
          "value": 18.52
        },
        {
          "timeMs": 250,
          "value": 39
        },
        {
          "timeMs": 300,
          "value": 64.06
        },
        {
          "timeMs": 360,
          "value": 81
        },
        {
          "timeMs": 400,
          "value": 79.43
        },
        {
          "timeMs": 440,
          "value": 76
        },
        {
          "timeMs": 485,
          "value": 66.45
        },
        {
          "timeMs": 530,
          "value": 59
        },
        {
          "timeMs": 570,
          "value": 60.22
        },
        {
          "timeMs": 610,
          "value": 64
        },
        {
          "timeMs": 635,
          "value": 93.86
        },
        {
          "timeMs": 660,
          "value": 129.59
        },
        {
          "timeMs": 690,
          "value": 145.56
        },
        {
          "timeMs": 725,
          "value": 153.95
        },
        {
          "timeMs": 765,
          "value": 153.56
        },
        {
          "timeMs": 810,
          "value": 152.27
        },
        {
          "timeMs": 855,
          "value": 139.62
        },
        {
          "timeMs": 900,
          "value": 117.25
        },
        {
          "timeMs": 950,
          "value": 89.04
        },
        {
          "timeMs": 1000,
          "value": 57.67
        },
        {
          "timeMs": 1040,
          "value": 33.85
        },
        {
          "timeMs": 1080,
          "value": 10.04
        }
      ]
    },
    {
      "boneId": "foot_l",
      "channel": "rotationDeg",
      "interpolation": "linear",
      "keyframes": [
        {
          "timeMs": 0,
          "value": -4.87
        },
        {
          "timeMs": 50,
          "value": -27.67
        },
        {
          "timeMs": 100,
          "value": -38.76
        },
        {
          "timeMs": 130,
          "value": -40.37
        },
        {
          "timeMs": 155,
          "value": -40.89
        },
        {
          "timeMs": 172,
          "value": -27.84
        },
        {
          "timeMs": 190,
          "value": -13.63
        },
        {
          "timeMs": 220,
          "value": -14.82
        },
        {
          "timeMs": 250,
          "value": -17
        },
        {
          "timeMs": 300,
          "value": -21.86
        },
        {
          "timeMs": 360,
          "value": -26
        },
        {
          "timeMs": 400,
          "value": -25.5
        },
        {
          "timeMs": 440,
          "value": -25
        },
        {
          "timeMs": 485,
          "value": -25
        },
        {
          "timeMs": 530,
          "value": -25
        },
        {
          "timeMs": 570,
          "value": -25
        },
        {
          "timeMs": 610,
          "value": -25
        },
        {
          "timeMs": 635,
          "value": -50.69
        },
        {
          "timeMs": 660,
          "value": -76.39
        },
        {
          "timeMs": 690,
          "value": -73.54
        },
        {
          "timeMs": 725,
          "value": -69.11
        },
        {
          "timeMs": 765,
          "value": -67.85
        },
        {
          "timeMs": 810,
          "value": -66.47
        },
        {
          "timeMs": 855,
          "value": -61.67
        },
        {
          "timeMs": 900,
          "value": -53.89
        },
        {
          "timeMs": 950,
          "value": -41.57
        },
        {
          "timeMs": 1000,
          "value": -27.01
        },
        {
          "timeMs": 1040,
          "value": -16.01
        },
        {
          "timeMs": 1080,
          "value": -4.87
        }
      ]
    },
    {
      "boneId": "toe_l",
      "channel": "rotationDeg",
      "interpolation": "linear",
      "keyframes": [
        {
          "timeMs": 0,
          "value": 0
        },
        {
          "timeMs": 50,
          "value": 0
        },
        {
          "timeMs": 100,
          "value": 0
        },
        {
          "timeMs": 130,
          "value": 0
        },
        {
          "timeMs": 155,
          "value": 0
        },
        {
          "timeMs": 172,
          "value": 0
        },
        {
          "timeMs": 190,
          "value": 0
        },
        {
          "timeMs": 220,
          "value": 0
        },
        {
          "timeMs": 250,
          "value": 0
        },
        {
          "timeMs": 300,
          "value": 0
        },
        {
          "timeMs": 360,
          "value": 0
        },
        {
          "timeMs": 400,
          "value": 0
        },
        {
          "timeMs": 440,
          "value": 0
        },
        {
          "timeMs": 485,
          "value": 0
        },
        {
          "timeMs": 530,
          "value": 0
        },
        {
          "timeMs": 570,
          "value": 0
        },
        {
          "timeMs": 610,
          "value": 0
        },
        {
          "timeMs": 635,
          "value": 0
        },
        {
          "timeMs": 660,
          "value": 0
        },
        {
          "timeMs": 690,
          "value": 0
        },
        {
          "timeMs": 725,
          "value": 0
        },
        {
          "timeMs": 765,
          "value": 0
        },
        {
          "timeMs": 810,
          "value": 0
        },
        {
          "timeMs": 855,
          "value": 0
        },
        {
          "timeMs": 900,
          "value": 0
        },
        {
          "timeMs": 950,
          "value": 0
        },
        {
          "timeMs": 1000,
          "value": 0
        },
        {
          "timeMs": 1040,
          "value": 0
        },
        {
          "timeMs": 1080,
          "value": 0
        }
      ]
    },
    {
      "boneId": "root",
      "channel": "translateX",
      "interpolation": "linear",
      "keyframes": [
        {
          "timeMs": 0,
          "value": 0
        },
        {
          "timeMs": 50,
          "value": -14.88
        },
        {
          "timeMs": 100,
          "value": -17
        },
        {
          "timeMs": 130,
          "value": -2.44
        },
        {
          "timeMs": 155,
          "value": 17
        },
        {
          "timeMs": 172,
          "value": 28.72
        },
        {
          "timeMs": 190,
          "value": 40
        },
        {
          "timeMs": 220,
          "value": 54.29
        },
        {
          "timeMs": 250,
          "value": 64
        },
        {
          "timeMs": 300,
          "value": 73.07
        },
        {
          "timeMs": 360,
          "value": 78
        },
        {
          "timeMs": 400,
          "value": 77.44
        },
        {
          "timeMs": 440,
          "value": 76
        },
        {
          "timeMs": 485,
          "value": 69.67
        },
        {
          "timeMs": 530,
          "value": 59
        },
        {
          "timeMs": 570,
          "value": 47.68
        },
        {
          "timeMs": 610,
          "value": 34
        },
        {
          "timeMs": 635,
          "value": 24.46
        },
        {
          "timeMs": 660,
          "value": 14
        },
        {
          "timeMs": 690,
          "value": -2.64
        },
        {
          "timeMs": 725,
          "value": -16
        },
        {
          "timeMs": 765,
          "value": -17.43
        },
        {
          "timeMs": 810,
          "value": -18
        },
        {
          "timeMs": 855,
          "value": -16.24
        },
        {
          "timeMs": 900,
          "value": -13
        },
        {
          "timeMs": 950,
          "value": -9.06
        },
        {
          "timeMs": 1000,
          "value": -5
        },
        {
          "timeMs": 1040,
          "value": -2.35
        },
        {
          "timeMs": 1080,
          "value": 0
        }
      ]
    }
  ],
  "events": [
    {
      "timeMs": 660,
      "type": "impact",
      "name": "heavy_ground_impact"
    }
  ]
};
if (!window.EDITOR_LOCAL_CHARACTER_MOTIONS.giant_goblin_cragbreaker.some(m => m.id === unarmedJumpSlam.id)) window.EDITOR_LOCAL_CHARACTER_MOTIONS.giant_goblin_cragbreaker.push(unarmedJumpSlam);
