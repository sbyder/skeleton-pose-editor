window.EDITOR_LOCAL_CHARACTER_MOTIONS = window.EDITOR_LOCAL_CHARACTER_MOTIONS || {};
window.EDITOR_LOCAL_CHARACTER_MOTIONS.giant_goblin_cragbreaker = window.EDITOR_LOCAL_CHARACTER_MOTIONS.giant_goblin_cragbreaker || [];
window.EDITOR_LOCAL_CHARACTER_MOTIONS.giant_goblin_cragbreaker.push({
  "assetType": "motion_clip",
  "schemaVersion": "1.0.0",
  "id": "giant_goblin_unarmed_leaping_slam_v1",
  "name": "巨人哥布林·空手跃起砸地",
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
  "motionRole": "attack",
  "attackMethod": "unarmed",
  "weaponType": "none",
  "description": "双臂握拳蓄力上举，屈膝跃起，身体腾空后双拳随躯干向下砸击；落地时屈膝与躯干压缩，短暂停顿后回到站姿。无武器、无内置特效。",
  "tracks": [
    {
      "boneId": "root",
      "channel": "translateY",
      "interpolation": "easeInOut",
      "keyframes": [
        {
          "timeMs": 0,
          "value": 0
        },
        {
          "timeMs": 150,
          "value": 0
        },
        {
          "timeMs": 260,
          "value": -35
        },
        {
          "timeMs": 390,
          "value": -145
        },
        {
          "timeMs": 500,
          "value": -175
        },
        {
          "timeMs": 590,
          "value": -115
        },
        {
          "timeMs": 680,
          "value": 0
        },
        {
          "timeMs": 760,
          "value": 0
        },
        {
          "timeMs": 900,
          "value": 0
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
      "interpolation": "easeInOut",
      "keyframes": [
        {
          "timeMs": 0,
          "value": 0
        },
        {
          "timeMs": 150,
          "value": 8
        },
        {
          "timeMs": 260,
          "value": 12
        },
        {
          "timeMs": 390,
          "value": -4
        },
        {
          "timeMs": 500,
          "value": -8
        },
        {
          "timeMs": 590,
          "value": 12
        },
        {
          "timeMs": 680,
          "value": 16
        },
        {
          "timeMs": 760,
          "value": 5
        },
        {
          "timeMs": 900,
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
      "interpolation": "easeInOut",
      "keyframes": [
        {
          "timeMs": 0,
          "value": 0
        },
        {
          "timeMs": 150,
          "value": -5
        },
        {
          "timeMs": 260,
          "value": -10
        },
        {
          "timeMs": 390,
          "value": -2
        },
        {
          "timeMs": 500,
          "value": 2
        },
        {
          "timeMs": 590,
          "value": 14
        },
        {
          "timeMs": 680,
          "value": 18
        },
        {
          "timeMs": 760,
          "value": 8
        },
        {
          "timeMs": 900,
          "value": 0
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
      "interpolation": "easeInOut",
      "keyframes": [
        {
          "timeMs": 0,
          "value": 0
        },
        {
          "timeMs": 150,
          "value": -8
        },
        {
          "timeMs": 260,
          "value": -15
        },
        {
          "timeMs": 390,
          "value": -8
        },
        {
          "timeMs": 500,
          "value": -4
        },
        {
          "timeMs": 590,
          "value": 16
        },
        {
          "timeMs": 680,
          "value": 22
        },
        {
          "timeMs": 760,
          "value": 10
        },
        {
          "timeMs": 900,
          "value": 0
        },
        {
          "timeMs": 1080,
          "value": 0
        }
      ]
    },
    {
      "boneId": "neck",
      "channel": "rotationDeg",
      "interpolation": "easeInOut",
      "keyframes": [
        {
          "timeMs": 0,
          "value": 0
        },
        {
          "timeMs": 150,
          "value": 5
        },
        {
          "timeMs": 260,
          "value": 10
        },
        {
          "timeMs": 390,
          "value": 2
        },
        {
          "timeMs": 500,
          "value": 0
        },
        {
          "timeMs": 590,
          "value": -10
        },
        {
          "timeMs": 680,
          "value": -12
        },
        {
          "timeMs": 760,
          "value": -4
        },
        {
          "timeMs": 900,
          "value": 0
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
      "interpolation": "easeInOut",
      "keyframes": [
        {
          "timeMs": 0,
          "value": 0
        },
        {
          "timeMs": 150,
          "value": 8
        },
        {
          "timeMs": 260,
          "value": 14
        },
        {
          "timeMs": 390,
          "value": 4
        },
        {
          "timeMs": 500,
          "value": 0
        },
        {
          "timeMs": 590,
          "value": -12
        },
        {
          "timeMs": 680,
          "value": -15
        },
        {
          "timeMs": 760,
          "value": -5
        },
        {
          "timeMs": 900,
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
      "interpolation": "easeInOut",
      "keyframes": [
        {
          "timeMs": 0,
          "value": 0
        },
        {
          "timeMs": 150,
          "value": -10
        },
        {
          "timeMs": 260,
          "value": -25
        },
        {
          "timeMs": 390,
          "value": -30
        },
        {
          "timeMs": 500,
          "value": -24
        },
        {
          "timeMs": 590,
          "value": -8
        },
        {
          "timeMs": 680,
          "value": 8
        },
        {
          "timeMs": 760,
          "value": 4
        },
        {
          "timeMs": 900,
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
      "interpolation": "easeInOut",
      "keyframes": [
        {
          "timeMs": 0,
          "value": 0
        },
        {
          "timeMs": 150,
          "value": -38
        },
        {
          "timeMs": 260,
          "value": -78
        },
        {
          "timeMs": 390,
          "value": -95
        },
        {
          "timeMs": 500,
          "value": -90
        },
        {
          "timeMs": 590,
          "value": -45
        },
        {
          "timeMs": 680,
          "value": -8
        },
        {
          "timeMs": 760,
          "value": -4
        },
        {
          "timeMs": 900,
          "value": 0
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
      "interpolation": "easeInOut",
      "keyframes": [
        {
          "timeMs": 0,
          "value": 0
        },
        {
          "timeMs": 150,
          "value": -35
        },
        {
          "timeMs": 260,
          "value": -70
        },
        {
          "timeMs": 390,
          "value": -92
        },
        {
          "timeMs": 500,
          "value": -105
        },
        {
          "timeMs": 590,
          "value": -55
        },
        {
          "timeMs": 680,
          "value": -18
        },
        {
          "timeMs": 760,
          "value": -8
        },
        {
          "timeMs": 900,
          "value": 0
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
      "interpolation": "easeInOut",
      "keyframes": [
        {
          "timeMs": 0,
          "value": 0
        },
        {
          "timeMs": 150,
          "value": 5
        },
        {
          "timeMs": 260,
          "value": 10
        },
        {
          "timeMs": 390,
          "value": 8
        },
        {
          "timeMs": 500,
          "value": 5
        },
        {
          "timeMs": 590,
          "value": -5
        },
        {
          "timeMs": 680,
          "value": -8
        },
        {
          "timeMs": 760,
          "value": -2
        },
        {
          "timeMs": 900,
          "value": 0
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
      "interpolation": "easeInOut",
      "keyframes": [
        {
          "timeMs": 0,
          "value": 0
        },
        {
          "timeMs": 150,
          "value": 10
        },
        {
          "timeMs": 260,
          "value": 25
        },
        {
          "timeMs": 390,
          "value": 30
        },
        {
          "timeMs": 500,
          "value": 24
        },
        {
          "timeMs": 590,
          "value": 8
        },
        {
          "timeMs": 680,
          "value": -8
        },
        {
          "timeMs": 760,
          "value": -4
        },
        {
          "timeMs": 900,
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
      "interpolation": "easeInOut",
      "keyframes": [
        {
          "timeMs": 0,
          "value": 0
        },
        {
          "timeMs": 150,
          "value": -42
        },
        {
          "timeMs": 260,
          "value": -82
        },
        {
          "timeMs": 390,
          "value": -100
        },
        {
          "timeMs": 500,
          "value": -95
        },
        {
          "timeMs": 590,
          "value": -48
        },
        {
          "timeMs": 680,
          "value": -10
        },
        {
          "timeMs": 760,
          "value": -4
        },
        {
          "timeMs": 900,
          "value": 0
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
      "interpolation": "easeInOut",
      "keyframes": [
        {
          "timeMs": 0,
          "value": 0
        },
        {
          "timeMs": 150,
          "value": -38
        },
        {
          "timeMs": 260,
          "value": -75
        },
        {
          "timeMs": 390,
          "value": -96
        },
        {
          "timeMs": 500,
          "value": -110
        },
        {
          "timeMs": 590,
          "value": -58
        },
        {
          "timeMs": 680,
          "value": -20
        },
        {
          "timeMs": 760,
          "value": -8
        },
        {
          "timeMs": 900,
          "value": 0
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
      "interpolation": "easeInOut",
      "keyframes": [
        {
          "timeMs": 0,
          "value": 0
        },
        {
          "timeMs": 150,
          "value": 5
        },
        {
          "timeMs": 260,
          "value": 10
        },
        {
          "timeMs": 390,
          "value": 8
        },
        {
          "timeMs": 500,
          "value": 5
        },
        {
          "timeMs": 590,
          "value": -5
        },
        {
          "timeMs": 680,
          "value": -8
        },
        {
          "timeMs": 760,
          "value": -2
        },
        {
          "timeMs": 900,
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
      "interpolation": "easeInOut",
      "keyframes": [
        {
          "timeMs": 0,
          "value": 0
        },
        {
          "timeMs": 150,
          "value": 10
        },
        {
          "timeMs": 260,
          "value": 24
        },
        {
          "timeMs": 390,
          "value": 48
        },
        {
          "timeMs": 500,
          "value": 42
        },
        {
          "timeMs": 590,
          "value": 22
        },
        {
          "timeMs": 680,
          "value": 28
        },
        {
          "timeMs": 760,
          "value": 12
        },
        {
          "timeMs": 900,
          "value": 0
        },
        {
          "timeMs": 1080,
          "value": 0
        }
      ]
    },
    {
      "boneId": "shin_l",
      "channel": "rotationDeg",
      "interpolation": "easeInOut",
      "keyframes": [
        {
          "timeMs": 0,
          "value": 0
        },
        {
          "timeMs": 150,
          "value": 0
        },
        {
          "timeMs": 260,
          "value": 22
        },
        {
          "timeMs": 390,
          "value": 72
        },
        {
          "timeMs": 500,
          "value": 78
        },
        {
          "timeMs": 590,
          "value": 35
        },
        {
          "timeMs": 680,
          "value": 78
        },
        {
          "timeMs": 760,
          "value": 35
        },
        {
          "timeMs": 900,
          "value": 0
        },
        {
          "timeMs": 1080,
          "value": 0
        }
      ]
    },
    {
      "boneId": "foot_l",
      "channel": "rotationDeg",
      "interpolation": "easeInOut",
      "keyframes": [
        {
          "timeMs": 0,
          "value": 0
        },
        {
          "timeMs": 150,
          "value": -5
        },
        {
          "timeMs": 260,
          "value": -12
        },
        {
          "timeMs": 390,
          "value": -22
        },
        {
          "timeMs": 500,
          "value": -18
        },
        {
          "timeMs": 590,
          "value": 0
        },
        {
          "timeMs": 680,
          "value": -25
        },
        {
          "timeMs": 760,
          "value": -10
        },
        {
          "timeMs": 900,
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
      "interpolation": "easeInOut",
      "keyframes": [
        {
          "timeMs": 0,
          "value": 0
        },
        {
          "timeMs": 150,
          "value": 10
        },
        {
          "timeMs": 260,
          "value": 24
        },
        {
          "timeMs": 390,
          "value": 48
        },
        {
          "timeMs": 500,
          "value": 42
        },
        {
          "timeMs": 590,
          "value": 22
        },
        {
          "timeMs": 680,
          "value": 28
        },
        {
          "timeMs": 760,
          "value": 12
        },
        {
          "timeMs": 900,
          "value": 0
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
      "interpolation": "easeInOut",
      "keyframes": [
        {
          "timeMs": 0,
          "value": 0
        },
        {
          "timeMs": 150,
          "value": 0
        },
        {
          "timeMs": 260,
          "value": 22
        },
        {
          "timeMs": 390,
          "value": 72
        },
        {
          "timeMs": 500,
          "value": 78
        },
        {
          "timeMs": 590,
          "value": 35
        },
        {
          "timeMs": 680,
          "value": 78
        },
        {
          "timeMs": 760,
          "value": 35
        },
        {
          "timeMs": 900,
          "value": 0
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
      "interpolation": "easeInOut",
      "keyframes": [
        {
          "timeMs": 0,
          "value": 0
        },
        {
          "timeMs": 150,
          "value": -5
        },
        {
          "timeMs": 260,
          "value": -12
        },
        {
          "timeMs": 390,
          "value": -22
        },
        {
          "timeMs": 500,
          "value": -18
        },
        {
          "timeMs": 590,
          "value": 0
        },
        {
          "timeMs": 680,
          "value": -25
        },
        {
          "timeMs": 760,
          "value": -10
        },
        {
          "timeMs": 900,
          "value": 0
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
      "timeMs": 680,
      "type": "impact",
      "anchorBoneId": "root",
      "name": "ground_slam"
    }
  ]
});
