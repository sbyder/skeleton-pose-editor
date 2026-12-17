window.EDITOR_LOCAL_CHARACTER_MOTIONS = window.EDITOR_LOCAL_CHARACTER_MOTIONS || {};
window.EDITOR_LOCAL_CHARACTER_MOTIONS.giant_goblin_cragbreaker = window.EDITOR_LOCAL_CHARACTER_MOTIONS.giant_goblin_cragbreaker || [];
const unarmedJumpSlam = {
  "assetType": "motion_clip",
  "schemaVersion": "1.0.0",
  "id": "cragbreaker_unarmed_jump_slam_v1",
  "name": "巨人哥布林 · 空手跃起砸地",
  "description": "双拳上举跃起，在下坠中向地面砸击；落地屈膝缓冲后恢复站姿。无武器、无内置特效。",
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
      "interpolation": "smooth",
      "keyframes": [
        {
          "timeMs": 0,
          "value": 0
        },
        {
          "timeMs": 100,
          "value": 28
        },
        {
          "timeMs": 190,
          "value": -35
        },
        {
          "timeMs": 340,
          "value": -170
        },
        {
          "timeMs": 430,
          "value": -155
        },
        {
          "timeMs": 520,
          "value": -75
        },
        {
          "timeMs": 660,
          "value": 150
        },
        {
          "timeMs": 720,
          "value": 130
        },
        {
          "timeMs": 860,
          "value": 45
        },
        {
          "timeMs": 980,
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
      "interpolation": "smooth",
      "keyframes": [
        {
          "timeMs": 0,
          "value": 0
        },
        {
          "timeMs": 100,
          "value": 10
        },
        {
          "timeMs": 190,
          "value": -5
        },
        {
          "timeMs": 340,
          "value": -5
        },
        {
          "timeMs": 430,
          "value": -4
        },
        {
          "timeMs": 520,
          "value": 10
        },
        {
          "timeMs": 660,
          "value": 23.7
        },
        {
          "timeMs": 720,
          "value": 18
        },
        {
          "timeMs": 860,
          "value": 5
        },
        {
          "timeMs": 980,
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
      "interpolation": "smooth",
      "keyframes": [
        {
          "timeMs": 0,
          "value": 0
        },
        {
          "timeMs": 100,
          "value": 14
        },
        {
          "timeMs": 190,
          "value": -6
        },
        {
          "timeMs": 340,
          "value": -10
        },
        {
          "timeMs": 430,
          "value": -8
        },
        {
          "timeMs": 520,
          "value": 12
        },
        {
          "timeMs": 660,
          "value": -7.7
        },
        {
          "timeMs": 720,
          "value": -5
        },
        {
          "timeMs": 860,
          "value": 5
        },
        {
          "timeMs": 980,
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
      "interpolation": "smooth",
      "keyframes": [
        {
          "timeMs": 0,
          "value": 0
        },
        {
          "timeMs": 100,
          "value": 12
        },
        {
          "timeMs": 190,
          "value": -8
        },
        {
          "timeMs": 340,
          "value": -12
        },
        {
          "timeMs": 430,
          "value": -10
        },
        {
          "timeMs": 520,
          "value": 15
        },
        {
          "timeMs": 660,
          "value": -25
        },
        {
          "timeMs": 720,
          "value": -18
        },
        {
          "timeMs": 860,
          "value": 5
        },
        {
          "timeMs": 980,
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
      "interpolation": "smooth",
      "keyframes": [
        {
          "timeMs": 0,
          "value": 0
        },
        {
          "timeMs": 100,
          "value": -8
        },
        {
          "timeMs": 190,
          "value": 5
        },
        {
          "timeMs": 340,
          "value": 8
        },
        {
          "timeMs": 430,
          "value": 7
        },
        {
          "timeMs": 520,
          "value": -10
        },
        {
          "timeMs": 660,
          "value": -15
        },
        {
          "timeMs": 720,
          "value": -12
        },
        {
          "timeMs": 860,
          "value": -5
        },
        {
          "timeMs": 980,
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
      "interpolation": "smooth",
      "keyframes": [
        {
          "timeMs": 0,
          "value": 0
        },
        {
          "timeMs": 100,
          "value": -5
        },
        {
          "timeMs": 190,
          "value": 0
        },
        {
          "timeMs": 340,
          "value": 0
        },
        {
          "timeMs": 430,
          "value": 0
        },
        {
          "timeMs": 520,
          "value": 2
        },
        {
          "timeMs": 660,
          "value": 4.5
        },
        {
          "timeMs": 720,
          "value": 3
        },
        {
          "timeMs": 860,
          "value": 0
        },
        {
          "timeMs": 980,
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
      "interpolation": "smooth",
      "keyframes": [
        {
          "timeMs": 0,
          "value": 0
        },
        {
          "timeMs": 100,
          "value": 30
        },
        {
          "timeMs": 190,
          "value": -72
        },
        {
          "timeMs": 340,
          "value": -110
        },
        {
          "timeMs": 430,
          "value": -108
        },
        {
          "timeMs": 520,
          "value": -50
        },
        {
          "timeMs": 660,
          "value": 20.8
        },
        {
          "timeMs": 720,
          "value": 10
        },
        {
          "timeMs": 860,
          "value": -35
        },
        {
          "timeMs": 980,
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
      "interpolation": "smooth",
      "keyframes": [
        {
          "timeMs": 0,
          "value": 0
        },
        {
          "timeMs": 100,
          "value": -45
        },
        {
          "timeMs": 190,
          "value": -50
        },
        {
          "timeMs": 340,
          "value": -70
        },
        {
          "timeMs": 430,
          "value": -68
        },
        {
          "timeMs": 520,
          "value": -35
        },
        {
          "timeMs": 660,
          "value": -23.9
        },
        {
          "timeMs": 720,
          "value": -20
        },
        {
          "timeMs": 860,
          "value": -25
        },
        {
          "timeMs": 980,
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
      "interpolation": "smooth",
      "keyframes": [
        {
          "timeMs": 0,
          "value": 0
        },
        {
          "timeMs": 100,
          "value": 0
        },
        {
          "timeMs": 190,
          "value": 4
        },
        {
          "timeMs": 340,
          "value": 5
        },
        {
          "timeMs": 430,
          "value": 5
        },
        {
          "timeMs": 520,
          "value": 15
        },
        {
          "timeMs": 660,
          "value": 25
        },
        {
          "timeMs": 720,
          "value": 15
        },
        {
          "timeMs": 860,
          "value": 10
        },
        {
          "timeMs": 980,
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
      "interpolation": "smooth",
      "keyframes": [
        {
          "timeMs": 0,
          "value": 0
        },
        {
          "timeMs": 100,
          "value": 5
        },
        {
          "timeMs": 190,
          "value": 0
        },
        {
          "timeMs": 340,
          "value": 0
        },
        {
          "timeMs": 430,
          "value": 0
        },
        {
          "timeMs": 520,
          "value": -5
        },
        {
          "timeMs": 660,
          "value": -12.9
        },
        {
          "timeMs": 720,
          "value": -10
        },
        {
          "timeMs": 860,
          "value": 0
        },
        {
          "timeMs": 980,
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
      "interpolation": "smooth",
      "keyframes": [
        {
          "timeMs": 0,
          "value": 0
        },
        {
          "timeMs": 100,
          "value": -10
        },
        {
          "timeMs": 190,
          "value": -72
        },
        {
          "timeMs": 340,
          "value": -110
        },
        {
          "timeMs": 430,
          "value": -108
        },
        {
          "timeMs": 520,
          "value": -52
        },
        {
          "timeMs": 660,
          "value": -26.3
        },
        {
          "timeMs": 720,
          "value": -18
        },
        {
          "timeMs": 860,
          "value": -45
        },
        {
          "timeMs": 980,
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
      "interpolation": "smooth",
      "keyframes": [
        {
          "timeMs": 0,
          "value": 0
        },
        {
          "timeMs": 100,
          "value": -40
        },
        {
          "timeMs": 190,
          "value": -50
        },
        {
          "timeMs": 340,
          "value": -70
        },
        {
          "timeMs": 430,
          "value": -68
        },
        {
          "timeMs": 520,
          "value": -32
        },
        {
          "timeMs": 660,
          "value": -4.4
        },
        {
          "timeMs": 720,
          "value": -10
        },
        {
          "timeMs": 860,
          "value": -25
        },
        {
          "timeMs": 980,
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
      "interpolation": "smooth",
      "keyframes": [
        {
          "timeMs": 0,
          "value": 0
        },
        {
          "timeMs": 100,
          "value": 0
        },
        {
          "timeMs": 190,
          "value": 4
        },
        {
          "timeMs": 340,
          "value": 5
        },
        {
          "timeMs": 430,
          "value": 5
        },
        {
          "timeMs": 520,
          "value": 15
        },
        {
          "timeMs": 660,
          "value": 25
        },
        {
          "timeMs": 720,
          "value": 15
        },
        {
          "timeMs": 860,
          "value": 10
        },
        {
          "timeMs": 980,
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
      "interpolation": "smooth",
      "keyframes": [
        {
          "timeMs": 0,
          "value": 0
        },
        {
          "timeMs": 100,
          "value": -25
        },
        {
          "timeMs": 190,
          "value": -18
        },
        {
          "timeMs": 340,
          "value": -30
        },
        {
          "timeMs": 430,
          "value": -28
        },
        {
          "timeMs": 520,
          "value": -15
        },
        {
          "timeMs": 660,
          "value": -11
        },
        {
          "timeMs": 720,
          "value": -10
        },
        {
          "timeMs": 860,
          "value": -15
        },
        {
          "timeMs": 980,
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
      "interpolation": "smooth",
      "keyframes": [
        {
          "timeMs": 0,
          "value": 0
        },
        {
          "timeMs": 100,
          "value": 58
        },
        {
          "timeMs": 190,
          "value": 52
        },
        {
          "timeMs": 340,
          "value": 80
        },
        {
          "timeMs": 430,
          "value": 76
        },
        {
          "timeMs": 520,
          "value": 55
        },
        {
          "timeMs": 660,
          "value": 111.7
        },
        {
          "timeMs": 720,
          "value": 95
        },
        {
          "timeMs": 860,
          "value": 45
        },
        {
          "timeMs": 980,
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
      "interpolation": "smooth",
      "keyframes": [
        {
          "timeMs": 0,
          "value": 0
        },
        {
          "timeMs": 100,
          "value": -8
        },
        {
          "timeMs": 190,
          "value": -5
        },
        {
          "timeMs": 340,
          "value": -10
        },
        {
          "timeMs": 430,
          "value": -9
        },
        {
          "timeMs": 520,
          "value": -5
        },
        {
          "timeMs": 660,
          "value": -18.2
        },
        {
          "timeMs": 720,
          "value": -12
        },
        {
          "timeMs": 860,
          "value": -5
        },
        {
          "timeMs": 980,
          "value": 0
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
      "interpolation": "smooth",
      "keyframes": [
        {
          "timeMs": 0,
          "value": 0
        },
        {
          "timeMs": 100,
          "value": -12
        },
        {
          "timeMs": 190,
          "value": -10
        },
        {
          "timeMs": 340,
          "value": -15
        },
        {
          "timeMs": 430,
          "value": -14
        },
        {
          "timeMs": 520,
          "value": -10
        },
        {
          "timeMs": 660,
          "value": -15
        },
        {
          "timeMs": 720,
          "value": -12
        },
        {
          "timeMs": 860,
          "value": -5
        },
        {
          "timeMs": 980,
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
      "interpolation": "smooth",
      "keyframes": [
        {
          "timeMs": 0,
          "value": 0
        },
        {
          "timeMs": 100,
          "value": -25
        },
        {
          "timeMs": 190,
          "value": -18
        },
        {
          "timeMs": 340,
          "value": -30
        },
        {
          "timeMs": 430,
          "value": -28
        },
        {
          "timeMs": 520,
          "value": -15
        },
        {
          "timeMs": 660,
          "value": -24.4
        },
        {
          "timeMs": 720,
          "value": -22
        },
        {
          "timeMs": 860,
          "value": -15
        },
        {
          "timeMs": 980,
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
      "interpolation": "smooth",
      "keyframes": [
        {
          "timeMs": 0,
          "value": 0
        },
        {
          "timeMs": 100,
          "value": 58
        },
        {
          "timeMs": 190,
          "value": 52
        },
        {
          "timeMs": 340,
          "value": 80
        },
        {
          "timeMs": 430,
          "value": 76
        },
        {
          "timeMs": 520,
          "value": 55
        },
        {
          "timeMs": 660,
          "value": 99.6
        },
        {
          "timeMs": 720,
          "value": 88
        },
        {
          "timeMs": 860,
          "value": 45
        },
        {
          "timeMs": 980,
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
      "interpolation": "smooth",
      "keyframes": [
        {
          "timeMs": 0,
          "value": 0
        },
        {
          "timeMs": 100,
          "value": -8
        },
        {
          "timeMs": 190,
          "value": -5
        },
        {
          "timeMs": 340,
          "value": -10
        },
        {
          "timeMs": 430,
          "value": -9
        },
        {
          "timeMs": 520,
          "value": -5
        },
        {
          "timeMs": 660,
          "value": 25.6
        },
        {
          "timeMs": 720,
          "value": 20
        },
        {
          "timeMs": 860,
          "value": -5
        },
        {
          "timeMs": 980,
          "value": 0
        },
        {
          "timeMs": 1080,
          "value": 0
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
          "timeMs": 100,
          "value": -12
        },
        {
          "timeMs": 190,
          "value": -10
        },
        {
          "timeMs": 340,
          "value": -15
        },
        {
          "timeMs": 430,
          "value": -14
        },
        {
          "timeMs": 520,
          "value": -10
        },
        {
          "timeMs": 660,
          "value": -15
        },
        {
          "timeMs": 720,
          "value": -12
        },
        {
          "timeMs": 860,
          "value": -5
        },
        {
          "timeMs": 980,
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
      "timeMs": 660,
      "type": "impact",
      "name": "heavy_ground_impact"
    }
  ]
};
if (!window.EDITOR_LOCAL_CHARACTER_MOTIONS.giant_goblin_cragbreaker.some(m => m.id === unarmedJumpSlam.id)) window.EDITOR_LOCAL_CHARACTER_MOTIONS.giant_goblin_cragbreaker.push(unarmedJumpSlam);
