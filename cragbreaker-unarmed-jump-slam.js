window.EDITOR_LOCAL_CHARACTER_MOTIONS = window.EDITOR_LOCAL_CHARACTER_MOTIONS || {};
window.EDITOR_LOCAL_CHARACTER_MOTIONS.giant_goblin_cragbreaker = window.EDITOR_LOCAL_CHARACTER_MOTIONS.giant_goblin_cragbreaker || [];
{
const clips = [
  {
    "assetType": "motion_clip",
    "schemaVersion": "1.0.0",
    "id": "cragbreaker_unarmed_combat_idle",
    "name": "巨人哥布林 · 空手战斗待机",
    "description": "屈膝前倾，两拳前后错开，随呼吸小幅起伏。",
    "target": {
      "type": "character",
      "id": "giant_goblin_cragbreaker"
    },
    "rig": {
      "id": "humanoid_biped_3q_right",
      "version": 2
    },
    "durationMs": 1560,
    "loop": true,
    "layer": "primary",
    "blendMode": "override",
    "weaponId": "",
    "motionRole": "idle",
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
        "interpolation": "smooth",
        "keyframes": [
          {
            "timeMs": 0,
            "value": 24
          },
          {
            "timeMs": 420,
            "value": 19
          },
          {
            "timeMs": 980,
            "value": 28
          },
          {
            "timeMs": 1560,
            "value": 24
          }
        ]
      },
      {
        "boneId": "pelvis",
        "channel": "rotationDeg",
        "interpolation": "smooth",
        "keyframes": [
          {
            "timeMs": 0,
            "value": 0
          },
          {
            "timeMs": 420,
            "value": 0
          },
          {
            "timeMs": 980,
            "value": 0
          },
          {
            "timeMs": 1560,
            "value": 0
          }
        ]
      },
      {
        "boneId": "spine_lower",
        "channel": "rotationDeg",
        "interpolation": "smooth",
        "keyframes": [
          {
            "timeMs": 0,
            "value": 10
          },
          {
            "timeMs": 420,
            "value": 8
          },
          {
            "timeMs": 980,
            "value": 11
          },
          {
            "timeMs": 1560,
            "value": 10
          }
        ]
      },
      {
        "boneId": "chest",
        "channel": "rotationDeg",
        "interpolation": "smooth",
        "keyframes": [
          {
            "timeMs": 0,
            "value": 5
          },
          {
            "timeMs": 420,
            "value": 4
          },
          {
            "timeMs": 980,
            "value": 6
          },
          {
            "timeMs": 1560,
            "value": 5
          }
        ]
      },
      {
        "boneId": "head",
        "channel": "rotationDeg",
        "interpolation": "smooth",
        "keyframes": [
          {
            "timeMs": 0,
            "value": -10
          },
          {
            "timeMs": 420,
            "value": -9
          },
          {
            "timeMs": 980,
            "value": -11
          },
          {
            "timeMs": 1560,
            "value": -10
          }
        ]
      },
      {
        "boneId": "shoulder_r",
        "channel": "rotationDeg",
        "interpolation": "smooth",
        "keyframes": [
          {
            "timeMs": 0,
            "value": 0
          },
          {
            "timeMs": 420,
            "value": 0
          },
          {
            "timeMs": 980,
            "value": 0
          },
          {
            "timeMs": 1560,
            "value": 0
          }
        ]
      },
      {
        "boneId": "upper_arm_r",
        "channel": "rotationDeg",
        "interpolation": "smooth",
        "keyframes": [
          {
            "timeMs": 0,
            "value": -38
          },
          {
            "timeMs": 420,
            "value": -39
          },
          {
            "timeMs": 980,
            "value": -37
          },
          {
            "timeMs": 1560,
            "value": -38
          }
        ]
      },
      {
        "boneId": "forearm_r",
        "channel": "rotationDeg",
        "interpolation": "smooth",
        "keyframes": [
          {
            "timeMs": 0,
            "value": -69
          },
          {
            "timeMs": 420,
            "value": -71
          },
          {
            "timeMs": 980,
            "value": -68
          },
          {
            "timeMs": 1560,
            "value": -69
          }
        ]
      },
      {
        "boneId": "wrist_r",
        "channel": "rotationDeg",
        "interpolation": "smooth",
        "keyframes": [
          {
            "timeMs": 0,
            "value": 0
          },
          {
            "timeMs": 420,
            "value": 0
          },
          {
            "timeMs": 980,
            "value": 0
          },
          {
            "timeMs": 1560,
            "value": 0
          }
        ]
      },
      {
        "boneId": "shoulder_l",
        "channel": "rotationDeg",
        "interpolation": "smooth",
        "keyframes": [
          {
            "timeMs": 0,
            "value": 0
          },
          {
            "timeMs": 420,
            "value": 0
          },
          {
            "timeMs": 980,
            "value": 0
          },
          {
            "timeMs": 1560,
            "value": 0
          }
        ]
      },
      {
        "boneId": "upper_arm_l",
        "channel": "rotationDeg",
        "interpolation": "smooth",
        "keyframes": [
          {
            "timeMs": 0,
            "value": -23
          },
          {
            "timeMs": 420,
            "value": -24
          },
          {
            "timeMs": 980,
            "value": -22
          },
          {
            "timeMs": 1560,
            "value": -23
          }
        ]
      },
      {
        "boneId": "forearm_l",
        "channel": "rotationDeg",
        "interpolation": "smooth",
        "keyframes": [
          {
            "timeMs": 0,
            "value": -63
          },
          {
            "timeMs": 420,
            "value": -64
          },
          {
            "timeMs": 980,
            "value": -62
          },
          {
            "timeMs": 1560,
            "value": -63
          }
        ]
      },
      {
        "boneId": "wrist_l",
        "channel": "rotationDeg",
        "interpolation": "smooth",
        "keyframes": [
          {
            "timeMs": 0,
            "value": 0
          },
          {
            "timeMs": 420,
            "value": 0
          },
          {
            "timeMs": 980,
            "value": 0
          },
          {
            "timeMs": 1560,
            "value": 0
          }
        ]
      },
      {
        "boneId": "thigh_r",
        "channel": "rotationDeg",
        "interpolation": "smooth",
        "keyframes": [
          {
            "timeMs": 0,
            "value": -21.55
          },
          {
            "timeMs": 420,
            "value": -17.83
          },
          {
            "timeMs": 980,
            "value": -24.15
          },
          {
            "timeMs": 1560,
            "value": -21.55
          }
        ]
      },
      {
        "boneId": "shin_r",
        "channel": "rotationDeg",
        "interpolation": "smooth",
        "keyframes": [
          {
            "timeMs": 0,
            "value": 45.95
          },
          {
            "timeMs": 420,
            "value": 39.79
          },
          {
            "timeMs": 980,
            "value": 50.48
          },
          {
            "timeMs": 1560,
            "value": 45.95
          }
        ]
      },
      {
        "boneId": "foot_r",
        "channel": "rotationDeg",
        "interpolation": "smooth",
        "keyframes": [
          {
            "timeMs": 0,
            "value": -24.41
          },
          {
            "timeMs": 420,
            "value": -21.96
          },
          {
            "timeMs": 980,
            "value": -26.33
          },
          {
            "timeMs": 1560,
            "value": -24.41
          }
        ]
      },
      {
        "boneId": "toe_r",
        "channel": "rotationDeg",
        "interpolation": "smooth",
        "keyframes": [
          {
            "timeMs": 0,
            "value": 0
          },
          {
            "timeMs": 420,
            "value": 0
          },
          {
            "timeMs": 980,
            "value": 0
          },
          {
            "timeMs": 1560,
            "value": 0
          }
        ]
      },
      {
        "boneId": "thigh_l",
        "channel": "rotationDeg",
        "interpolation": "smooth",
        "keyframes": [
          {
            "timeMs": 0,
            "value": -28.71
          },
          {
            "timeMs": 420,
            "value": -24.88
          },
          {
            "timeMs": 980,
            "value": -31.3
          },
          {
            "timeMs": 1560,
            "value": -28.71
          }
        ]
      },
      {
        "boneId": "shin_l",
        "channel": "rotationDeg",
        "interpolation": "smooth",
        "keyframes": [
          {
            "timeMs": 0,
            "value": 60.02
          },
          {
            "timeMs": 420,
            "value": 53.41
          },
          {
            "timeMs": 980,
            "value": 64.73
          },
          {
            "timeMs": 1560,
            "value": 60.02
          }
        ]
      },
      {
        "boneId": "foot_l",
        "channel": "rotationDeg",
        "interpolation": "smooth",
        "keyframes": [
          {
            "timeMs": 0,
            "value": -31.31
          },
          {
            "timeMs": 420,
            "value": -28.52
          },
          {
            "timeMs": 980,
            "value": -33.43
          },
          {
            "timeMs": 1560,
            "value": -31.31
          }
        ]
      },
      {
        "boneId": "toe_l",
        "channel": "rotationDeg",
        "interpolation": "smooth",
        "keyframes": [
          {
            "timeMs": 0,
            "value": 0
          },
          {
            "timeMs": 420,
            "value": 0
          },
          {
            "timeMs": 980,
            "value": 0
          },
          {
            "timeMs": 1560,
            "value": 0
          }
        ]
      },
      {
        "boneId": "root",
        "channel": "translateX",
        "interpolation": "smooth",
        "keyframes": [
          {
            "timeMs": 0,
            "value": 5
          },
          {
            "timeMs": 420,
            "value": 7
          },
          {
            "timeMs": 980,
            "value": 4
          },
          {
            "timeMs": 1560,
            "value": 5
          }
        ]
      }
    ],
    "events": []
  },
  {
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
            "value": 24
          },
          {
            "timeMs": 15,
            "value": 37.372
          },
          {
            "timeMs": 30,
            "value": 46.016
          },
          {
            "timeMs": 50,
            "value": 51.89
          },
          {
            "timeMs": 75,
            "value": 53.49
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
            "timeMs": 183,
            "value": 14.46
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
            "value": 78.363
          },
          {
            "timeMs": 1000,
            "value": 51.94
          },
          {
            "timeMs": 1020,
            "value": 41.37
          },
          {
            "timeMs": 1040,
            "value": 32.455
          },
          {
            "timeMs": 1060,
            "value": 26.298
          },
          {
            "timeMs": 1075,
            "value": 24.152
          },
          {
            "timeMs": 1080,
            "value": 24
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
            "timeMs": 15,
            "value": 0
          },
          {
            "timeMs": 30,
            "value": 0
          },
          {
            "timeMs": 50,
            "value": 0
          },
          {
            "timeMs": 75,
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
            "timeMs": 183,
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
            "timeMs": 1020,
            "value": 0
          },
          {
            "timeMs": 1040,
            "value": 0
          },
          {
            "timeMs": 1060,
            "value": 0
          },
          {
            "timeMs": 1075,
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
            "value": 10
          },
          {
            "timeMs": 15,
            "value": 12.442
          },
          {
            "timeMs": 30,
            "value": 13.77
          },
          {
            "timeMs": 50,
            "value": 14.49
          },
          {
            "timeMs": 75,
            "value": 15.053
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
            "timeMs": 183,
            "value": 20.75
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
            "value": 22.982
          },
          {
            "timeMs": 1000,
            "value": 16.672
          },
          {
            "timeMs": 1020,
            "value": 14.148
          },
          {
            "timeMs": 1040,
            "value": 12.019
          },
          {
            "timeMs": 1060,
            "value": 10.549
          },
          {
            "timeMs": 1075,
            "value": 10.036
          },
          {
            "timeMs": 1080,
            "value": 10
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
            "value": 5
          },
          {
            "timeMs": 15,
            "value": 8.406
          },
          {
            "timeMs": 30,
            "value": 10.96
          },
          {
            "timeMs": 50,
            "value": 13.23
          },
          {
            "timeMs": 75,
            "value": 14.651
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
            "timeMs": 183,
            "value": 9.9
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
            "value": -11.228
          },
          {
            "timeMs": 1000,
            "value": -3.34
          },
          {
            "timeMs": 1020,
            "value": -0.185
          },
          {
            "timeMs": 1040,
            "value": 2.476
          },
          {
            "timeMs": 1060,
            "value": 4.314
          },
          {
            "timeMs": 1075,
            "value": 4.955
          },
          {
            "timeMs": 1080,
            "value": 5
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
            "value": -10
          },
          {
            "timeMs": 15,
            "value": -11.822
          },
          {
            "timeMs": 30,
            "value": -12.53
          },
          {
            "timeMs": 50,
            "value": -12.45
          },
          {
            "timeMs": 75,
            "value": -12.033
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
            "timeMs": 183,
            "value": -15.51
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
            "value": -1.886
          },
          {
            "timeMs": 1000,
            "value": -5.83
          },
          {
            "timeMs": 1020,
            "value": -7.407
          },
          {
            "timeMs": 1040,
            "value": -8.738
          },
          {
            "timeMs": 1060,
            "value": -9.657
          },
          {
            "timeMs": 1075,
            "value": -9.977
          },
          {
            "timeMs": 1080,
            "value": -10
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
            "timeMs": 15,
            "value": 0
          },
          {
            "timeMs": 30,
            "value": 0
          },
          {
            "timeMs": 50,
            "value": 0
          },
          {
            "timeMs": 75,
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
            "timeMs": 183,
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
            "timeMs": 1020,
            "value": 0
          },
          {
            "timeMs": 1040,
            "value": 0
          },
          {
            "timeMs": 1060,
            "value": 0
          },
          {
            "timeMs": 1075,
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
            "value": -38
          },
          {
            "timeMs": 15,
            "value": -28.361
          },
          {
            "timeMs": 30,
            "value": -17.312
          },
          {
            "timeMs": 50,
            "value": -2.38
          },
          {
            "timeMs": 75,
            "value": 12.762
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
            "timeMs": 183,
            "value": -57.05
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
            "value": -23.395
          },
          {
            "timeMs": 1000,
            "value": -30.494
          },
          {
            "timeMs": 1020,
            "value": -33.333
          },
          {
            "timeMs": 1040,
            "value": -35.728
          },
          {
            "timeMs": 1060,
            "value": -37.383
          },
          {
            "timeMs": 1075,
            "value": -37.959
          },
          {
            "timeMs": 1080,
            "value": -38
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
            "value": -69
          },
          {
            "timeMs": 15,
            "value": -71.928
          },
          {
            "timeMs": 30,
            "value": -67.896
          },
          {
            "timeMs": 50,
            "value": -56.52
          },
          {
            "timeMs": 75,
            "value": -41.941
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
            "timeMs": 183,
            "value": -52.75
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
            "value": -41.413
          },
          {
            "timeMs": 1000,
            "value": -54.822
          },
          {
            "timeMs": 1020,
            "value": -60.185
          },
          {
            "timeMs": 1040,
            "value": -64.709
          },
          {
            "timeMs": 1060,
            "value": -67.834
          },
          {
            "timeMs": 1075,
            "value": -68.923
          },
          {
            "timeMs": 1080,
            "value": -69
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
            "timeMs": 15,
            "value": 0
          },
          {
            "timeMs": 30,
            "value": 0
          },
          {
            "timeMs": 50,
            "value": 0
          },
          {
            "timeMs": 75,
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
            "timeMs": 183,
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
            "value": 8.114
          },
          {
            "timeMs": 1000,
            "value": 4.17
          },
          {
            "timeMs": 1020,
            "value": 2.593
          },
          {
            "timeMs": 1040,
            "value": 1.262
          },
          {
            "timeMs": 1060,
            "value": 0.343
          },
          {
            "timeMs": 1075,
            "value": 0.023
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
            "timeMs": 15,
            "value": 0
          },
          {
            "timeMs": 30,
            "value": 0
          },
          {
            "timeMs": 50,
            "value": 0
          },
          {
            "timeMs": 75,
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
            "timeMs": 183,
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
            "timeMs": 1020,
            "value": 0
          },
          {
            "timeMs": 1040,
            "value": 0
          },
          {
            "timeMs": 1060,
            "value": 0
          },
          {
            "timeMs": 1075,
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
            "value": -23
          },
          {
            "timeMs": 15,
            "value": -21.813
          },
          {
            "timeMs": 30,
            "value": -18.882
          },
          {
            "timeMs": 50,
            "value": -13.83
          },
          {
            "timeMs": 75,
            "value": -8.744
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
            "timeMs": 183,
            "value": -81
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
            "value": -48.153
          },
          {
            "timeMs": 1000,
            "value": -35.927
          },
          {
            "timeMs": 1020,
            "value": -31.037
          },
          {
            "timeMs": 1040,
            "value": -26.912
          },
          {
            "timeMs": 1060,
            "value": -24.063
          },
          {
            "timeMs": 1075,
            "value": -23.07
          },
          {
            "timeMs": 1080,
            "value": -23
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
            "value": -63
          },
          {
            "timeMs": 15,
            "value": -65.823
          },
          {
            "timeMs": 30,
            "value": -62.232
          },
          {
            "timeMs": 50,
            "value": -51.83
          },
          {
            "timeMs": 75,
            "value": -38.264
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
            "timeMs": 183,
            "value": -46.55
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
            "value": -19.185
          },
          {
            "timeMs": 1000,
            "value": -40.481
          },
          {
            "timeMs": 1020,
            "value": -49
          },
          {
            "timeMs": 1040,
            "value": -56.185
          },
          {
            "timeMs": 1060,
            "value": -61.148
          },
          {
            "timeMs": 1075,
            "value": -62.877
          },
          {
            "timeMs": 1080,
            "value": -63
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
            "timeMs": 15,
            "value": 0
          },
          {
            "timeMs": 30,
            "value": 0
          },
          {
            "timeMs": 50,
            "value": 0
          },
          {
            "timeMs": 75,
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
            "timeMs": 183,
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
            "value": 8.114
          },
          {
            "timeMs": 1000,
            "value": 4.17
          },
          {
            "timeMs": 1020,
            "value": 2.593
          },
          {
            "timeMs": 1040,
            "value": 1.262
          },
          {
            "timeMs": 1060,
            "value": 0.343
          },
          {
            "timeMs": 1075,
            "value": 0.023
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
            "value": -21.55
          },
          {
            "timeMs": 15,
            "value": -30.96
          },
          {
            "timeMs": 30,
            "value": -36.92
          },
          {
            "timeMs": 50,
            "value": -41.36
          },
          {
            "timeMs": 75,
            "value": -43.26
          },
          {
            "timeMs": 100,
            "value": -43.36
          },
          {
            "timeMs": 130,
            "value": -35.67
          },
          {
            "timeMs": 155,
            "value": -23.65
          },
          {
            "timeMs": 172,
            "value": -13.48
          },
          {
            "timeMs": 183,
            "value": -4.09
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
            "value": -72.72
          },
          {
            "timeMs": 725,
            "value": -90.84
          },
          {
            "timeMs": 765,
            "value": -91.51
          },
          {
            "timeMs": 810,
            "value": -90.36
          },
          {
            "timeMs": 855,
            "value": -76.42
          },
          {
            "timeMs": 900,
            "value": -58.7
          },
          {
            "timeMs": 950,
            "value": -51.94
          },
          {
            "timeMs": 1000,
            "value": -38.01
          },
          {
            "timeMs": 1020,
            "value": -32.18
          },
          {
            "timeMs": 1040,
            "value": -26.95
          },
          {
            "timeMs": 1060,
            "value": -23.07
          },
          {
            "timeMs": 1075,
            "value": -21.65
          },
          {
            "timeMs": 1080,
            "value": -21.55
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
            "value": 45.95
          },
          {
            "timeMs": 15,
            "value": 59.9
          },
          {
            "timeMs": 30,
            "value": 67.53
          },
          {
            "timeMs": 50,
            "value": 72.11
          },
          {
            "timeMs": 75,
            "value": 73.02
          },
          {
            "timeMs": 100,
            "value": 72.48
          },
          {
            "timeMs": 130,
            "value": 68.56
          },
          {
            "timeMs": 155,
            "value": 58.49
          },
          {
            "timeMs": 172,
            "value": 45.24
          },
          {
            "timeMs": 183,
            "value": 30.06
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
            "value": 132.46
          },
          {
            "timeMs": 725,
            "value": 136.75
          },
          {
            "timeMs": 765,
            "value": 136
          },
          {
            "timeMs": 810,
            "value": 134.63
          },
          {
            "timeMs": 855,
            "value": 122.75
          },
          {
            "timeMs": 900,
            "value": 101.13
          },
          {
            "timeMs": 950,
            "value": 92.77
          },
          {
            "timeMs": 1000,
            "value": 72.96
          },
          {
            "timeMs": 1020,
            "value": 63.78
          },
          {
            "timeMs": 1040,
            "value": 55.18
          },
          {
            "timeMs": 1060,
            "value": 48.59
          },
          {
            "timeMs": 1075,
            "value": 46.13
          },
          {
            "timeMs": 1080,
            "value": 45.95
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
            "value": -24.41
          },
          {
            "timeMs": 15,
            "value": -28.94
          },
          {
            "timeMs": 30,
            "value": -30.61
          },
          {
            "timeMs": 50,
            "value": -30.75
          },
          {
            "timeMs": 75,
            "value": -29.76
          },
          {
            "timeMs": 100,
            "value": -29.11
          },
          {
            "timeMs": 130,
            "value": -32.88
          },
          {
            "timeMs": 155,
            "value": -34.83
          },
          {
            "timeMs": 172,
            "value": -31.75
          },
          {
            "timeMs": 183,
            "value": -25.97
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
            "value": -59.74
          },
          {
            "timeMs": 725,
            "value": -45.91
          },
          {
            "timeMs": 765,
            "value": -44.49
          },
          {
            "timeMs": 810,
            "value": -44.27
          },
          {
            "timeMs": 855,
            "value": -46.32
          },
          {
            "timeMs": 900,
            "value": -42.43
          },
          {
            "timeMs": 950,
            "value": -40.83
          },
          {
            "timeMs": 1000,
            "value": -34.95
          },
          {
            "timeMs": 1020,
            "value": -31.6
          },
          {
            "timeMs": 1040,
            "value": -28.23
          },
          {
            "timeMs": 1060,
            "value": -25.52
          },
          {
            "timeMs": 1075,
            "value": -24.48
          },
          {
            "timeMs": 1080,
            "value": -24.41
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
            "timeMs": 15,
            "value": 0
          },
          {
            "timeMs": 30,
            "value": 0
          },
          {
            "timeMs": 50,
            "value": 0
          },
          {
            "timeMs": 75,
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
            "timeMs": 183,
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
            "timeMs": 1020,
            "value": 0
          },
          {
            "timeMs": 1040,
            "value": 0
          },
          {
            "timeMs": 1060,
            "value": 0
          },
          {
            "timeMs": 1075,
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
            "value": -28.71
          },
          {
            "timeMs": 15,
            "value": -38.19
          },
          {
            "timeMs": 30,
            "value": -44.13
          },
          {
            "timeMs": 50,
            "value": -48.61
          },
          {
            "timeMs": 75,
            "value": -50.66
          },
          {
            "timeMs": 100,
            "value": -50.85
          },
          {
            "timeMs": 130,
            "value": -42.56
          },
          {
            "timeMs": 155,
            "value": -29.86
          },
          {
            "timeMs": 172,
            "value": -18.99
          },
          {
            "timeMs": 183,
            "value": -8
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
            "value": -69.19
          },
          {
            "timeMs": 725,
            "value": -84.84
          },
          {
            "timeMs": 765,
            "value": -86.07
          },
          {
            "timeMs": 810,
            "value": -85.8
          },
          {
            "timeMs": 855,
            "value": -76.84
          },
          {
            "timeMs": 900,
            "value": -63.36
          },
          {
            "timeMs": 950,
            "value": -57.41
          },
          {
            "timeMs": 1000,
            "value": -44.67
          },
          {
            "timeMs": 1020,
            "value": -39.13
          },
          {
            "timeMs": 1040,
            "value": -34.06
          },
          {
            "timeMs": 1060,
            "value": -30.23
          },
          {
            "timeMs": 1075,
            "value": -28.81
          },
          {
            "timeMs": 1080,
            "value": -28.71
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
            "value": 60.02
          },
          {
            "timeMs": 15,
            "value": 75.01
          },
          {
            "timeMs": 30,
            "value": 83.33
          },
          {
            "timeMs": 50,
            "value": 88.58
          },
          {
            "timeMs": 75,
            "value": 89.99
          },
          {
            "timeMs": 100,
            "value": 89.61
          },
          {
            "timeMs": 130,
            "value": 83.64
          },
          {
            "timeMs": 155,
            "value": 70.75
          },
          {
            "timeMs": 172,
            "value": 55.15
          },
          {
            "timeMs": 183,
            "value": 36.34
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
            "value": 146.1
          },
          {
            "timeMs": 725,
            "value": 153.95
          },
          {
            "timeMs": 765,
            "value": 153.58
          },
          {
            "timeMs": 810,
            "value": 152.27
          },
          {
            "timeMs": 855,
            "value": 139.46
          },
          {
            "timeMs": 900,
            "value": 117.25
          },
          {
            "timeMs": 950,
            "value": 108.48
          },
          {
            "timeMs": 1000,
            "value": 87.98
          },
          {
            "timeMs": 1020,
            "value": 78.52
          },
          {
            "timeMs": 1040,
            "value": 69.62
          },
          {
            "timeMs": 1060,
            "value": 62.77
          },
          {
            "timeMs": 1075,
            "value": 60.2
          },
          {
            "timeMs": 1080,
            "value": 60.02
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
            "value": -31.31
          },
          {
            "timeMs": 15,
            "value": -36.82
          },
          {
            "timeMs": 30,
            "value": -39.2
          },
          {
            "timeMs": 50,
            "value": -39.97
          },
          {
            "timeMs": 75,
            "value": -39.33
          },
          {
            "timeMs": 100,
            "value": -38.76
          },
          {
            "timeMs": 130,
            "value": -41.07
          },
          {
            "timeMs": 155,
            "value": -40.89
          },
          {
            "timeMs": 172,
            "value": -36.16
          },
          {
            "timeMs": 183,
            "value": -28.35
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
            "value": -76.91
          },
          {
            "timeMs": 725,
            "value": -69.11
          },
          {
            "timeMs": 765,
            "value": -67.51
          },
          {
            "timeMs": 810,
            "value": -66.47
          },
          {
            "timeMs": 855,
            "value": -62.61
          },
          {
            "timeMs": 900,
            "value": -53.89
          },
          {
            "timeMs": 950,
            "value": -51.07
          },
          {
            "timeMs": 1000,
            "value": -43.31
          },
          {
            "timeMs": 1020,
            "value": -39.39
          },
          {
            "timeMs": 1040,
            "value": -35.56
          },
          {
            "timeMs": 1060,
            "value": -32.54
          },
          {
            "timeMs": 1075,
            "value": -31.39
          },
          {
            "timeMs": 1080,
            "value": -31.31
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
            "timeMs": 15,
            "value": 0
          },
          {
            "timeMs": 30,
            "value": 0
          },
          {
            "timeMs": 50,
            "value": 0
          },
          {
            "timeMs": 75,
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
            "timeMs": 183,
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
            "timeMs": 1020,
            "value": 0
          },
          {
            "timeMs": 1040,
            "value": 0
          },
          {
            "timeMs": 1060,
            "value": 0
          },
          {
            "timeMs": 1075,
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
            "value": 5
          },
          {
            "timeMs": 15,
            "value": -1.864
          },
          {
            "timeMs": 30,
            "value": -7.25
          },
          {
            "timeMs": 50,
            "value": -12.38
          },
          {
            "timeMs": 75,
            "value": -15.949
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
            "timeMs": 183,
            "value": 36.05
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
            "value": -9.605
          },
          {
            "timeMs": 1000,
            "value": -2.506
          },
          {
            "timeMs": 1020,
            "value": 0.333
          },
          {
            "timeMs": 1040,
            "value": 2.728
          },
          {
            "timeMs": 1060,
            "value": 4.383
          },
          {
            "timeMs": 1075,
            "value": 4.959
          },
          {
            "timeMs": 1080,
            "value": 5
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
  }
];
const motions = window.EDITOR_LOCAL_CHARACTER_MOTIONS.giant_goblin_cragbreaker;
for (const clip of clips) {
  if (!motions.some(m => m.id === clip.id)) motions.push(clip);
}
}
