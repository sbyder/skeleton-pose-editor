// Local-only extra character bundle for the GitHub pose editor.
window.EDITOR_EXTRA_CHARACTER_BUNDLES_READY=Promise.resolve().then(()=>{
 const bundle={
  "format": "rpg-character-bundle-v1",
  "serverAsset": {
    "id": "giant_goblin_cragbreaker",
    "version": 1,
    "state": "local_draft",
    "name": "巨人哥布林·裂山",
    "rig_id": "humanoid_biped_3q_right",
    "rig_version": 2
  },
  "rig": {
    "assetType": "rig_template",
    "id": "humanoid_biped_3q_right",
    "schemaVersion": "1.0.0",
    "version": "2.0.0",
    "name": "通用双足人形 / 右前3/4（腕关节版）",
    "view": {
      "id": "three_quarter_right"
    },
    "boneSpace": "parent_local_pivot_origin",
    "coordinateSystem": {
      "unit": "px",
      "xAxis": "right",
      "yAxis": "down",
      "rotationDirection": "clockwise",
      "angleUnit": "degrees"
    },
    "bones": [
      {
        "id": "root",
        "parentId": null,
        "role": "root",
        "bindOffset": {
          "x": 0,
          "y": 0
        },
        "lengthPx": 0,
        "defaultRotationDeg": 0,
        "rotationLimitsDeg": [
          -180,
          180
        ]
      },
      {
        "id": "pelvis",
        "parentId": "root",
        "role": "pelvis",
        "bindOffset": {
          "x": 0,
          "y": -200
        },
        "lengthPx": 36,
        "defaultRotationDeg": 0,
        "rotationLimitsDeg": [
          -25,
          25
        ]
      },
      {
        "id": "spine_lower",
        "parentId": "pelvis",
        "role": "spine_lower",
        "bindOffset": {
          "x": 0,
          "y": -34
        },
        "lengthPx": 57,
        "defaultRotationDeg": 0,
        "rotationLimitsDeg": [
          -25,
          25
        ]
      },
      {
        "id": "chest",
        "parentId": "spine_lower",
        "role": "chest",
        "bindOffset": {
          "x": 0,
          "y": -64
        },
        "lengthPx": 66,
        "defaultRotationDeg": 0,
        "rotationLimitsDeg": [
          -25,
          25
        ]
      },
      {
        "id": "neck",
        "parentId": "chest",
        "role": "neck",
        "bindOffset": {
          "x": 0,
          "y": -60
        },
        "lengthPx": 19,
        "defaultRotationDeg": 0,
        "rotationLimitsDeg": [
          -30,
          30
        ]
      },
      {
        "id": "head",
        "parentId": "neck",
        "role": "head",
        "bindOffset": {
          "x": 3,
          "y": -24
        },
        "lengthPx": 45,
        "defaultRotationDeg": 0,
        "rotationLimitsDeg": [
          -45,
          45
        ]
      },
      {
        "id": "shoulder_l",
        "parentId": "chest",
        "role": "shoulder_left",
        "bindOffset": {
          "x": -36,
          "y": -47
        },
        "lengthPx": 24,
        "defaultRotationDeg": 0,
        "rotationLimitsDeg": [
          -35,
          35
        ]
      },
      {
        "id": "upper_arm_l",
        "parentId": "shoulder_l",
        "role": "upper_arm_left",
        "bindOffset": {
          "x": -17,
          "y": 9
        },
        "lengthPx": 72,
        "defaultRotationDeg": 0,
        "rotationLimitsDeg": [
          -110,
          145
        ]
      },
      {
        "id": "forearm_l",
        "parentId": "upper_arm_l",
        "role": "forearm_left",
        "bindOffset": {
          "x": -29,
          "y": 65
        },
        "lengthPx": 65,
        "defaultRotationDeg": 0,
        "rotationLimitsDeg": [
          -145,
          10
        ]
      },
      {
        "id": "wrist_l",
        "parentId": "forearm_l",
        "role": "wrist_left",
        "bindOffset": {
          "x": -20,
          "y": 46
        },
        "lengthPx": 18,
        "defaultRotationDeg": 0,
        "rotationLimitsDeg": [
          -55,
          55
        ]
      },
      {
        "id": "hand_l",
        "parentId": "wrist_l",
        "role": "hand_left",
        "bindOffset": {
          "x": -2,
          "y": 18
        },
        "lengthPx": 16,
        "defaultRotationDeg": 0,
        "rotationLimitsDeg": [
          -25,
          25
        ]
      },
      {
        "id": "shoulder_r",
        "parentId": "chest",
        "role": "shoulder_right",
        "bindOffset": {
          "x": 37,
          "y": -48
        },
        "lengthPx": 24,
        "defaultRotationDeg": 0,
        "rotationLimitsDeg": [
          -35,
          35
        ]
      },
      {
        "id": "upper_arm_r",
        "parentId": "shoulder_r",
        "role": "upper_arm_right",
        "bindOffset": {
          "x": 17,
          "y": 9
        },
        "lengthPx": 72,
        "defaultRotationDeg": 0,
        "rotationLimitsDeg": [
          -110,
          145
        ]
      },
      {
        "id": "forearm_r",
        "parentId": "upper_arm_r",
        "role": "forearm_right",
        "bindOffset": {
          "x": 29,
          "y": 65
        },
        "lengthPx": 65,
        "defaultRotationDeg": 0,
        "rotationLimitsDeg": [
          -145,
          10
        ]
      },
      {
        "id": "wrist_r",
        "parentId": "forearm_r",
        "role": "wrist_right",
        "bindOffset": {
          "x": 20,
          "y": 46
        },
        "lengthPx": 18,
        "defaultRotationDeg": 0,
        "rotationLimitsDeg": [
          -55,
          55
        ]
      },
      {
        "id": "hand_r",
        "parentId": "wrist_r",
        "role": "hand_right",
        "bindOffset": {
          "x": 2,
          "y": 18
        },
        "lengthPx": 16,
        "defaultRotationDeg": 0,
        "rotationLimitsDeg": [
          -25,
          25
        ]
      },
      {
        "id": "thigh_l",
        "parentId": "pelvis",
        "role": "thigh_left",
        "bindOffset": {
          "x": -23,
          "y": 8
        },
        "lengthPx": 102,
        "defaultRotationDeg": 0,
        "rotationLimitsDeg": [
          -85,
          90
        ]
      },
      {
        "id": "shin_l",
        "parentId": "thigh_l",
        "role": "shin_left",
        "bindOffset": {
          "x": -8,
          "y": 102
        },
        "lengthPx": 101,
        "defaultRotationDeg": 0,
        "rotationLimitsDeg": [
          -10,
          145
        ]
      },
      {
        "id": "foot_l",
        "parentId": "shin_l",
        "role": "foot_left",
        "bindOffset": {
          "x": -1,
          "y": 101
        },
        "lengthPx": 33,
        "defaultRotationDeg": 0,
        "rotationLimitsDeg": [
          -50,
          55
        ]
      },
      {
        "id": "toe_l",
        "parentId": "foot_l",
        "role": "toe_left",
        "bindOffset": {
          "x": -3,
          "y": 20
        },
        "lengthPx": 22,
        "defaultRotationDeg": 0,
        "rotationLimitsDeg": [
          -35,
          35
        ]
      },
      {
        "id": "thigh_r",
        "parentId": "pelvis",
        "role": "thigh_right",
        "bindOffset": {
          "x": 23,
          "y": 8
        },
        "lengthPx": 102,
        "defaultRotationDeg": 0,
        "rotationLimitsDeg": [
          -85,
          90
        ]
      },
      {
        "id": "shin_r",
        "parentId": "thigh_r",
        "role": "shin_right",
        "bindOffset": {
          "x": 8,
          "y": 102
        },
        "lengthPx": 101,
        "defaultRotationDeg": 0,
        "rotationLimitsDeg": [
          -10,
          145
        ]
      },
      {
        "id": "foot_r",
        "parentId": "shin_r",
        "role": "foot_right",
        "bindOffset": {
          "x": 1,
          "y": 101
        },
        "lengthPx": 33,
        "defaultRotationDeg": 0,
        "rotationLimitsDeg": [
          -50,
          55
        ]
      },
      {
        "id": "toe_r",
        "parentId": "foot_r",
        "role": "toe_right",
        "bindOffset": {
          "x": 3,
          "y": 20
        },
        "lengthPx": 22,
        "defaultRotationDeg": 0,
        "rotationLimitsDeg": [
          -35,
          35
        ]
      }
    ]
  },
  "data": {
    "assetType": "character_skin",
    "schemaVersion": "1.0.0",
    "id": "giant_goblin_cragbreaker",
    "name": "巨人哥布林·裂山",
    "rig": {
      "id": "humanoid_biped_3q_right",
      "version": 2
    },
    "viewId": "three_quarter_right",
    "coordinateSpace": "bone_local",
    "referenceCanvas": {
      "width": 900,
      "height": 900
    },
    "bindPose": {
      "root": {
        "restOffset": [
          0,
          60
        ],
        "rotationDeg": 0
      },
      "pelvis": {
        "restOffset": [
          0,
          -280
        ],
        "rotationDeg": 0
      },
      "spine_lower": {
        "restOffset": [
          0,
          -45
        ],
        "rotationDeg": 0
      },
      "chest": {
        "restOffset": [
          0,
          -88
        ],
        "rotationDeg": 0
      },
      "neck": {
        "restOffset": [
          4,
          -50
        ],
        "rotationDeg": 0
      },
      "head": {
        "restOffset": [
          8,
          -24
        ],
        "rotationDeg": 0
      },
      "shoulder_l": {
        "restOffset": [
          -94,
          -55
        ],
        "rotationDeg": 0
      },
      "upper_arm_l": {
        "restOffset": [
          -30,
          14
        ],
        "rotationDeg": 0
      },
      "forearm_l": {
        "restOffset": [
          -40,
          145
        ],
        "rotationDeg": 0
      },
      "wrist_l": {
        "restOffset": [
          -25,
          82
        ],
        "rotationDeg": 0
      },
      "hand_l": {
        "restOffset": [
          -2,
          18
        ],
        "rotationDeg": 0
      },
      "shoulder_r": {
        "restOffset": [
          86,
          -48
        ],
        "rotationDeg": 0
      },
      "upper_arm_r": {
        "restOffset": [
          28,
          14
        ],
        "rotationDeg": 35
      },
      "forearm_r": {
        "restOffset": [
          42,
          145
        ],
        "rotationDeg": 0
      },
      "wrist_r": {
        "restOffset": [
          27,
          82
        ],
        "rotationDeg": 0
      },
      "hand_r": {
        "restOffset": [
          2,
          18
        ],
        "rotationDeg": 0
      },
      "thigh_l": {
        "restOffset": [
          -52,
          18
        ],
        "rotationDeg": 0
      },
      "shin_l": {
        "restOffset": [
          -14,
          100
        ],
        "rotationDeg": 0
      },
      "foot_l": {
        "restOffset": [
          -3,
          82
        ],
        "rotationDeg": 0
      },
      "toe_l": {
        "restOffset": [
          -4,
          22
        ],
        "rotationDeg": 0
      },
      "thigh_r": {
        "restOffset": [
          52,
          18
        ],
        "rotationDeg": 0
      },
      "shin_r": {
        "restOffset": [
          14,
          100
        ],
        "rotationDeg": 0
      },
      "foot_r": {
        "restOffset": [
          3,
          82
        ],
        "rotationDeg": 0
      },
      "toe_r": {
        "restOffset": [
          4,
          22
        ],
        "rotationDeg": 0
      }
    },
    "partOverrides": {
      "head": {
        "scaleX": 0.68,
        "scaleY": 0.82,
        "offsetX": 18,
        "offsetY": 8
      },
      "neck": {
        "scaleX": 0.9,
        "scaleY": 0.92
      },
      "chest": {
        "scaleX": 1.25,
        "scaleY": 1.08
      },
      "spine_lower": {
        "scaleX": 1.12,
        "scaleY": 1.04
      },
      "thigh_l": {
        "scaleX": 1.18,
        "scaleY": 1.05
      },
      "thigh_r": {
        "scaleX": 1.18,
        "scaleY": 1.05
      },
      "shin_l": {
        "scaleX": 1.16,
        "scaleY": 1.05
      },
      "shin_r": {
        "scaleX": 1.16,
        "scaleY": 1.05
      },
      "foot_l": {
        "scaleX": 1.32,
        "scaleY": 1.12,
        "rotationDeg": -9.687685608134416
      },
      "foot_r": {
        "scaleX": 1.32,
        "scaleY": 1.12,
        "rotationDeg": 7.47574473382349
      },
      "hand_l": {
        "scaleX": 1.42,
        "scaleY": 1.22
      },
      "hand_r": {
        "scaleX": 1.34,
        "scaleY": 1.18
      },
      "upper_arm_l": {
        "scaleX": 1.16,
        "scaleY": 1.05,
        "rotationDeg": 21.225063041522844
      },
      "upper_arm_r": {
        "scaleX": 1.16,
        "scaleY": 1.05
      },
      "forearm_l": {
        "scaleX": 1.18,
        "scaleY": 1.05,
        "rotationDeg": 19.831553796871503
      },
      "forearm_r": {
        "scaleX": 1.18,
        "scaleY": 1.05
      },
      "toe_l": {
        "rotationDeg": -12.777861766660976,
        "offsetX": -3.401392688186777,
        "offsetY": -2.56310335168117
      }
    },
    "parts": [
      {
        "id": "thigh_r",
        "boneId": "thigh_r",
        "asset": "parts/thigh_r.svg",
        "coordinateSpace": "bone_local",
        "bounds": {
          "x": -65,
          "y": -20,
          "width": 130,
          "height": 175
        },
        "zIndex": 0,
        "slot": "thigh_r",
        "description": "thigh_r"
      },
      {
        "id": "shin_r",
        "boneId": "shin_r",
        "asset": "parts/shin_r.svg",
        "coordinateSpace": "bone_local",
        "bounds": {
          "x": -55,
          "y": -15,
          "width": 110,
          "height": 170
        },
        "zIndex": 10,
        "slot": "shin_r",
        "description": "shin_r"
      },
      {
        "id": "foot_r",
        "boneId": "foot_r",
        "asset": "parts/foot_r.svg",
        "coordinateSpace": "bone_local",
        "bounds": {
          "x": -55,
          "y": -20,
          "width": 140,
          "height": 100
        },
        "zIndex": 20,
        "slot": "foot_r",
        "description": "foot_r"
      },
      {
        "id": "toe_r",
        "boneId": "toe_r",
        "asset": "parts/toe_r.svg",
        "coordinateSpace": "bone_local",
        "bounds": {
          "x": -40,
          "y": -20,
          "width": 90,
          "height": 65
        },
        "zIndex": 30,
        "slot": "toe_r",
        "description": "toe_r"
      },
      {
        "id": "shoulder_r",
        "boneId": "shoulder_r",
        "asset": "parts/shoulder_r.svg",
        "coordinateSpace": "bone_local",
        "bounds": {
          "x": -65,
          "y": -95,
          "width": 130,
          "height": 135
        },
        "zIndex": 40,
        "slot": "shoulder_r",
        "description": "shoulder_r"
      },
      {
        "id": "upper_arm_r",
        "boneId": "upper_arm_r",
        "asset": "parts/upper_arm_r.svg",
        "coordinateSpace": "bone_local",
        "bounds": {
          "x": -75,
          "y": -20,
          "width": 150,
          "height": 190
        },
        "zIndex": 50,
        "slot": "upper_arm_r",
        "description": "upper_arm_r"
      },
      {
        "id": "forearm_r",
        "boneId": "forearm_r",
        "asset": "parts/forearm_r.svg",
        "coordinateSpace": "bone_local",
        "bounds": {
          "x": -81,
          "y": -20,
          "width": 162,
          "height": 180
        },
        "zIndex": 60,
        "slot": "forearm_r",
        "description": "forearm_r"
      },
      {
        "id": "hand_r",
        "boneId": "wrist_r",
        "asset": "parts/hand_r.svg",
        "coordinateSpace": "bone_local",
        "bounds": {
          "x": -60,
          "y": -18,
          "width": 120,
          "height": 118
        },
        "zIndex": 80,
        "slot": "hand_r",
        "description": "hand artwork attached at wrist_r (palm root); hand_r is a non-rendering palm-center locator"
      },
      {
        "id": "pelvis",
        "boneId": "pelvis",
        "asset": "parts/pelvis.svg",
        "coordinateSpace": "bone_local",
        "bounds": {
          "x": -90,
          "y": -60,
          "width": 180,
          "height": 230
        },
        "zIndex": 90,
        "slot": "pelvis",
        "description": "pelvis"
      },
      {
        "id": "spine_lower",
        "boneId": "spine_lower",
        "asset": "parts/spine_lower.svg",
        "coordinateSpace": "bone_local",
        "bounds": {
          "x": -80,
          "y": -120,
          "width": 160,
          "height": 180
        },
        "zIndex": 100,
        "slot": "spine_lower",
        "description": "tapered lower torso, broad at chest and narrow at pelvis"
      },
      {
        "id": "chest",
        "boneId": "chest",
        "asset": "parts/chest.svg",
        "coordinateSpace": "bone_local",
        "bounds": {
          "x": -145,
          "y": -170,
          "width": 290,
          "height": 240
        },
        "zIndex": 110,
        "slot": "chest",
        "description": "chest"
      },
      {
        "id": "neck",
        "boneId": "neck",
        "asset": "parts/neck.svg",
        "coordinateSpace": "bone_local",
        "bounds": {
          "x": -60,
          "y": -100,
          "width": 120,
          "height": 150
        },
        "zIndex": 120,
        "slot": "neck",
        "description": "neck"
      },
      {
        "id": "head",
        "boneId": "head",
        "asset": "parts/head.svg",
        "coordinateSpace": "bone_local",
        "bounds": {
          "x": -130,
          "y": -140,
          "width": 250,
          "height": 220
        },
        "zIndex": 130,
        "slot": "head",
        "description": "stern three-quarter goblin head with angular muzzle and heavy brow"
      },
      {
        "id": "thigh_l",
        "boneId": "thigh_l",
        "asset": "parts/thigh_l.svg",
        "coordinateSpace": "bone_local",
        "bounds": {
          "x": -70,
          "y": -20,
          "width": 140,
          "height": 180
        },
        "zIndex": 140,
        "slot": "thigh_l",
        "description": "thigh_l"
      },
      {
        "id": "shin_l",
        "boneId": "shin_l",
        "asset": "parts/shin_l.svg",
        "coordinateSpace": "bone_local",
        "bounds": {
          "x": -55,
          "y": -15,
          "width": 110,
          "height": 170
        },
        "zIndex": 150,
        "slot": "shin_l",
        "description": "shin_l"
      },
      {
        "id": "foot_l",
        "boneId": "foot_l",
        "asset": "parts/foot_l.svg",
        "coordinateSpace": "bone_local",
        "bounds": {
          "x": -55,
          "y": -20,
          "width": 140,
          "height": 100
        },
        "zIndex": 160,
        "slot": "foot_l",
        "description": "foot_l"
      },
      {
        "id": "toe_l",
        "boneId": "toe_l",
        "asset": "parts/toe_l.svg",
        "coordinateSpace": "bone_local",
        "bounds": {
          "x": -40,
          "y": -20,
          "width": 90,
          "height": 65
        },
        "zIndex": 170,
        "slot": "toe_l",
        "description": "toe_l"
      },
      {
        "id": "shoulder_l",
        "boneId": "shoulder_l",
        "asset": "parts/shoulder_l.svg",
        "coordinateSpace": "bone_local",
        "bounds": {
          "x": -70,
          "y": -100,
          "width": 140,
          "height": 140
        },
        "zIndex": 180,
        "slot": "shoulder_l",
        "description": "shoulder_l"
      },
      {
        "id": "upper_arm_l",
        "boneId": "upper_arm_l",
        "asset": "parts/upper_arm_l.svg",
        "coordinateSpace": "bone_local",
        "bounds": {
          "x": -73,
          "y": -20,
          "width": 146,
          "height": 190
        },
        "zIndex": 190,
        "slot": "upper_arm_l",
        "description": "upper_arm_l"
      },
      {
        "id": "forearm_l",
        "boneId": "forearm_l",
        "asset": "parts/forearm_l.svg",
        "coordinateSpace": "bone_local",
        "bounds": {
          "x": -79,
          "y": -20,
          "width": 158,
          "height": 180
        },
        "zIndex": 200,
        "slot": "forearm_l",
        "description": "forearm_l"
      },
      {
        "id": "hand_l",
        "boneId": "wrist_l",
        "asset": "parts/hand_l.svg",
        "coordinateSpace": "bone_local",
        "bounds": {
          "x": -60,
          "y": -18,
          "width": 120,
          "height": 118
        },
        "zIndex": 220,
        "slot": "hand_l",
        "description": "hand artwork attached at wrist_l (palm root); hand_l is a non-rendering palm-center locator"
      },
      {
        "id": "weapon_stone_maul",
        "boneId": "wrist_r",
        "asset": "weapons/giant_goblin_stone_maul.svg",
        "coordinateSpace": "bone_local",
        "bounds": {
          "x": -105,
          "y": -260,
          "width": 210,
          "height": 680
        },
        "zIndex": 231,
        "slot": "weapon",
        "weaponId": "giant_goblin_stone_maul",
        "description": "保留原锤头与右手握点；锤柄向画面左侧延长，左手握持延长段。"
      }
    ],
    "drawOrder": [
      "thigh_r",
      "shin_r",
      "foot_r",
      "toe_r",
      "shoulder_r",
      "upper_arm_r",
      "forearm_r",
      "hand_r",
      "pelvis",
      "spine_lower",
      "chest",
      "neck",
      "head",
      "thigh_l",
      "shin_l",
      "foot_l",
      "toe_l",
      "shoulder_l",
      "upper_arm_l",
      "forearm_l",
      "hand_l"
    ],
    "appearance": {
      "style": "stylized hand-drawn vector fantasy",
      "palette": [
        "#879644",
        "#b6bd62",
        "#35452c",
        "#95613d",
        "#6e6a5c"
      ],
      "notes": "巨人哥布林；低头前探的小头、隆起宽肩与厚胸、上宽下窄的下躯干、长臂垂至大腿、短粗承重腿；头部为压眉长吻与收紧獠牙嘴，双手为腕部起点的厚重握拳。代码绘制SVG，非精灵图。"
    },
    "equipmentSlots": [],
    "attachmentPoints": [],
    "boneOverrides": {
      "toe_l": {
        "offsetX": 78.96284061401488,
        "offsetY": 14.394655740928044
      },
      "toe_r": {
        "offsetX": 65.44616588893466,
        "offsetY": 36.22886735835021
      },
      "foot_l": {
        "offsetX": -2.5114074192048204,
        "offsetY": 24.906307769483305
      },
      "foot_r": {
        "offsetX": -10.062745945660849,
        "offsetY": 18.155812424474206
      },
      "shoulder_l": {
        "offsetX": -22.28223447665262,
        "offsetY": 25.174789488468367
      },
      "wrist_l": {
        "offsetX": -8.052983890094659,
        "offsetY": 40.61174748835312
      },
      "wrist_r": {
        "offsetX": -21.150848541991586,
        "offsetY": 38.796594569844856
      },
      "head": {
        "offsetX": 29.26468241739697,
        "offsetY": 37.236953062844805
      },
      "neck": {
        "offsetX": 8.981047521791977,
        "offsetY": 2.3010032111651455
      },
      "upper_arm_l": {
        "offsetX": 8.265146255005138,
        "offsetY": -17.72004616815699
      }
    },
    "weapons": [
      {
        "id": "giant_goblin_stone_maul",
        "name": "裂山重锤",
        "type": "hammer",
        "asset": "weapons/giant_goblin_stone_maul.svg",
        "attachBoneId": "wrist_r",
        "offset": {
          "x": -2,
          "y": -5,
          "rotationDeg": 0,
          "scaleX": 1.12,
          "scaleY": 1.12
        },
        "description": "以整块灰岩锻成的巨型战锤，粗木柄向握柄末端延长，供双手握持。",
        "bounds": {
          "x": -105,
          "y": -260,
          "width": 210,
          "height": 680
        },
        "grip": {
          "mode": "perpendicular_to_attachment_edge",
          "attachmentEdge": [
            "wrist_r",
            "hand_r"
          ],
          "point": {
            "x": 0,
            "y": 150
          },
          "handAnchor": {
            "x": 0,
            "y": 12
          },
          "axisStart": {
            "x": 0,
            "y": 160
          },
          "axisEnd": {
            "x": 0,
            "y": -210
          }
        },
        "gripDirection": "outward",
        "twoHandedRender": true
      }
    ]
  },
  "files": {
    "parts/neck.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-60 -100 120 150\"><defs>\n<linearGradient id=\"skin\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#b6bd62\"/><stop offset=\".38\" stop-color=\"#879644\"/><stop offset=\".78\" stop-color=\"#596b36\"/><stop offset=\"1\" stop-color=\"#35452c\"/></linearGradient>\n<linearGradient id=\"light\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#d0cb78\"/><stop offset=\"1\" stop-color=\"#83934a\"/></linearGradient>\n<linearGradient id=\"shadow\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#66763b\"/><stop offset=\"1\" stop-color=\"#35452d\"/></linearGradient>\n<linearGradient id=\"leather\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#95613d\"/><stop offset=\".55\" stop-color=\"#65432f\"/><stop offset=\"1\" stop-color=\"#3e3428\"/></linearGradient>\n<linearGradient id=\"metal\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#b4a58a\"/><stop offset=\".45\" stop-color=\"#6e6a5c\"/><stop offset=\"1\" stop-color=\"#373b34\"/></linearGradient>\n</defs><path d=\"M-39 -4 Q-49 -30 -34 -63 Q-16 -85 18 -73 Q42 -61 38 -28 L25 24 Q-1 42 -30 19Z\" fill=\"#879644\" stroke=\"#263027\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M-25 -43 Q0 -27 26 -43\" fill=\"none\" stroke=\"#c6bd72\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /></svg>",
    "parts/toe_r.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-40 -20 90 65\"><defs>\n<linearGradient id=\"skin\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#b6bd62\"/><stop offset=\".38\" stop-color=\"#879644\"/><stop offset=\".78\" stop-color=\"#596b36\"/><stop offset=\"1\" stop-color=\"#35452c\"/></linearGradient>\n<linearGradient id=\"light\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#d0cb78\"/><stop offset=\"1\" stop-color=\"#83934a\"/></linearGradient>\n<linearGradient id=\"shadow\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#66763b\"/><stop offset=\"1\" stop-color=\"#35452d\"/></linearGradient>\n<linearGradient id=\"leather\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#95613d\"/><stop offset=\".55\" stop-color=\"#65432f\"/><stop offset=\"1\" stop-color=\"#3e3428\"/></linearGradient>\n<linearGradient id=\"metal\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#b4a58a\"/><stop offset=\".45\" stop-color=\"#6e6a5c\"/><stop offset=\"1\" stop-color=\"#373b34\"/></linearGradient>\n</defs><path d=\"M-15 -4 Q0 -13 15 -5 L34 8 Q41 19 29 28 L-12 25 Q-28 18 -15 -4Z\" fill=\"#9eaa53\" stroke=\"#263027\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M-4 3 L1 19 M10 2 L16 18 M23 8 L27 19\" fill=\"none\" stroke=\"#4a5734\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /></svg>",
    "parts/spine_lower.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-80 -120 160 180\"><defs>\n<linearGradient id=\"skin\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#b6bd62\"/><stop offset=\".38\" stop-color=\"#879644\"/><stop offset=\".78\" stop-color=\"#596b36\"/><stop offset=\"1\" stop-color=\"#35452c\"/></linearGradient>\n<linearGradient id=\"light\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#d0cb78\"/><stop offset=\"1\" stop-color=\"#83934a\"/></linearGradient>\n<linearGradient id=\"shadow\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#66763b\"/><stop offset=\"1\" stop-color=\"#35452d\"/></linearGradient>\n<linearGradient id=\"leather\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#95613d\"/><stop offset=\".55\" stop-color=\"#65432f\"/><stop offset=\"1\" stop-color=\"#3e3428\"/></linearGradient>\n<linearGradient id=\"metal\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#b4a58a\"/><stop offset=\".45\" stop-color=\"#6e6a5c\"/><stop offset=\"1\" stop-color=\"#373b34\"/></linearGradient>\n</defs>\n<path d=\"M-67 -108 Q-73 -119 -51 -119 L43 -119 Q68 -118 69 -98 L53 -10 Q48 22 23 39 Q0 50 -24 39 Q-50 26 -55 -7Z\" fill=\"url(#skin)\" stroke=\"#263027\" stroke-width=\"5.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<path d=\"M-53 -91 Q-30 -111 -7 -104 L-14 27 Q-31 26 -45 10Z\" fill=\"#b6bd62\"/>\n<path d=\"M17 -103 Q47 -102 57 -82 L43 10 Q34 28 17 34 Q26 -15 17 -103Z\" fill=\"#66763b\" opacity=\".72\"/>\n<path d=\"M-43 -38 Q-18 -21 8 -29 M-35 4 Q-5 22 28 4\" fill=\"none\" stroke=\"#4f6035\" stroke-width=\"3.2\" stroke-linecap=\"round\"/>\n<path d=\"M-56 -70 Q0 -94 61 -72 L57 -52 Q2 -35 -54 -52Z\" fill=\"#76503a\" stroke=\"#263027\" stroke-width=\"3.5\" stroke-linejoin=\"round\"/>\n<path d=\"M-44 -65 Q-4 -79 48 -65\" fill=\"none\" stroke=\"#bd9360\" stroke-width=\"3\" stroke-linecap=\"round\"/></svg>",
    "parts/upper_arm_r.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-75 -20 150 190\"><defs>\n<linearGradient id=\"skin\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#b6bd62\"/><stop offset=\".38\" stop-color=\"#879644\"/><stop offset=\".78\" stop-color=\"#596b36\"/><stop offset=\"1\" stop-color=\"#35452c\"/></linearGradient>\n<linearGradient id=\"light\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#d0cb78\"/><stop offset=\"1\" stop-color=\"#83934a\"/></linearGradient>\n<linearGradient id=\"shadow\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#66763b\"/><stop offset=\"1\" stop-color=\"#35452d\"/></linearGradient>\n<linearGradient id=\"leather\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#95613d\"/><stop offset=\".55\" stop-color=\"#65432f\"/><stop offset=\"1\" stop-color=\"#3e3428\"/></linearGradient>\n<linearGradient id=\"metal\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#b4a58a\"/><stop offset=\".45\" stop-color=\"#6e6a5c\"/><stop offset=\"1\" stop-color=\"#373b34\"/></linearGradient>\n</defs><path d=\"M-33.0 -9 Q-48.0 4 -43.199999999999996 60.9 L-37.2 113.10000000000001 Q-30.0 153 0 155 Q33.0 151 34.8 104.39999999999999 L43.199999999999996 50.75 Q39.0 4 27.0 -9Z\" fill=\"#879644\" stroke=\"#263027\" stroke-width=\"5\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M-22.8 6 Q-30.0 46.4 -13.2 104.39999999999999 L-7.199999999999999 130.5 Q6.0 108.75 10.799999999999999 43.5 L13.2 5Z\" fill=\"#b6bd62\" stroke=\"none\" stroke-width=\"0\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M16.8 16 Q3.0 60.9 18.0 104.39999999999999\" fill=\"none\" stroke=\"#52643a\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /></svg>",
    "parts/hand_r.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-60 -18 120 118\"><defs>\n<linearGradient id=\"skin\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#b6bd62\"/><stop offset=\".38\" stop-color=\"#879644\"/><stop offset=\".78\" stop-color=\"#596b36\"/><stop offset=\"1\" stop-color=\"#35452c\"/></linearGradient>\n<linearGradient id=\"light\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#d0cb78\"/><stop offset=\"1\" stop-color=\"#83934a\"/></linearGradient>\n<linearGradient id=\"shadow\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#66763b\"/><stop offset=\"1\" stop-color=\"#35452d\"/></linearGradient>\n<linearGradient id=\"leather\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#95613d\"/><stop offset=\".55\" stop-color=\"#65432f\"/><stop offset=\"1\" stop-color=\"#3e3428\"/></linearGradient>\n<linearGradient id=\"metal\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#b4a58a\"/><stop offset=\".45\" stop-color=\"#6e6a5c\"/><stop offset=\"1\" stop-color=\"#373b34\"/></linearGradient>\n</defs><g transform=\"scale(-1 1)\">\n\n<path d=\"M-22 -16 Q-34 -9 -32 9 L-28 40 Q-26 55 -14 63 Q-6 68 1 59 Q8 67 16 59 Q27 61 31 48 L35 18 Q36 1 23 -12 Q9 -22 -7 -18Z\" fill=\"#7f9143\" stroke=\"#263027\" stroke-width=\"4.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<path d=\"M-22 -4 Q-10 -17 5 -11 Q19 -5 22 12 L17 34 Q3 43 -15 31Z\" fill=\"#9ba852\"/>\n<path d=\"M-27 28 Q-19 20 -11 27 Q-5 20 3 28 Q10 21 18 30 Q25 28 31 36 L29 48 Q21 58 14 52 Q7 61 0 53 Q-8 61 -15 52 Q-25 51 -27 40Z\" fill=\"#7f9143\" stroke=\"#263027\" stroke-width=\"3.5\" stroke-linejoin=\"round\"/>\n<path d=\"M12 7 Q24 -1 34 7 Q44 15 41 27 Q38 38 27 36 Q17 32 10 22Z\" fill=\"#7f9143\" stroke=\"#263027\" stroke-width=\"3.5\" stroke-linejoin=\"round\"/>\n<path d=\"M17 13 Q28 9 35 17\" fill=\"none\" stroke=\"#aeb565\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n<path d=\"M-20 38 Q-17 47 -10 49 M-4 38 Q0 49 6 51 M12 38 Q16 47 22 47\" fill=\"none\" stroke=\"#465735\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n<path d=\"M-15 2 Q-6 -3 2 1 M-13 15 Q-4 19 4 15\" fill=\"none\" stroke=\"#66783d\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n</g></svg>",
    "parts/head.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-130 -140 250 220\"><defs>\n<linearGradient id=\"skin\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#b6bd62\"/><stop offset=\".38\" stop-color=\"#879644\"/><stop offset=\".78\" stop-color=\"#596b36\"/><stop offset=\"1\" stop-color=\"#35452c\"/></linearGradient>\n<linearGradient id=\"light\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#d0cb78\"/><stop offset=\"1\" stop-color=\"#83934a\"/></linearGradient>\n<linearGradient id=\"shadow\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#66763b\"/><stop offset=\"1\" stop-color=\"#35452d\"/></linearGradient>\n<linearGradient id=\"leather\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#95613d\"/><stop offset=\".55\" stop-color=\"#65432f\"/><stop offset=\"1\" stop-color=\"#3e3428\"/></linearGradient>\n<linearGradient id=\"metal\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#b4a58a\"/><stop offset=\".45\" stop-color=\"#6e6a5c\"/><stop offset=\"1\" stop-color=\"#373b34\"/></linearGradient>\n</defs>\n<path d=\"M-58 -66 Q-96 -91 -119 -119 Q-110 -78 -77 -40Z\" fill=\"#8b9b4c\" stroke=\"#263027\" stroke-width=\"4.5\" stroke-linejoin=\"round\"/>\n<path d=\"M47 -73 Q68 -111 96 -125 Q91 -83 68 -47Z\" fill=\"#77883f\" stroke=\"#263027\" stroke-width=\"4\" stroke-linejoin=\"round\"/>\n<path d=\"M-66 4 Q-82 -20 -69 -58 Q-58 -96 -22 -111 Q17 -126 48 -98 Q72 -78 73 -48 Q77 -30 91 -15 Q103 -2 94 13 Q83 29 57 27 Q42 51 10 55 Q-30 57 -53 31 Q-63 19 -66 4Z\" fill=\"url(#skin)\" stroke=\"#263027\" stroke-width=\"5.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<path d=\"M-61 -65 Q-43 -111 -7 -116 Q29 -119 52 -91 L37 -76 Q-2 -95 -39 -57Z\" fill=\"#64763a\"/>\n<path d=\"M-50 -75 Q-28 -91 -7 -86 M12 -91 Q34 -96 49 -78\" fill=\"none\" stroke=\"#d0c47a\" stroke-width=\"3.5\" stroke-linecap=\"round\"/>\n<path d=\"M-59 -21 Q-47 -2 -28 7 L-43 23 Q-63 9 -59 -21Z\" fill=\"#75883e\"/>\n<path d=\"M17 -14 Q39 -29 62 -14 Q65 4 45 15 L23 7Z\" fill=\"#6d7e3c\"/>\n<path d=\"M-49 -53 Q-29 -70 -5 -57 L-9 -42 Q-29 -34 -49 -44Z\" fill=\"#38452c\" stroke=\"#263027\" stroke-width=\"3\" stroke-linejoin=\"round\"/>\n<path d=\"M7 -55 Q27 -66 46 -51 L42 -38 Q24 -32 8 -43Z\" fill=\"#38452c\" stroke=\"#263027\" stroke-width=\"3\" stroke-linejoin=\"round\"/>\n<path d=\"M-40 -48 Q-25 -56 -13 -47 L-19 -39 Q-31 -36 -40 -48Z\" fill=\"#e2bd4d\" stroke=\"#263027\" stroke-width=\"2.5\"/>\n<path d=\"M-27 -49 L-29 -39\" stroke=\"#302c24\" stroke-width=\"4\" stroke-linecap=\"round\"/>\n<path d=\"M13 -48 Q27 -54 38 -45 L34 -38 Q22 -34 13 -41Z\" fill=\"#d9b54a\" stroke=\"#263027\" stroke-width=\"2.5\"/>\n<path d=\"M25 -49 L24 -39\" stroke=\"#302c24\" stroke-width=\"3.5\" stroke-linecap=\"round\"/>\n<path d=\"M-4 -46 Q14 -59 31 -39 L46 -15 Q57 -1 79 -2 Q73 15 50 17 Q26 14 11 -2 L-7 -19Z\" fill=\"#9eaa50\" stroke=\"#263027\" stroke-width=\"4\" stroke-linejoin=\"round\"/>\n<path d=\"M48 -22 Q68 -35 88 -20 Q100 -8 87 5 Q70 15 54 5 Q45 -5 48 -22Z\" fill=\"#b66f53\" stroke=\"#263027\" stroke-width=\"4\" stroke-linejoin=\"round\"/>\n<path d=\"M65 -13 Q72 -17 78 -12 M84 -10 L88 -6\" fill=\"none\" stroke=\"#633f31\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n<path d=\"M-15 8 Q7 18 35 13 Q49 10 60 13 Q49 31 23 38 Q-3 39 -18 23Z\" fill=\"#302d25\" stroke=\"#263027\" stroke-width=\"3.5\" stroke-linejoin=\"round\"/>\n<path d=\"M-12 20 Q8 36 43 28 Q34 50 8 53 Q-12 45 -12 20Z\" fill=\"#879644\" stroke=\"#263027\" stroke-width=\"3.5\" stroke-linejoin=\"round\"/>\n<path d=\"M-2 12 L5 31 L13 16Z\" fill=\"#eee0b6\" stroke=\"#263027\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path d=\"M30 12 L35 27 L43 12Z\" fill=\"#e7d7a8\" stroke=\"#263027\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path d=\"M-49 4 Q-39 12 -30 10 M-42 -1 L-31 13 L-25 17\" fill=\"none\" stroke=\"#4a5834\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n<path d=\"M-5 -16 Q7 -8 17 -13\" fill=\"none\" stroke=\"#c2bb70\" stroke-width=\"2.5\" stroke-linecap=\"round\"/></svg>",
    "parts/shin_l.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-55 -15 110 170\"><defs>\n<linearGradient id=\"skin\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#b6bd62\"/><stop offset=\".38\" stop-color=\"#879644\"/><stop offset=\".78\" stop-color=\"#596b36\"/><stop offset=\"1\" stop-color=\"#35452c\"/></linearGradient>\n<linearGradient id=\"light\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#d0cb78\"/><stop offset=\"1\" stop-color=\"#83934a\"/></linearGradient>\n<linearGradient id=\"shadow\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#66763b\"/><stop offset=\"1\" stop-color=\"#35452d\"/></linearGradient>\n<linearGradient id=\"leather\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#95613d\"/><stop offset=\".55\" stop-color=\"#65432f\"/><stop offset=\"1\" stop-color=\"#3e3428\"/></linearGradient>\n<linearGradient id=\"metal\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#b4a58a\"/><stop offset=\".45\" stop-color=\"#6e6a5c\"/><stop offset=\"1\" stop-color=\"#373b34\"/></linearGradient>\n</defs><path d=\"M-25 -5 Q-43 17 -36 61 L-30 103 Q-27 132 -5 138 Q21 134 27 108 L29 56 Q23 12 7 -5Z\" fill=\"#879644\" stroke=\"#263027\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M-22 10 Q-5 2 12 15 L17 90 Q4 112 -14 103Z\" fill=\"#aab55a\" stroke=\"none\" stroke-width=\"0\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M-30 14 Q-2 1 26 17 L27 37 Q-1 49 -31 34Z\" fill=\"#76503a\" stroke=\"#263027\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M-24 22 L22 34 M-21 30 L19 42\" fill=\"none\" stroke=\"#c69a66\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /></svg>",
    "parts/hand_l.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-60 -18 120 118\"><defs>\n<linearGradient id=\"skin\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#b6bd62\"/><stop offset=\".38\" stop-color=\"#879644\"/><stop offset=\".78\" stop-color=\"#596b36\"/><stop offset=\"1\" stop-color=\"#35452c\"/></linearGradient>\n<linearGradient id=\"light\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#d0cb78\"/><stop offset=\"1\" stop-color=\"#83934a\"/></linearGradient>\n<linearGradient id=\"shadow\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#66763b\"/><stop offset=\"1\" stop-color=\"#35452d\"/></linearGradient>\n<linearGradient id=\"leather\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#95613d\"/><stop offset=\".55\" stop-color=\"#65432f\"/><stop offset=\"1\" stop-color=\"#3e3428\"/></linearGradient>\n<linearGradient id=\"metal\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#b4a58a\"/><stop offset=\".45\" stop-color=\"#6e6a5c\"/><stop offset=\"1\" stop-color=\"#373b34\"/></linearGradient>\n</defs>\n<path d=\"M-22 -16 Q-34 -9 -32 9 L-28 40 Q-26 55 -14 63 Q-6 68 1 59 Q8 67 16 59 Q27 61 31 48 L35 18 Q36 1 23 -12 Q9 -22 -7 -18Z\" fill=\"url(#skin)\" stroke=\"#263027\" stroke-width=\"4.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<path d=\"M-22 -4 Q-10 -17 5 -11 Q19 -5 22 12 L17 34 Q3 43 -15 31Z\" fill=\"#a6b15a\"/>\n<path d=\"M-27 28 Q-19 20 -11 27 Q-5 20 3 28 Q10 21 18 30 Q25 28 31 36 L29 48 Q21 58 14 52 Q7 61 0 53 Q-8 61 -15 52 Q-25 51 -27 40Z\" fill=\"#879644\" stroke=\"#263027\" stroke-width=\"3.5\" stroke-linejoin=\"round\"/>\n<path d=\"M12 7 Q24 -1 34 7 Q44 15 41 27 Q38 38 27 36 Q17 32 10 22Z\" fill=\"#8d9b49\" stroke=\"#263027\" stroke-width=\"3.5\" stroke-linejoin=\"round\"/>\n<path d=\"M17 13 Q28 9 35 17\" fill=\"none\" stroke=\"#c3c16c\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n<path d=\"M-20 38 Q-17 47 -10 49 M-4 38 Q0 49 6 51 M12 38 Q16 47 22 47\" fill=\"none\" stroke=\"#4f6035\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n<path d=\"M-15 2 Q-6 -3 2 1 M-13 15 Q-4 19 4 15\" fill=\"none\" stroke=\"#6d7e3c\" stroke-width=\"2.5\" stroke-linecap=\"round\"/></svg>",
    "parts/toe_l.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-40 -20 90 65\"><defs>\n<linearGradient id=\"skin\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#b6bd62\"/><stop offset=\".38\" stop-color=\"#879644\"/><stop offset=\".78\" stop-color=\"#596b36\"/><stop offset=\"1\" stop-color=\"#35452c\"/></linearGradient>\n<linearGradient id=\"light\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#d0cb78\"/><stop offset=\"1\" stop-color=\"#83934a\"/></linearGradient>\n<linearGradient id=\"shadow\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#66763b\"/><stop offset=\"1\" stop-color=\"#35452d\"/></linearGradient>\n<linearGradient id=\"leather\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#95613d\"/><stop offset=\".55\" stop-color=\"#65432f\"/><stop offset=\"1\" stop-color=\"#3e3428\"/></linearGradient>\n<linearGradient id=\"metal\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#b4a58a\"/><stop offset=\".45\" stop-color=\"#6e6a5c\"/><stop offset=\"1\" stop-color=\"#373b34\"/></linearGradient>\n</defs><path d=\"M-15 -4 Q0 -13 15 -5 L34 8 Q41 19 29 28 L-12 25 Q-28 18 -15 -4Z\" fill=\"#9eaa53\" stroke=\"#263027\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M-4 3 L1 19 M10 2 L16 18 M23 8 L27 19\" fill=\"none\" stroke=\"#4a5734\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /></svg>",
    "parts/forearm_r.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-81 -20 162 180\"><defs>\n<linearGradient id=\"skin\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#b6bd62\"/><stop offset=\".38\" stop-color=\"#879644\"/><stop offset=\".78\" stop-color=\"#596b36\"/><stop offset=\"1\" stop-color=\"#35452c\"/></linearGradient>\n<linearGradient id=\"light\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#d0cb78\"/><stop offset=\"1\" stop-color=\"#83934a\"/></linearGradient>\n<linearGradient id=\"shadow\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#66763b\"/><stop offset=\"1\" stop-color=\"#35452d\"/></linearGradient>\n<linearGradient id=\"leather\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#95613d\"/><stop offset=\".55\" stop-color=\"#65432f\"/><stop offset=\"1\" stop-color=\"#3e3428\"/></linearGradient>\n<linearGradient id=\"metal\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#b4a58a\"/><stop offset=\".45\" stop-color=\"#6e6a5c\"/><stop offset=\"1\" stop-color=\"#373b34\"/></linearGradient>\n</defs><path d=\"M-36.300000000000004 -9 Q-52.800000000000004 4 -47.519999999999996 56.699999999999996 L-40.92 105.3 Q-33.0 143 0 145 Q36.300000000000004 141 38.279999999999994 97.2 L47.519999999999996 47.25 Q42.9 4 29.7 -9Z\" fill=\"#879644\" stroke=\"#263027\" stroke-width=\"5\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M-25.080000000000002 6 Q-33.0 43.2 -14.52 97.2 L-7.92 121.5 Q6.6000000000000005 101.25 11.879999999999999 40.5 L14.52 5Z\" fill=\"#b6bd62\" stroke=\"none\" stroke-width=\"0\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M18.48 16 Q3.3000000000000003 56.699999999999996 19.8 97.2\" fill=\"none\" stroke=\"#52643a\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M-52.800000000000004 8 Q0 -7 52.800000000000004 8 L47.519999999999996 27.0 Q0 40.5 -47.519999999999996 27.0Z\" fill=\"#76503a\" stroke=\"#263027\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M-42.9 13 L42.9 29.7 M-39.6 22 L39.6 40.5\" fill=\"none\" stroke=\"#c09a65\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /></svg>",
    "parts/thigh_r.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-65 -20 130 175\"><defs>\n<linearGradient id=\"skin\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#b6bd62\"/><stop offset=\".38\" stop-color=\"#879644\"/><stop offset=\".78\" stop-color=\"#596b36\"/><stop offset=\"1\" stop-color=\"#35452c\"/></linearGradient>\n<linearGradient id=\"light\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#d0cb78\"/><stop offset=\"1\" stop-color=\"#83934a\"/></linearGradient>\n<linearGradient id=\"shadow\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#66763b\"/><stop offset=\"1\" stop-color=\"#35452d\"/></linearGradient>\n<linearGradient id=\"leather\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#95613d\"/><stop offset=\".55\" stop-color=\"#65432f\"/><stop offset=\"1\" stop-color=\"#3e3428\"/></linearGradient>\n<linearGradient id=\"metal\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#b4a58a\"/><stop offset=\".45\" stop-color=\"#6e6a5c\"/><stop offset=\"1\" stop-color=\"#373b34\"/></linearGradient>\n</defs><path d=\"M-5 -8 Q-38 4 -47 43 L-43 102 Q-37 132 -4 137 Q34 131 43 99 L39 42 Q31 3 5 -8Z\" fill=\"#879644\" stroke=\"#263027\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M-30 25 Q-7 4 18 23 Q31 51 16 87 L-9 116 Q-28 94 -30 25Z\" fill=\"#9eaa50\" stroke=\"none\" stroke-width=\"0\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M-40 13 Q-15 -3 28 13 L37 36 Q7 53 -36 39Z\" fill=\"#76503a\" stroke=\"#263027\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M-31 24 L24 37 M-29 33 L17 47\" fill=\"none\" stroke=\"#c69a66\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /></svg>",
    "parts/foot_r.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-55 -20 140 100\"><defs>\n<linearGradient id=\"skin\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#b6bd62\"/><stop offset=\".38\" stop-color=\"#879644\"/><stop offset=\".78\" stop-color=\"#596b36\"/><stop offset=\"1\" stop-color=\"#35452c\"/></linearGradient>\n<linearGradient id=\"light\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#d0cb78\"/><stop offset=\"1\" stop-color=\"#83934a\"/></linearGradient>\n<linearGradient id=\"shadow\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#66763b\"/><stop offset=\"1\" stop-color=\"#35452d\"/></linearGradient>\n<linearGradient id=\"leather\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#95613d\"/><stop offset=\".55\" stop-color=\"#65432f\"/><stop offset=\"1\" stop-color=\"#3e3428\"/></linearGradient>\n<linearGradient id=\"metal\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#b4a58a\"/><stop offset=\".45\" stop-color=\"#6e6a5c\"/><stop offset=\"1\" stop-color=\"#373b34\"/></linearGradient>\n</defs><path d=\"M-12 -6 Q9 -17 22 -3 L34 18 Q56 26 69 42 Q75 59 57 66 L-19 61 Q-43 55 -38 30 Q-32 7 -12 -6Z\" fill=\"#879644\" stroke=\"#263027\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M18 18 Q42 22 61 41 L49 53 L18 47Z\" fill=\"#a7b15a\" stroke=\"none\" stroke-width=\"0\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M-21 47 Q12 58 53 52\" fill=\"none\" stroke=\"#4c5b35\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /></svg>",
    "parts/shoulder_r.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-65 -95 130 135\"><defs>\n<linearGradient id=\"skin\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#b6bd62\"/><stop offset=\".38\" stop-color=\"#879644\"/><stop offset=\".78\" stop-color=\"#596b36\"/><stop offset=\"1\" stop-color=\"#35452c\"/></linearGradient>\n<linearGradient id=\"light\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#d0cb78\"/><stop offset=\"1\" stop-color=\"#83934a\"/></linearGradient>\n<linearGradient id=\"shadow\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#66763b\"/><stop offset=\"1\" stop-color=\"#35452d\"/></linearGradient>\n<linearGradient id=\"leather\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#95613d\"/><stop offset=\".55\" stop-color=\"#65432f\"/><stop offset=\"1\" stop-color=\"#3e3428\"/></linearGradient>\n<linearGradient id=\"metal\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#b4a58a\"/><stop offset=\".45\" stop-color=\"#6e6a5c\"/><stop offset=\"1\" stop-color=\"#373b34\"/></linearGradient>\n</defs><path d=\"M-22 0 Q-42 -28 -19 -59 Q10 -80 41 -53 Q55 -27 35 2 Q4 23 -22 0Z\" fill=\"#879644\" stroke=\"#263027\" stroke-width=\"5\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M-25 -46 Q-7 -77 29 -66 L47 -45 L33 -18 Q0 -31 -25 -19Z\" fill=\"#76503a\" stroke=\"#263027\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M-21 -42 L31 -53 M-16 -31 L28 -42\" fill=\"none\" stroke=\"#c19a66\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /></svg>",
    "parts/thigh_l.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-70 -20 140 180\"><defs>\n<linearGradient id=\"skin\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#b6bd62\"/><stop offset=\".38\" stop-color=\"#879644\"/><stop offset=\".78\" stop-color=\"#596b36\"/><stop offset=\"1\" stop-color=\"#35452c\"/></linearGradient>\n<linearGradient id=\"light\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#d0cb78\"/><stop offset=\"1\" stop-color=\"#83934a\"/></linearGradient>\n<linearGradient id=\"shadow\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#66763b\"/><stop offset=\"1\" stop-color=\"#35452d\"/></linearGradient>\n<linearGradient id=\"leather\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#95613d\"/><stop offset=\".55\" stop-color=\"#65432f\"/><stop offset=\"1\" stop-color=\"#3e3428\"/></linearGradient>\n<linearGradient id=\"metal\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#b4a58a\"/><stop offset=\".45\" stop-color=\"#6e6a5c\"/><stop offset=\"1\" stop-color=\"#373b34\"/></linearGradient>\n</defs><path d=\"M-5 -8 Q-42 0 -50 42 L-45 105 Q-36 140 1 140 Q38 132 45 98 L40 39 Q30 2 5 -8Z\" fill=\"#879644\" stroke=\"#263027\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M-30 18 Q-4 4 20 26 Q30 56 14 91 L-12 118 Q-31 92 -30 18Z\" fill=\"#a6b35a\" stroke=\"none\" stroke-width=\"0\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M-44 14 Q-15 -4 29 15 L39 40 Q7 54 -39 40Z\" fill=\"#76503a\" stroke=\"#263027\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M-33 25 L25 40 M-28 36 L19 49\" fill=\"none\" stroke=\"#c69a66\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /></svg>",
    "parts/foot_l.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-55 -20 140 100\"><defs>\n<linearGradient id=\"skin\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#b6bd62\"/><stop offset=\".38\" stop-color=\"#879644\"/><stop offset=\".78\" stop-color=\"#596b36\"/><stop offset=\"1\" stop-color=\"#35452c\"/></linearGradient>\n<linearGradient id=\"light\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#d0cb78\"/><stop offset=\"1\" stop-color=\"#83934a\"/></linearGradient>\n<linearGradient id=\"shadow\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#66763b\"/><stop offset=\"1\" stop-color=\"#35452d\"/></linearGradient>\n<linearGradient id=\"leather\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#95613d\"/><stop offset=\".55\" stop-color=\"#65432f\"/><stop offset=\"1\" stop-color=\"#3e3428\"/></linearGradient>\n<linearGradient id=\"metal\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#b4a58a\"/><stop offset=\".45\" stop-color=\"#6e6a5c\"/><stop offset=\"1\" stop-color=\"#373b34\"/></linearGradient>\n</defs><path d=\"M-12 -6 Q9 -17 22 -3 L34 18 Q56 26 69 42 Q75 59 57 66 L-19 61 Q-43 55 -38 30 Q-32 7 -12 -6Z\" fill=\"#879644\" stroke=\"#263027\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M18 18 Q42 22 61 41 L49 53 L18 47Z\" fill=\"#a7b15a\" stroke=\"none\" stroke-width=\"0\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M-21 47 Q12 58 53 52\" fill=\"none\" stroke=\"#4c5b35\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /></svg>",
    "parts/shoulder_l.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-70 -100 140 140\"><defs>\n<linearGradient id=\"skin\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#b6bd62\"/><stop offset=\".38\" stop-color=\"#879644\"/><stop offset=\".78\" stop-color=\"#596b36\"/><stop offset=\"1\" stop-color=\"#35452c\"/></linearGradient>\n<linearGradient id=\"light\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#d0cb78\"/><stop offset=\"1\" stop-color=\"#83934a\"/></linearGradient>\n<linearGradient id=\"shadow\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#66763b\"/><stop offset=\"1\" stop-color=\"#35452d\"/></linearGradient>\n<linearGradient id=\"leather\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#95613d\"/><stop offset=\".55\" stop-color=\"#65432f\"/><stop offset=\"1\" stop-color=\"#3e3428\"/></linearGradient>\n<linearGradient id=\"metal\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#b4a58a\"/><stop offset=\".45\" stop-color=\"#6e6a5c\"/><stop offset=\"1\" stop-color=\"#373b34\"/></linearGradient>\n</defs><path d=\"M-20 0 Q-39 -28 -20 -59 Q6 -83 42 -57 Q59 -32 38 -2 Q9 23 -20 0Z\" fill=\"#879644\" stroke=\"#263027\" stroke-width=\"5\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M-33 -44 Q-14 -83 26 -70 L54 -47 L35 -18 Q0 -35 -33 -20Z\" fill=\"#7e7b70\" stroke=\"#263027\" stroke-width=\"5\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M-30 -47 L16 -70 L43 -50 L32 -38 L-15 -26Z\" fill=\"#8d8170\" stroke=\"#263027\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M-28 -40 L29 -53 M-21 -29 L35 -42\" fill=\"none\" stroke=\"#c2a77b\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /></svg>",
    "parts/upper_arm_l.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-73 -20 146 190\"><defs>\n<linearGradient id=\"skin\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#b6bd62\"/><stop offset=\".38\" stop-color=\"#879644\"/><stop offset=\".78\" stop-color=\"#596b36\"/><stop offset=\"1\" stop-color=\"#35452c\"/></linearGradient>\n<linearGradient id=\"light\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#d0cb78\"/><stop offset=\"1\" stop-color=\"#83934a\"/></linearGradient>\n<linearGradient id=\"shadow\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#66763b\"/><stop offset=\"1\" stop-color=\"#35452d\"/></linearGradient>\n<linearGradient id=\"leather\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#95613d\"/><stop offset=\".55\" stop-color=\"#65432f\"/><stop offset=\"1\" stop-color=\"#3e3428\"/></linearGradient>\n<linearGradient id=\"metal\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#b4a58a\"/><stop offset=\".45\" stop-color=\"#6e6a5c\"/><stop offset=\"1\" stop-color=\"#373b34\"/></linearGradient>\n</defs><path d=\"M-31.900000000000002 -9 Q-46.400000000000006 4 -41.76 60.9 L-35.96 113.10000000000001 Q-29.0 153 0 155 Q31.900000000000002 151 33.64 104.39999999999999 L41.76 50.75 Q37.7 4 26.1 -9Z\" fill=\"#879644\" stroke=\"#263027\" stroke-width=\"5\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M-22.04 6 Q-29.0 46.4 -12.76 104.39999999999999 L-6.96 130.5 Q5.800000000000001 108.75 10.44 43.5 L12.76 5Z\" fill=\"#b6bd62\" stroke=\"none\" stroke-width=\"0\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M16.240000000000002 16 Q2.9000000000000004 60.9 17.4 104.39999999999999\" fill=\"none\" stroke=\"#52643a\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M-46.400000000000006 8 Q0 -7 46.400000000000006 8 L41.76 29.0 Q0 43.5 -41.76 29.0Z\" fill=\"#76503a\" stroke=\"#263027\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M-37.7 13 L37.7 31.9 M-34.8 22 L34.8 43.5\" fill=\"none\" stroke=\"#c09a65\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /></svg>",
    "parts/shin_r.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-55 -15 110 170\"><defs>\n<linearGradient id=\"skin\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#b6bd62\"/><stop offset=\".38\" stop-color=\"#879644\"/><stop offset=\".78\" stop-color=\"#596b36\"/><stop offset=\"1\" stop-color=\"#35452c\"/></linearGradient>\n<linearGradient id=\"light\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#d0cb78\"/><stop offset=\"1\" stop-color=\"#83934a\"/></linearGradient>\n<linearGradient id=\"shadow\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#66763b\"/><stop offset=\"1\" stop-color=\"#35452d\"/></linearGradient>\n<linearGradient id=\"leather\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#95613d\"/><stop offset=\".55\" stop-color=\"#65432f\"/><stop offset=\"1\" stop-color=\"#3e3428\"/></linearGradient>\n<linearGradient id=\"metal\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#b4a58a\"/><stop offset=\".45\" stop-color=\"#6e6a5c\"/><stop offset=\"1\" stop-color=\"#373b34\"/></linearGradient>\n</defs><path d=\"M-25 -5 Q-43 17 -36 61 L-30 103 Q-27 132 -5 138 Q21 134 27 108 L29 56 Q23 12 7 -5Z\" fill=\"#879644\" stroke=\"#263027\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M-22 10 Q-5 2 12 15 L17 90 Q4 112 -14 103Z\" fill=\"#9ca64e\" stroke=\"none\" stroke-width=\"0\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M-30 14 Q-2 1 26 17 L27 37 Q-1 49 -31 34Z\" fill=\"#76503a\" stroke=\"#263027\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M-24 22 L22 34 M-21 30 L19 42\" fill=\"none\" stroke=\"#c69a66\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /></svg>",
    "parts/forearm_l.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-79 -20 158 180\"><defs>\n<linearGradient id=\"skin\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#b6bd62\"/><stop offset=\".38\" stop-color=\"#879644\"/><stop offset=\".78\" stop-color=\"#596b36\"/><stop offset=\"1\" stop-color=\"#35452c\"/></linearGradient>\n<linearGradient id=\"light\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#d0cb78\"/><stop offset=\"1\" stop-color=\"#83934a\"/></linearGradient>\n<linearGradient id=\"shadow\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#66763b\"/><stop offset=\"1\" stop-color=\"#35452d\"/></linearGradient>\n<linearGradient id=\"leather\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#95613d\"/><stop offset=\".55\" stop-color=\"#65432f\"/><stop offset=\"1\" stop-color=\"#3e3428\"/></linearGradient>\n<linearGradient id=\"metal\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#b4a58a\"/><stop offset=\".45\" stop-color=\"#6e6a5c\"/><stop offset=\"1\" stop-color=\"#373b34\"/></linearGradient>\n</defs><path d=\"M-35.2 -9 Q-51.2 4 -46.08 56.699999999999996 L-39.68 105.3 Q-32.0 143 0 145 Q35.2 141 37.12 97.2 L46.08 47.25 Q41.6 4 28.8 -9Z\" fill=\"#879644\" stroke=\"#263027\" stroke-width=\"5\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M-24.32 6 Q-32.0 43.2 -14.08 97.2 L-7.68 121.5 Q6.4 101.25 11.52 40.5 L14.08 5Z\" fill=\"#b6bd62\" stroke=\"none\" stroke-width=\"0\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M17.92 16 Q3.2 56.699999999999996 19.2 97.2\" fill=\"none\" stroke=\"#52643a\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M-54.4 5 L-51.2 29.7 Q0 45.900000000000006 51.2 27.0 L48.0 2 Q0 -12 -54.4 5Z\" fill=\"#7e7b70\" stroke=\"#263027\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M-41.6 10 L35.2 4 L41.6 20.25 L-35.2 29.7Z\" fill=\"#8e8572\" stroke=\"#263027\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /></svg>",
    "parts/chest.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-145 -170 290 240\"><defs>\n<linearGradient id=\"skin\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#b6bd62\"/><stop offset=\".38\" stop-color=\"#879644\"/><stop offset=\".78\" stop-color=\"#596b36\"/><stop offset=\"1\" stop-color=\"#35452c\"/></linearGradient>\n<linearGradient id=\"light\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#d0cb78\"/><stop offset=\"1\" stop-color=\"#83934a\"/></linearGradient>\n<linearGradient id=\"shadow\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#66763b\"/><stop offset=\"1\" stop-color=\"#35452d\"/></linearGradient>\n<linearGradient id=\"leather\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#95613d\"/><stop offset=\".55\" stop-color=\"#65432f\"/><stop offset=\"1\" stop-color=\"#3e3428\"/></linearGradient>\n<linearGradient id=\"metal\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#b4a58a\"/><stop offset=\".45\" stop-color=\"#6e6a5c\"/><stop offset=\"1\" stop-color=\"#373b34\"/></linearGradient>\n</defs><path d=\"M-112 6 Q-133 -28 -111 -84 Q-86 -132 -35 -137 Q15 -151 75 -123 Q126 -93 122 -38 L102 16 Q67 54 12 49 Q-56 52 -96 27Z\" fill=\"#879644\" stroke=\"#263027\" stroke-width=\"6\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M-102 -79 Q-72 -125 -27 -120 Q-5 -107 -8 -75 Q-37 -42 -79 -41Z\" fill=\"#b6bd62\" stroke=\"none\" stroke-width=\"0\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M13 -119 Q60 -139 97 -91 Q112 -57 81 -33 Q43 -24 19 -53Z\" fill=\"#9eaa50\" stroke=\"none\" stroke-width=\"0\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M-95 -28 Q-50 -57 -13 -30 Q-8 0 -50 18 Q-83 11 -95 -28Z\" fill=\"#75883e\" stroke=\"none\" stroke-width=\"0\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M13 -35 Q53 -60 96 -28 Q83 11 46 20 Q13 6 13 -35Z\" fill=\"#73833c\" stroke=\"none\" stroke-width=\"0\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M-78 -68 Q-54 -84 -30 -75 M25 -89 Q57 -99 80 -77 M-47 -8 Q-10 9 14 -4\" fill=\"none\" stroke=\"#d1c77a\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M-70 -119 Q-25 -153 23 -139 L52 -120 L20 -105 L-39 -99Z\" fill=\"#76503a\" stroke=\"#263027\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M-73 -104 L-42 -124 L77 20 L49 34Z\" fill=\"#76503a\" stroke=\"#263027\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M-43 -117 L-31 -124 L88 16 L76 23Z\" fill=\"#bd9360\" stroke=\"none\" stroke-width=\"0\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M8 -55 Q24 -70 41 -54 L44 -34 Q26 -20 10 -36Z\" fill=\"#7e7b70\" stroke=\"#263027\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M17 -51 L33 -57 L36 -39 L20 -32Z\" fill=\"#c0b398\" stroke=\"#263027\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /></svg>",
    "parts/pelvis.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-90 -60 180 230\"><defs>\n<linearGradient id=\"skin\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#b6bd62\"/><stop offset=\".38\" stop-color=\"#879644\"/><stop offset=\".78\" stop-color=\"#596b36\"/><stop offset=\"1\" stop-color=\"#35452c\"/></linearGradient>\n<linearGradient id=\"light\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#d0cb78\"/><stop offset=\"1\" stop-color=\"#83934a\"/></linearGradient>\n<linearGradient id=\"shadow\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#66763b\"/><stop offset=\"1\" stop-color=\"#35452d\"/></linearGradient>\n<linearGradient id=\"leather\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#95613d\"/><stop offset=\".55\" stop-color=\"#65432f\"/><stop offset=\"1\" stop-color=\"#3e3428\"/></linearGradient>\n<linearGradient id=\"metal\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#b4a58a\"/><stop offset=\".45\" stop-color=\"#6e6a5c\"/><stop offset=\"1\" stop-color=\"#373b34\"/></linearGradient>\n</defs><path d=\"M-70 -20 Q-42 -48 0 -42 Q45 -49 74 -16 L63 37 Q32 60 0 51 Q-39 61 -67 31Z\" fill=\"#76503a\" stroke=\"#263027\" stroke-width=\"5\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M-66 -15 Q-25 -33 10 -24 Q48 -32 68 -10 L55 15 Q4 30 -58 15Z\" fill=\"#6b4932\" stroke=\"#263027\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M-59 18 Q-20 31 2 20 L13 144 L-16 120 L-35 148 L-47 105 L-69 125Z\" fill=\"#744632\" stroke=\"#263027\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M-5 21 L-2 126 L17 102 L28 140 L39 111 L31 23Z\" fill=\"#87543a\" stroke=\"#263027\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M-65 -8 Q-5 11 67 -8 L66 10 Q-2 31 -64 10Z\" fill=\"#b18a55\" stroke=\"#263027\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M-10 -7 Q-2 -22 9 -8 L14 23 L0 42 L-15 21Z\" fill=\"#d4c08b\" stroke=\"#263027\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /></svg>",
    "weapons/giant_goblin_stone_maul.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-105 -260 210 680\">\n<defs>\n <linearGradient id=\"haft\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop stop-color=\"#34291f\"/><stop offset=\".28\" stop-color=\"#795332\"/><stop offset=\".55\" stop-color=\"#b18a53\"/><stop offset=\".82\" stop-color=\"#60432c\"/><stop offset=\"1\" stop-color=\"#2d2923\"/></linearGradient>\n <linearGradient id=\"stone\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#aaa99a\"/><stop offset=\".35\" stop-color=\"#74776d\"/><stop offset=\".72\" stop-color=\"#484e49\"/><stop offset=\"1\" stop-color=\"#292f2d\"/></linearGradient>\n <linearGradient id=\"edge\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#d0c8aa\"/><stop offset=\".45\" stop-color=\"#85877c\"/><stop offset=\"1\" stop-color=\"#424943\"/></linearGradient>\n</defs>\n<path d=\"M-13 405 L-17 -130 Q-17 -145 0 -148 Q17 -145 17 -130 L13 405 Q10 418 0 420 Q-10 418 -13 405Z\" fill=\"#1f2723\" stroke=\"#202821\" stroke-width=\"8\"/>\n<path d=\"M-7 401 L-10 -128 Q-9 -137 0 -139 Q9 -137 10 -128 L7 401 Q5 408 0 410 Q-5 408 -7 401Z\" fill=\"url(#haft)\"/>\n<g fill=\"none\" stroke-linecap=\"round\"><path d=\"M-12 111L12 96 M-12 128L12 113 M-11 145L11 130\" stroke=\"#33291f\" stroke-width=\"12\"/><path d=\"M-10 110L10 98 M-10 127L10 115 M-9 144L9 132\" stroke=\"#a77a49\" stroke-width=\"4\"/></g>\n<path d=\"M-28 -127L-34 -153L-25 -169L25 -169L34 -153L28 -127Z\" fill=\"#454b45\" stroke=\"#202821\" stroke-width=\"7\"/>\n<path d=\"M-29 -151L29 -151L25 -137L-25 -137Z\" fill=\"url(#edge)\"/>\n<path d=\"M-35 -157 Q-72 -177 -88 -211 L-82 -244 Q-67 -260 -38 -249 L-9 -229 L8 -245 Q29 -260 65 -248 L91 -227 L98 -194 Q91 -164 61 -151 L24 -145 L-8 -154Z\" fill=\"url(#stone)\" stroke=\"#202821\" stroke-width=\"9\" stroke-linejoin=\"round\"/>\n<path d=\"M-77 -218L-49 -239L-22 -222L-27 -183L-60 -178Z\" fill=\"#a6a394\" opacity=\".65\"/>\n<path d=\"M21 -226L57 -241L81 -218L75 -186L42 -169L15 -187Z\" fill=\"#343d39\" opacity=\".8\"/>\n<path d=\"M-62 -204L-39 -211L-21 -193 M22 -211L49 -222L71 -202 M-14 -174L8 -189L30 -169\" fill=\"none\" stroke=\"#c2bda5\" stroke-width=\"5\" stroke-linecap=\"round\" opacity=\".7\"/>\n<path d=\"M-89 -207L-98 -222L-82 -218 M87 -226L101 -235L95 -211\" fill=\"#d0c8aa\" stroke=\"#202821\" stroke-width=\"5\" stroke-linejoin=\"round\"/>\n<g fill=\"#c7bda0\" stroke=\"#252c27\" stroke-width=\"4\"><circle cx=\"-42\" cy=\"-169\" r=\"7\"/><circle cx=\"48\" cy=\"-166\" r=\"7\"/></g>\n<g fill=\"none\" stroke-linecap=\"round\"><path d=\"M-13 312L13 297 M-13 333L13 318 M-13 354L13 339 M-12 375L12 360\" stroke=\"#33291f\" stroke-width=\"13\"/><path d=\"M-10 311L10 300 M-10 332L10 321 M-10 353L10 342 M-9 374L9 363\" stroke=\"#bd9560\" stroke-width=\"4\"/></g>\n</svg>"
  },
  "weaponMotions": [
    {
      "assetType": "motion_clip",
      "schemaVersion": "1.0.0",
      "id": "cragbreaker_slam_grip_v2",
      "name": "裂山 · 滑握重砸",
      "target": {
        "type": "character",
        "id": "giant_goblin_cragbreaker"
      },
      "rig": {
        "id": "humanoid_biped_3q_right",
        "version": 2
      },
      "durationMs": 1040,
      "loop": false,
      "layer": "primary",
      "blendMode": "override",
      "weaponId": "giant_goblin_stone_maul",
      "weaponType": "hammer",
      "motionRole": "attack",
      "weaponGripDirection": "outward",
      "renderOrder": {
        "rightArm": {
          "upperArm": "rear",
          "forearmWeapon": "rear"
        }
      },
      "tracks": [
        {
          "boneId": "upper_arm_r",
          "channel": "rotationDeg",
          "interpolation": "linear",
          "keyframes": [
            {
              "timeMs": 0,
              "value": -64.18950571182687
            },
            {
              "timeMs": 10,
              "value": -63.272875778908976
            },
            {
              "timeMs": 20,
              "value": -61.109790523013125
            },
            {
              "timeMs": 30,
              "value": -55.682939926515914
            },
            {
              "timeMs": 40,
              "value": -42.027312546294105
            },
            {
              "timeMs": 50,
              "value": -23.695550108218523
            },
            {
              "timeMs": 60,
              "value": -8.61587554028863
            },
            {
              "timeMs": 70,
              "value": 2.42051713358012
            },
            {
              "timeMs": 80,
              "value": 10.336955290613085
            },
            {
              "timeMs": 90,
              "value": 15.70351184931233
            },
            {
              "timeMs": 100,
              "value": 18.51498438346827
            },
            {
              "timeMs": 110,
              "value": 18.095642916459166
            },
            {
              "timeMs": 120,
              "value": 14.864800008883554
            },
            {
              "timeMs": 130,
              "value": 9.550224280139417
            },
            {
              "timeMs": 140,
              "value": 2.742950468807284
            },
            {
              "timeMs": 150,
              "value": -5.43126333085986
            },
            {
              "timeMs": 160,
              "value": -15.047904578214544
            },
            {
              "timeMs": 170,
              "value": -25.79668711863439
            },
            {
              "timeMs": 180,
              "value": -37.35462347145682
            },
            {
              "timeMs": 190,
              "value": -49.229414932590124
            },
            {
              "timeMs": 200,
              "value": -60.84418514041902
            },
            {
              "timeMs": 210,
              "value": -71.79115
            },
            {
              "timeMs": 220,
              "value": -81.71994
            },
            {
              "timeMs": 230,
              "value": -89.9055
            },
            {
              "timeMs": 240,
              "value": -95.97086
            },
            {
              "timeMs": 250,
              "value": -100.05414
            },
            {
              "timeMs": 260,
              "value": -102.6506
            },
            {
              "timeMs": 270,
              "value": -104.31487
            },
            {
              "timeMs": 280,
              "value": -105.485
            },
            {
              "timeMs": 290,
              "value": -106.50429
            },
            {
              "timeMs": 300,
              "value": -107.3711
            },
            {
              "timeMs": 310,
              "value": -108.09911
            },
            {
              "timeMs": 320,
              "value": -108.70589
            },
            {
              "timeMs": 330,
              "value": -109.19127
            },
            {
              "timeMs": 340,
              "value": -109.54799
            },
            {
              "timeMs": 350,
              "value": -109.7764
            },
            {
              "timeMs": 360,
              "value": -109.89504
            },
            {
              "timeMs": 370,
              "value": -109.99781990396957
            },
            {
              "timeMs": 380,
              "value": -109.98727
            },
            {
              "timeMs": 390,
              "value": -109.9941
            },
            {
              "timeMs": 400,
              "value": -109.9953
            },
            {
              "timeMs": 410,
              "value": -109.99494
            },
            {
              "timeMs": 420,
              "value": -109.99232
            },
            {
              "timeMs": 430,
              "value": -109.98203
            },
            {
              "timeMs": 440,
              "value": -109.99781990396957
            },
            {
              "timeMs": 450,
              "value": -109.90687
            },
            {
              "timeMs": 460,
              "value": -109.88141
            },
            {
              "timeMs": 470,
              "value": -109.83209
            },
            {
              "timeMs": 480,
              "value": -109.7585
            },
            {
              "timeMs": 490,
              "value": -109.66314
            },
            {
              "timeMs": 500,
              "value": -109.57079
            },
            {
              "timeMs": 510,
              "value": -109.47455
            },
            {
              "timeMs": 520,
              "value": -109.39638
            },
            {
              "timeMs": 530,
              "value": -109.39572
            },
            {
              "timeMs": 540,
              "value": -109.16617
            },
            {
              "timeMs": 550,
              "value": -108.78006
            },
            {
              "timeMs": 560,
              "value": -107.83888
            },
            {
              "timeMs": 570,
              "value": -105.08242291699403
            },
            {
              "timeMs": 580,
              "value": -98.91247980580059
            },
            {
              "timeMs": 590,
              "value": -87.91934293804587
            },
            {
              "timeMs": 600,
              "value": -72.36681510586921
            },
            {
              "timeMs": 610,
              "value": -53.97486416953669
            },
            {
              "timeMs": 620,
              "value": -35.37841299223245
            },
            {
              "timeMs": 630,
              "value": -18.857183029103002
            },
            {
              "timeMs": 640,
              "value": -6.3780345253183315
            },
            {
              "timeMs": 650,
              "value": 1.0680442709006515
            },
            {
              "timeMs": 660,
              "value": 4.366170043733743
            },
            {
              "timeMs": 670,
              "value": 5.717032940142741
            },
            {
              "timeMs": 680,
              "value": 6.72117011128301
            },
            {
              "timeMs": 690,
              "value": 7.618887962812381
            },
            {
              "timeMs": 700,
              "value": 8.437775642764851
            },
            {
              "timeMs": 710,
              "value": 9.199591936342893
            },
            {
              "timeMs": 720,
              "value": 9.99671046226157
            },
            {
              "timeMs": 730,
              "value": 10.83232873810977
            },
            {
              "timeMs": 740,
              "value": 11.66128319869544
            },
            {
              "timeMs": 750,
              "value": 12.213664846603965
            },
            {
              "timeMs": 760,
              "value": 12.684441315368217
            },
            {
              "timeMs": 770,
              "value": 12.613282914937026
            },
            {
              "timeMs": 780,
              "value": 12.44794642902818
            },
            {
              "timeMs": 790,
              "value": 12.15300525036888
            },
            {
              "timeMs": 800,
              "value": 11.965401594905563
            },
            {
              "timeMs": 810,
              "value": 12.11449242906546
            },
            {
              "timeMs": 820,
              "value": 12.783761820764482
            },
            {
              "timeMs": 830,
              "value": 13.792220390322617
            },
            {
              "timeMs": 840,
              "value": 15.086450340790096
            },
            {
              "timeMs": 850,
              "value": 16.770963687422604
            },
            {
              "timeMs": 860,
              "value": 18.734536560803274
            },
            {
              "timeMs": 870,
              "value": 20.655591753026677
            },
            {
              "timeMs": 880,
              "value": 22.076369359744326
            },
            {
              "timeMs": 890,
              "value": 22.521303941317576
            },
            {
              "timeMs": 900,
              "value": 21.5852629007297
            },
            {
              "timeMs": 910,
              "value": 19.19149728268595
            },
            {
              "timeMs": 920,
              "value": 15.556749908660146
            },
            {
              "timeMs": 930,
              "value": 10.709679081303094
            },
            {
              "timeMs": 940,
              "value": 4.620203152616026
            },
            {
              "timeMs": 950,
              "value": -2.911161729040211
            },
            {
              "timeMs": 960,
              "value": -12.196029634209935
            },
            {
              "timeMs": 970,
              "value": -23.47570004875733
            },
            {
              "timeMs": 980,
              "value": -36.37596912428243
            },
            {
              "timeMs": 990,
              "value": -49.13613396702829
            },
            {
              "timeMs": 1000,
              "value": -56.8441166971062
            },
            {
              "timeMs": 1010,
              "value": -60.67531861503582
            },
            {
              "timeMs": 1020,
              "value": -62.627886612571594
            },
            {
              "timeMs": 1030,
              "value": -63.632046195299075
            },
            {
              "timeMs": 1040,
              "value": -64.18950571182687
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
              "value": -13.657960811055295
            },
            {
              "timeMs": 10,
              "value": -14.242175392965077
            },
            {
              "timeMs": 20,
              "value": -15.911252442531547
            },
            {
              "timeMs": 30,
              "value": -19.39858588501865
            },
            {
              "timeMs": 40,
              "value": -27.598175583758216
            },
            {
              "timeMs": 50,
              "value": -39.01216800282411
            },
            {
              "timeMs": 60,
              "value": -47.458563328829065
            },
            {
              "timeMs": 70,
              "value": -53.222675138270795
            },
            {
              "timeMs": 80,
              "value": -58.35187143330006
            },
            {
              "timeMs": 90,
              "value": -64.09497505174485
            },
            {
              "timeMs": 100,
              "value": -71.2785543837198
            },
            {
              "timeMs": 110,
              "value": -79.48513443323998
            },
            {
              "timeMs": 120,
              "value": -88.8350226351825
            },
            {
              "timeMs": 130,
              "value": -99.2136396847472
            },
            {
              "timeMs": 140,
              "value": -110.20910056157089
            },
            {
              "timeMs": 150,
              "value": -121.04369081280947
            },
            {
              "timeMs": 160,
              "value": -130.47181229375602
            },
            {
              "timeMs": 170,
              "value": -137.5346406740967
            },
            {
              "timeMs": 180,
              "value": -142.1421310551198
            },
            {
              "timeMs": 190,
              "value": -144.39253215153587
            },
            {
              "timeMs": 200,
              "value": -144.99999999999997
            },
            {
              "timeMs": 210,
              "value": -144.52162
            },
            {
              "timeMs": 220,
              "value": -142.97213
            },
            {
              "timeMs": 230,
              "value": -140.52121
            },
            {
              "timeMs": 240,
              "value": -137.43272
            },
            {
              "timeMs": 250,
              "value": -134.06729
            },
            {
              "timeMs": 260,
              "value": -130.59355
            },
            {
              "timeMs": 270,
              "value": -126.8401
            },
            {
              "timeMs": 280,
              "value": -122.39626
            },
            {
              "timeMs": 290,
              "value": -116.80114
            },
            {
              "timeMs": 300,
              "value": -110.21519
            },
            {
              "timeMs": 310,
              "value": -103.00772
            },
            {
              "timeMs": 320,
              "value": -95.63246
            },
            {
              "timeMs": 330,
              "value": -88.59213
            },
            {
              "timeMs": 340,
              "value": -82.39
            },
            {
              "timeMs": 350,
              "value": -77.44262
            },
            {
              "timeMs": 360,
              "value": -73.97777
            },
            {
              "timeMs": 370,
              "value": -70.39601215786678
            },
            {
              "timeMs": 380,
              "value": -70.93891
            },
            {
              "timeMs": 390,
              "value": -70.54853
            },
            {
              "timeMs": 400,
              "value": -70.43004
            },
            {
              "timeMs": 410,
              "value": -70.41937
            },
            {
              "timeMs": 420,
              "value": -70.48775
            },
            {
              "timeMs": 430,
              "value": -70.71308
            },
            {
              "timeMs": 440,
              "value": -70.39601215786678
            },
            {
              "timeMs": 450,
              "value": -72.39848
            },
            {
              "timeMs": 460,
              "value": -74.27013
            },
            {
              "timeMs": 470,
              "value": -76.94413
            },
            {
              "timeMs": 480,
              "value": -80.3586
            },
            {
              "timeMs": 490,
              "value": -84.4237
            },
            {
              "timeMs": 500,
              "value": -89.04366
            },
            {
              "timeMs": 510,
              "value": -94.21569
            },
            {
              "timeMs": 520,
              "value": -99.949
            },
            {
              "timeMs": 530,
              "value": -106.1678
            },
            {
              "timeMs": 540,
              "value": -112.34309
            },
            {
              "timeMs": 550,
              "value": -117.28522
            },
            {
              "timeMs": 560,
              "value": -120.5507
            },
            {
              "timeMs": 570,
              "value": -122.75584954960924
            },
            {
              "timeMs": 580,
              "value": -124.61124457275099
            },
            {
              "timeMs": 590,
              "value": -127.97494159313223
            },
            {
              "timeMs": 600,
              "value": -132.85971364316828
            },
            {
              "timeMs": 610,
              "value": -137.63274514442548
            },
            {
              "timeMs": 620,
              "value": -139.65801099133105
            },
            {
              "timeMs": 630,
              "value": -137.24399980402328
            },
            {
              "timeMs": 640,
              "value": -130.87388074274105
            },
            {
              "timeMs": 650,
              "value": -123.08278266381463
            },
            {
              "timeMs": 660,
              "value": -116.74661127226975
            },
            {
              "timeMs": 670,
              "value": -112.69432092130063
            },
            {
              "timeMs": 680,
              "value": -110.14400135301231
            },
            {
              "timeMs": 690,
              "value": -108.62084732224727
            },
            {
              "timeMs": 700,
              "value": -107.71687581793539
            },
            {
              "timeMs": 710,
              "value": -107.23436020812639
            },
            {
              "timeMs": 720,
              "value": -107.14178352993419
            },
            {
              "timeMs": 730,
              "value": -107.49575680437556
            },
            {
              "timeMs": 740,
              "value": -108.22867065345393
            },
            {
              "timeMs": 750,
              "value": -109.07267277936563
            },
            {
              "timeMs": 760,
              "value": -109.91792776364476
            },
            {
              "timeMs": 770,
              "value": -110.24745662169593
            },
            {
              "timeMs": 780,
              "value": -109.93374805108694
            },
            {
              "timeMs": 790,
              "value": -109.02457670210431
            },
            {
              "timeMs": 800,
              "value": -107.52606405761536
            },
            {
              "timeMs": 810,
              "value": -105.4662301903907
            },
            {
              "timeMs": 820,
              "value": -102.87653255376209
            },
            {
              "timeMs": 830,
              "value": -99.96457862474401
            },
            {
              "timeMs": 840,
              "value": -96.98316789609218
            },
            {
              "timeMs": 850,
              "value": -93.98397134783566
            },
            {
              "timeMs": 860,
              "value": -90.94651941459425
            },
            {
              "timeMs": 870,
              "value": -87.80441042645421
            },
            {
              "timeMs": 880,
              "value": -84.48487081805595
            },
            {
              "timeMs": 890,
              "value": -80.93184073958422
            },
            {
              "timeMs": 900,
              "value": -77.07346401768064
            },
            {
              "timeMs": 910,
              "value": -73.0178040432295
            },
            {
              "timeMs": 920,
              "value": -68.97687027624828
            },
            {
              "timeMs": 930,
              "value": -65.04014458453551
            },
            {
              "timeMs": 940,
              "value": -60.945391302123525
            },
            {
              "timeMs": 950,
              "value": -56.31867235291913
            },
            {
              "timeMs": 960,
              "value": -50.57584856244213
            },
            {
              "timeMs": 970,
              "value": -42.93585285810829
            },
            {
              "timeMs": 980,
              "value": -33.5640936111864
            },
            {
              "timeMs": 990,
              "value": -24.747175549060398
            },
            {
              "timeMs": 1000,
              "value": -19.301047855169955
            },
            {
              "timeMs": 1010,
              "value": -16.45060292803802
            },
            {
              "timeMs": 1020,
              "value": -14.843753249884488
            },
            {
              "timeMs": 1030,
              "value": -13.967695187802141
            },
            {
              "timeMs": 1040,
              "value": -13.657960811055295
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
              "value": 3.7177027033431553
            },
            {
              "timeMs": 10,
              "value": 3.3520624714877885
            },
            {
              "timeMs": 20,
              "value": 3.0365394640215593
            },
            {
              "timeMs": 30,
              "value": 1.7425555510739834
            },
            {
              "timeMs": 40,
              "value": -3.121213825996025
            },
            {
              "timeMs": 50,
              "value": -11.235551119101688
            },
            {
              "timeMs": 60,
              "value": -20.254048717933426
            },
            {
              "timeMs": 70,
              "value": -28.219017150594755
            },
            {
              "timeMs": 80,
              "value": -33.71431084070149
            },
            {
              "timeMs": 90,
              "value": -36.13475318570527
            },
            {
              "timeMs": 100,
              "value": -35.19404015180823
            },
            {
              "timeMs": 110,
              "value": -30.982036125993805
            },
            {
              "timeMs": 120,
              "value": -23.907386150975338
            },
            {
              "timeMs": 130,
              "value": -14.808314764238839
            },
            {
              "timeMs": 140,
              "value": -4.566041053398187
            },
            {
              "timeMs": 150,
              "value": 6.165627502531136
            },
            {
              "timeMs": 160,
              "value": 16.5950440844004
            },
            {
              "timeMs": 170,
              "value": 25.90259691809322
            },
            {
              "timeMs": 180,
              "value": 34.0135307778998
            },
            {
              "timeMs": 190,
              "value": 40.73350010547541
            },
            {
              "timeMs": 200,
              "value": 46.02980483931056
            },
            {
              "timeMs": 210,
              "value": 49.96939
            },
            {
              "timeMs": 220,
              "value": 52.51135
            },
            {
              "timeMs": 230,
              "value": 53.93208
            },
            {
              "timeMs": 240,
              "value": 54.51765
            },
            {
              "timeMs": 250,
              "value": 54.53338
            },
            {
              "timeMs": 260,
              "value": 53.99716
            },
            {
              "timeMs": 270,
              "value": 52.58297
            },
            {
              "timeMs": 280,
              "value": 49.80444
            },
            {
              "timeMs": 290,
              "value": 45.34429
            },
            {
              "timeMs": 300,
              "value": 39.51158
            },
            {
              "timeMs": 310,
              "value": 32.89423
            },
            {
              "timeMs": 320,
              "value": 26.11183
            },
            {
              "timeMs": 330,
              "value": 19.72303
            },
            {
              "timeMs": 340,
              "value": 14.19903
            },
            {
              "timeMs": 350,
              "value": 9.87091
            },
            {
              "timeMs": 360,
              "value": 6.86593
            },
            {
              "timeMs": 370,
              "value": 3.656388016501049
            },
            {
              "timeMs": 380,
              "value": 4.16651
            },
            {
              "timeMs": 390,
              "value": 3.80409
            },
            {
              "timeMs": 400,
              "value": 3.692
            },
            {
              "timeMs": 410,
              "value": 3.68183
            },
            {
              "timeMs": 420,
              "value": 3.74645
            },
            {
              "timeMs": 430,
              "value": 3.95355
            },
            {
              "timeMs": 440,
              "value": 3.656388016501049
            },
            {
              "timeMs": 450,
              "value": 5.38349
            },
            {
              "timeMs": 460,
              "value": 6.89713
            },
            {
              "timeMs": 470,
              "value": 9.1058
            },
            {
              "timeMs": 480,
              "value": 12.04289
            },
            {
              "timeMs": 490,
              "value": 15.69043
            },
            {
              "timeMs": 500,
              "value": 20.05943
            },
            {
              "timeMs": 510,
              "value": 25.18691
            },
            {
              "timeMs": 520,
              "value": 31.17423
            },
            {
              "timeMs": 530,
              "value": 38.08662
            },
            {
              "timeMs": 540,
              "value": 44.66346
            },
            {
              "timeMs": 550,
              "value": 49.65349
            },
            {
              "timeMs": 560,
              "value": 52.5582
            },
            {
              "timeMs": 570,
              "value": 53.872704717476324
            },
            {
              "timeMs": 580,
              "value": 53.5155343048748
            },
            {
              "timeMs": 590,
              "value": 52.79368471324367
            },
            {
              "timeMs": 600,
              "value": 51.32967536401515
            },
            {
              "timeMs": 610,
              "value": 48.632535709554155
            },
            {
              "timeMs": 620,
              "value": 44.44566247665175
            },
            {
              "timeMs": 630,
              "value": 39.48592433316446
            },
            {
              "timeMs": 640,
              "value": 34.90181909600051
            },
            {
              "timeMs": 650,
              "value": 31.059989066394962
            },
            {
              "timeMs": 660,
              "value": 27.02859302698521
            },
            {
              "timeMs": 670,
              "value": 22.836514966538378
            },
            {
              "timeMs": 680,
              "value": 19.470211122919885
            },
            {
              "timeMs": 690,
              "value": 16.78956283801264
            },
            {
              "timeMs": 700,
              "value": 14.663103289614975
            },
            {
              "timeMs": 710,
              "value": 12.977926455414718
            },
            {
              "timeMs": 720,
              "value": 11.935951755365844
            },
            {
              "timeMs": 730,
              "value": 11.425645255846222
            },
            {
              "timeMs": 740,
              "value": 11.101585435349989
            },
            {
              "timeMs": 750,
              "value": 9.6132348525678
            },
            {
              "timeMs": 760,
              "value": 7.645182874395323
            },
            {
              "timeMs": 770,
              "value": 5.635746057217854
            },
            {
              "timeMs": 780,
              "value": 3.5281330863987193
            },
            {
              "timeMs": 790,
              "value": 1.2623495998647585
            },
            {
              "timeMs": 800,
              "value": -1.2573717965167408
            },
            {
              "timeMs": 810,
              "value": -4.129208035541048
            },
            {
              "timeMs": 820,
              "value": -7.441440781028496
            },
            {
              "timeMs": 830,
              "value": -10.953954895623484
            },
            {
              "timeMs": 840,
              "value": -14.552777300070463
            },
            {
              "timeMs": 850,
              "value": -18.32472621828198
            },
            {
              "timeMs": 860,
              "value": -22.2052491944351
            },
            {
              "timeMs": 870,
              "value": -25.966184038299396
            },
            {
              "timeMs": 880,
              "value": -29.254270575773887
            },
            {
              "timeMs": 890,
              "value": -31.683739487699064
            },
            {
              "timeMs": 900,
              "value": -32.953092442121
            },
            {
              "timeMs": 910,
              "value": -32.88230772360866
            },
            {
              "timeMs": 920,
              "value": -31.454528902724487
            },
            {
              "timeMs": 930,
              "value": -28.620084100858083
            },
            {
              "timeMs": 940,
              "value": -24.60273754376222
            },
            {
              "timeMs": 950,
              "value": -19.601063547156336
            },
            {
              "timeMs": 960,
              "value": -13.972022663157581
            },
            {
              "timeMs": 970,
              "value": -8.459415823359983
            },
            {
              "timeMs": 980,
              "value": -3.6107037292550603
            },
            {
              "timeMs": 990,
              "value": 0.674029669389671
            },
            {
              "timeMs": 1000,
              "value": 2.5253836951650324
            },
            {
              "timeMs": 1010,
              "value": 3.1436960035165042
            },
            {
              "timeMs": 1020,
              "value": 3.3284922808221866
            },
            {
              "timeMs": 1030,
              "value": 3.437967961425766
            },
            {
              "timeMs": 1040,
              "value": 3.7177027033431553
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
              "value": 11.800282514114539
            },
            {
              "timeMs": 10,
              "value": 10.427449270121876
            },
            {
              "timeMs": 20,
              "value": 9.33403935780007
            },
            {
              "timeMs": 30,
              "value": 9.83920232180117
            },
            {
              "timeMs": 40,
              "value": 12.459017572491963
            },
            {
              "timeMs": 50,
              "value": 12.957361067855034
            },
            {
              "timeMs": 60,
              "value": 10.282151321223736
            },
            {
              "timeMs": 70,
              "value": 5.379705588528837
            },
            {
              "timeMs": 80,
              "value": -0.7908633026726725
            },
            {
              "timeMs": 90,
              "value": -7.660810856747561
            },
            {
              "timeMs": 100,
              "value": -14.913372852684034
            },
            {
              "timeMs": 110,
              "value": -23.150942911608396
            },
            {
              "timeMs": 120,
              "value": -32.06375085566532
            },
            {
              "timeMs": 130,
              "value": -41.090507329255544
            },
            {
              "timeMs": 140,
              "value": -49.60515439800979
            },
            {
              "timeMs": 150,
              "value": -57.02297613347629
            },
            {
              "timeMs": 160,
              "value": -63.21236220627623
            },
            {
              "timeMs": 170,
              "value": -68.69906830683476
            },
            {
              "timeMs": 180,
              "value": -73.58653139403079
            },
            {
              "timeMs": 190,
              "value": -77.78124056984572
            },
            {
              "timeMs": 200,
              "value": -81.17585482866669
            },
            {
              "timeMs": 210,
              "value": -83.97577
            },
            {
              "timeMs": 220,
              "value": -86.95136
            },
            {
              "timeMs": 230,
              "value": -90.13742
            },
            {
              "timeMs": 240,
              "value": -93.57124
            },
            {
              "timeMs": 250,
              "value": -97.08459
            },
            {
              "timeMs": 260,
              "value": -100.3816
            },
            {
              "timeMs": 270,
              "value": -103.2104
            },
            {
              "timeMs": 280,
              "value": -105.45808
            },
            {
              "timeMs": 290,
              "value": -107.18058
            },
            {
              "timeMs": 300,
              "value": -108.40957
            },
            {
              "timeMs": 310,
              "value": -109.21063
            },
            {
              "timeMs": 320,
              "value": -109.66357
            },
            {
              "timeMs": 330,
              "value": -109.85568
            },
            {
              "timeMs": 340,
              "value": -109.88997
            },
            {
              "timeMs": 350,
              "value": -109.87413
            },
            {
              "timeMs": 360,
              "value": -109.88264
            },
            {
              "timeMs": 370,
              "value": -110
            },
            {
              "timeMs": 380,
              "value": -109.95426
            },
            {
              "timeMs": 390,
              "value": -109.98477
            },
            {
              "timeMs": 400,
              "value": -109.99691
            },
            {
              "timeMs": 410,
              "value": -109.99712
            },
            {
              "timeMs": 420,
              "value": -109.98628
            },
            {
              "timeMs": 430,
              "value": -109.9613
            },
            {
              "timeMs": 440,
              "value": -110
            },
            {
              "timeMs": 450,
              "value": -109.91879
            },
            {
              "timeMs": 460,
              "value": -109.91011
            },
            {
              "timeMs": 470,
              "value": -109.94284
            },
            {
              "timeMs": 480,
              "value": -109.99115
            },
            {
              "timeMs": 490,
              "value": -110
            },
            {
              "timeMs": 500,
              "value": -110
            },
            {
              "timeMs": 510,
              "value": -110
            },
            {
              "timeMs": 520,
              "value": -110
            },
            {
              "timeMs": 530,
              "value": -110
            },
            {
              "timeMs": 540,
              "value": -109.59187
            },
            {
              "timeMs": 550,
              "value": -108.44932
            },
            {
              "timeMs": 560,
              "value": -106.24919
            },
            {
              "timeMs": 570,
              "value": -102.54203017342806
            },
            {
              "timeMs": 580,
              "value": -96.96072370531077
            },
            {
              "timeMs": 590,
              "value": -89.81919917451685
            },
            {
              "timeMs": 600,
              "value": -82.22819157457867
            },
            {
              "timeMs": 610,
              "value": -75.53301541102337
            },
            {
              "timeMs": 620,
              "value": -70.72788847101651
            },
            {
              "timeMs": 630,
              "value": -67.30864027366873
            },
            {
              "timeMs": 640,
              "value": -64.84371012688888
            },
            {
              "timeMs": 650,
              "value": -63.59174168529358
            },
            {
              "timeMs": 660,
              "value": -63.913166556268415
            },
            {
              "timeMs": 670,
              "value": -65.25057014901478
            },
            {
              "timeMs": 680,
              "value": -66.75142202413754
            },
            {
              "timeMs": 690,
              "value": -68.2167276647863
            },
            {
              "timeMs": 700,
              "value": -69.55879486151743
            },
            {
              "timeMs": 710,
              "value": -70.7522213404566
            },
            {
              "timeMs": 720,
              "value": -71.76150634629701
            },
            {
              "timeMs": 730,
              "value": -72.6104267358034
            },
            {
              "timeMs": 740,
              "value": -73.31001852457631
            },
            {
              "timeMs": 750,
              "value": -73.95512489474537
            },
            {
              "timeMs": 760,
              "value": -74.45327263130808
            },
            {
              "timeMs": 770,
              "value": -74.22147943034177
            },
            {
              "timeMs": 780,
              "value": -73.34275782725271
            },
            {
              "timeMs": 790,
              "value": -71.88189892108495
            },
            {
              "timeMs": 800,
              "value": -69.90192890899641
            },
            {
              "timeMs": 810,
              "value": -67.44001191903253
            },
            {
              "timeMs": 820,
              "value": -64.50124003677666
            },
            {
              "timeMs": 830,
              "value": -60.78148524787666
            },
            {
              "timeMs": 840,
              "value": -56.139484136310784
            },
            {
              "timeMs": 850,
              "value": -50.73589916489004
            },
            {
              "timeMs": 860,
              "value": -44.75025937320923
            },
            {
              "timeMs": 870,
              "value": -38.3894758485949
            },
            {
              "timeMs": 880,
              "value": -31.882722638500866
            },
            {
              "timeMs": 890,
              "value": -25.457954947559287
            },
            {
              "timeMs": 900,
              "value": -19.331500167178284
            },
            {
              "timeMs": 910,
              "value": -13.49813102873411
            },
            {
              "timeMs": 920,
              "value": -7.834996978164679
            },
            {
              "timeMs": 930,
              "value": -2.381148315533112
            },
            {
              "timeMs": 940,
              "value": 2.5949221042484547
            },
            {
              "timeMs": 950,
              "value": 6.831590200813235
            },
            {
              "timeMs": 960,
              "value": 10.060256947181628
            },
            {
              "timeMs": 970,
              "value": 11.978398592036443
            },
            {
              "timeMs": 980,
              "value": 12.383480133417542
            },
            {
              "timeMs": 990,
              "value": 11.338565171402879
            },
            {
              "timeMs": 1000,
              "value": 9.809868561095845
            },
            {
              "timeMs": 1010,
              "value": 9.434225799574582
            },
            {
              "timeMs": 1020,
              "value": 9.962425836058694
            },
            {
              "timeMs": 1030,
              "value": 10.868372673590299
            },
            {
              "timeMs": 1040,
              "value": 11.800282514114539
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
              "value": 0.012138212414232047
            },
            {
              "timeMs": 10,
              "value": -0.5725238509721686
            },
            {
              "timeMs": 20,
              "value": -0.7620999204578913
            },
            {
              "timeMs": 30,
              "value": -0.13550395385288483
            },
            {
              "timeMs": 40,
              "value": -4.075143418627698e-16
            },
            {
              "timeMs": 50,
              "value": -1.4826317818781862e-21
            },
            {
              "timeMs": 60,
              "value": -1.3025245147566988e-18
            },
            {
              "timeMs": 70,
              "value": -0.9009448681321095
            },
            {
              "timeMs": 80,
              "value": -3.1125161855582255
            },
            {
              "timeMs": 90,
              "value": -6.056436272620351
            },
            {
              "timeMs": 100,
              "value": -9.728062067807207
            },
            {
              "timeMs": 110,
              "value": -14.514502286160113
            },
            {
              "timeMs": 120,
              "value": -20.418186055538374
            },
            {
              "timeMs": 130,
              "value": -27.198582084378373
            },
            {
              "timeMs": 140,
              "value": -34.36918132732719
            },
            {
              "timeMs": 150,
              "value": -41.26667677204139
            },
            {
              "timeMs": 160,
              "value": -47.248994079667696
            },
            {
              "timeMs": 170,
              "value": -51.71061074352234
            },
            {
              "timeMs": 180,
              "value": -54.269800336777465
            },
            {
              "timeMs": 190,
              "value": -54.954871021891826
            },
            {
              "timeMs": 200,
              "value": -54.366480219215646
            },
            {
              "timeMs": 210,
              "value": -53.17113
            },
            {
              "timeMs": 220,
              "value": -51.54328
            },
            {
              "timeMs": 230,
              "value": -49.01993
            },
            {
              "timeMs": 240,
              "value": -45.56692
            },
            {
              "timeMs": 250,
              "value": -41.69336
            },
            {
              "timeMs": 260,
              "value": -38.04153
            },
            {
              "timeMs": 270,
              "value": -35.05619
            },
            {
              "timeMs": 280,
              "value": -32.93801
            },
            {
              "timeMs": 290,
              "value": -31.79198
            },
            {
              "timeMs": 300,
              "value": -31.36996
            },
            {
              "timeMs": 310,
              "value": -31.42728
            },
            {
              "timeMs": 320,
              "value": -31.75151
            },
            {
              "timeMs": 330,
              "value": -32.13621
            },
            {
              "timeMs": 340,
              "value": -32.37437
            },
            {
              "timeMs": 350,
              "value": -32.29748
            },
            {
              "timeMs": 360,
              "value": -31.86789
            },
            {
              "timeMs": 370,
              "value": -30.296675670358596
            },
            {
              "timeMs": 380,
              "value": -30.73403
            },
            {
              "timeMs": 390,
              "value": -30.44539
            },
            {
              "timeMs": 400,
              "value": -30.34069
            },
            {
              "timeMs": 410,
              "value": -30.33856
            },
            {
              "timeMs": 420,
              "value": -30.43271
            },
            {
              "timeMs": 430,
              "value": -30.68383
            },
            {
              "timeMs": 440,
              "value": -30.296675670358596
            },
            {
              "timeMs": 450,
              "value": -31.49079
            },
            {
              "timeMs": 460,
              "value": -31.54408
            },
            {
              "timeMs": 470,
              "value": -31.04024
            },
            {
              "timeMs": 480,
              "value": -30.01003
            },
            {
              "timeMs": 490,
              "value": -28.64673
            },
            {
              "timeMs": 500,
              "value": -27.16502
            },
            {
              "timeMs": 510,
              "value": -25.75906
            },
            {
              "timeMs": 520,
              "value": -24.39371
            },
            {
              "timeMs": 530,
              "value": -22.51702
            },
            {
              "timeMs": 540,
              "value": -20.47326
            },
            {
              "timeMs": 550,
              "value": -18.70692
            },
            {
              "timeMs": 560,
              "value": -18.12019
            },
            {
              "timeMs": 570,
              "value": -20.007069759411483
            },
            {
              "timeMs": 580,
              "value": -25.678437686254412
            },
            {
              "timeMs": 590,
              "value": -34.98954261134256
            },
            {
              "timeMs": 600,
              "value": -45.800646406670666
            },
            {
              "timeMs": 610,
              "value": -54.505893816221366
            },
            {
              "timeMs": 620,
              "value": -58.681555723525925
            },
            {
              "timeMs": 630,
              "value": -57.87154009001391
            },
            {
              "timeMs": 640,
              "value": -53.69108155517326
            },
            {
              "timeMs": 650,
              "value": -48.21752445650474
            },
            {
              "timeMs": 660,
              "value": -42.878041974221965
            },
            {
              "timeMs": 670,
              "value": -38.397725581436966
            },
            {
              "timeMs": 680,
              "value": -35.027685768480026
            },
            {
              "timeMs": 690,
              "value": -32.784938700587524
            },
            {
              "timeMs": 700,
              "value": -31.497195834255976
            },
            {
              "timeMs": 710,
              "value": -30.992181562984506
            },
            {
              "timeMs": 720,
              "value": -31.141900843999302
            },
            {
              "timeMs": 730,
              "value": -31.924374769072827
            },
            {
              "timeMs": 740,
              "value": -33.367692480061066
            },
            {
              "timeMs": 750,
              "value": -35.61102337703738
            },
            {
              "timeMs": 760,
              "value": -38.21143872907442
            },
            {
              "timeMs": 770,
              "value": -40.75823494960179
            },
            {
              "timeMs": 780,
              "value": -42.82082582538888
            },
            {
              "timeMs": 790,
              "value": -44.11258740939884
            },
            {
              "timeMs": 800,
              "value": -44.37347962964027
            },
            {
              "timeMs": 810,
              "value": -43.49613082931958
            },
            {
              "timeMs": 820,
              "value": -41.55394111958582
            },
            {
              "timeMs": 830,
              "value": -38.74943856957054
            },
            {
              "timeMs": 840,
              "value": -35.29190759955107
            },
            {
              "timeMs": 850,
              "value": -31.430736197317856
            },
            {
              "timeMs": 860,
              "value": -27.43119095989213
            },
            {
              "timeMs": 870,
              "value": -23.529526559751346
            },
            {
              "timeMs": 880,
              "value": -19.886957584639436
            },
            {
              "timeMs": 890,
              "value": -16.59023831022626
            },
            {
              "timeMs": 900,
              "value": -13.664482449405503
            },
            {
              "timeMs": 910,
              "value": -11.021411285523719
            },
            {
              "timeMs": 920,
              "value": -8.543818039777175
            },
            {
              "timeMs": 930,
              "value": -6.234782254581288
            },
            {
              "timeMs": 940,
              "value": -4.1876016690520945
            },
            {
              "timeMs": 950,
              "value": -2.4860979334821596
            },
            {
              "timeMs": 960,
              "value": -1.2025687049937652
            },
            {
              "timeMs": 970,
              "value": -0.3719899375249263
            },
            {
              "timeMs": 980,
              "value": -0.025755222758393592
            },
            {
              "timeMs": 990,
              "value": -0.17225271052597002
            },
            {
              "timeMs": 1000,
              "value": -0.6666018288446807
            },
            {
              "timeMs": 1010,
              "value": -0.9105554618011731
            },
            {
              "timeMs": 1020,
              "value": -0.7858536866579576
            },
            {
              "timeMs": 1030,
              "value": -0.42188519270319874
            },
            {
              "timeMs": 1040,
              "value": 0.012138212414232047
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
              "value": 8.919926131250913
            },
            {
              "timeMs": 10,
              "value": 9.048885964265772
            },
            {
              "timeMs": 20,
              "value": 9.56716336858471
            },
            {
              "timeMs": 30,
              "value": 10.466450194461057
            },
            {
              "timeMs": 40,
              "value": 11.633496495757964
            },
            {
              "timeMs": 50,
              "value": 12.7546270070973
            },
            {
              "timeMs": 60,
              "value": 13.903739093080764
            },
            {
              "timeMs": 70,
              "value": 15.25124289072879
            },
            {
              "timeMs": 80,
              "value": 16.86540787076614
            },
            {
              "timeMs": 90,
              "value": 18.724186810582438
            },
            {
              "timeMs": 100,
              "value": 20.805540349595333
            },
            {
              "timeMs": 110,
              "value": 23.028764371361607
            },
            {
              "timeMs": 120,
              "value": 25.2805415549274
            },
            {
              "timeMs": 130,
              "value": 27.40239930973312
            },
            {
              "timeMs": 140,
              "value": 29.207812792210525
            },
            {
              "timeMs": 150,
              "value": 30.521549223194228
            },
            {
              "timeMs": 160,
              "value": 31.218846285506263
            },
            {
              "timeMs": 170,
              "value": 31.264860094504243
            },
            {
              "timeMs": 180,
              "value": 30.729824010565142
            },
            {
              "timeMs": 190,
              "value": 29.69480127673988
            },
            {
              "timeMs": 200,
              "value": 28.15816547546557
            },
            {
              "timeMs": 210,
              "value": 26.21941
            },
            {
              "timeMs": 220,
              "value": 23.96582
            },
            {
              "timeMs": 230,
              "value": 21.42774
            },
            {
              "timeMs": 240,
              "value": 18.72436
            },
            {
              "timeMs": 250,
              "value": 16.00097
            },
            {
              "timeMs": 260,
              "value": 13.35253
            },
            {
              "timeMs": 270,
              "value": 10.79028
            },
            {
              "timeMs": 280,
              "value": 8.2757
            },
            {
              "timeMs": 290,
              "value": 5.78266
            },
            {
              "timeMs": 300,
              "value": 3.38265
            },
            {
              "timeMs": 310,
              "value": 1.21635
            },
            {
              "timeMs": 320,
              "value": -0.51158
            },
            {
              "timeMs": 330,
              "value": -1.51198
            },
            {
              "timeMs": 340,
              "value": -1.43416
            },
            {
              "timeMs": 350,
              "value": -0.05697
            },
            {
              "timeMs": 360,
              "value": 2.37188
            },
            {
              "timeMs": 370,
              "value": 8.718879101351014
            },
            {
              "timeMs": 380,
              "value": 7.07423
            },
            {
              "timeMs": 390,
              "value": 8.16594
            },
            {
              "timeMs": 400,
              "value": 8.56004
            },
            {
              "timeMs": 410,
              "value": 8.5569
            },
            {
              "timeMs": 420,
              "value": 8.1478
            },
            {
              "timeMs": 430,
              "value": 7.0054
            },
            {
              "timeMs": 440,
              "value": 8.718879101351014
            },
            {
              "timeMs": 450,
              "value": 1.86537
            },
            {
              "timeMs": 460,
              "value": -1.10554
            },
            {
              "timeMs": 470,
              "value": -3.30602
            },
            {
              "timeMs": 480,
              "value": -4.47283
            },
            {
              "timeMs": 490,
              "value": -4.75563
            },
            {
              "timeMs": 500,
              "value": -4.38657
            },
            {
              "timeMs": 510,
              "value": -3.49501
            },
            {
              "timeMs": 520,
              "value": -2.09249
            },
            {
              "timeMs": 530,
              "value": -0.14077
            },
            {
              "timeMs": 540,
              "value": 2.22787
            },
            {
              "timeMs": 550,
              "value": 4.82788
            },
            {
              "timeMs": 560,
              "value": 7.58974
            },
            {
              "timeMs": 570,
              "value": 10.657914384964325
            },
            {
              "timeMs": 580,
              "value": 14.300385270810946
            },
            {
              "timeMs": 590,
              "value": 18.74098131183147
            },
            {
              "timeMs": 600,
              "value": 23.895253525837344
            },
            {
              "timeMs": 610,
              "value": 29.333148673026262
            },
            {
              "timeMs": 620,
              "value": 34.40067452386115
            },
            {
              "timeMs": 630,
              "value": 38.53002363022028
            },
            {
              "timeMs": 640,
              "value": 41.38722835744986
            },
            {
              "timeMs": 650,
              "value": 42.94196578916718
            },
            {
              "timeMs": 660,
              "value": 43.418932800790856
            },
            {
              "timeMs": 670,
              "value": 43.199808059667326
            },
            {
              "timeMs": 680,
              "value": 42.66999446078559
            },
            {
              "timeMs": 690,
              "value": 42.08481288671054
            },
            {
              "timeMs": 700,
              "value": 41.57565660094005
            },
            {
              "timeMs": 710,
              "value": 41.18331218510306
            },
            {
              "timeMs": 720,
              "value": 40.90237712734489
            },
            {
              "timeMs": 730,
              "value": 40.7111567466522
            },
            {
              "timeMs": 740,
              "value": 40.59273996680651
            },
            {
              "timeMs": 750,
              "value": 40.53524981003518
            },
            {
              "timeMs": 760,
              "value": 40.40002582902093
            },
            {
              "timeMs": 770,
              "value": 40.09144019652135
            },
            {
              "timeMs": 780,
              "value": 39.60486946133075
            },
            {
              "timeMs": 790,
              "value": 38.93936838041363
            },
            {
              "timeMs": 800,
              "value": 38.096875777593816
            },
            {
              "timeMs": 810,
              "value": 37.084008147375556
            },
            {
              "timeMs": 820,
              "value": 35.90969547401332
            },
            {
              "timeMs": 830,
              "value": 34.596001109793214
            },
            {
              "timeMs": 840,
              "value": 33.16236294699735
            },
            {
              "timeMs": 850,
              "value": 31.623700154704622
            },
            {
              "timeMs": 860,
              "value": 30.002251226891985
            },
            {
              "timeMs": 870,
              "value": 28.324616409279734
            },
            {
              "timeMs": 880,
              "value": 26.618726453349186
            },
            {
              "timeMs": 890,
              "value": 24.909399265296887
            },
            {
              "timeMs": 900,
              "value": 23.218083346561624
            },
            {
              "timeMs": 910,
              "value": 21.565694653981502
            },
            {
              "timeMs": 920,
              "value": 19.972951370715816
            },
            {
              "timeMs": 930,
              "value": 18.45625044258281
            },
            {
              "timeMs": 940,
              "value": 17.029721064825786
            },
            {
              "timeMs": 950,
              "value": 15.706371483665349
            },
            {
              "timeMs": 960,
              "value": 14.494336916357547
            },
            {
              "timeMs": 970,
              "value": 13.391679689036934
            },
            {
              "timeMs": 980,
              "value": 12.378397976174465
            },
            {
              "timeMs": 990,
              "value": 11.410892601095972
            },
            {
              "timeMs": 1000,
              "value": 10.48883855699763
            },
            {
              "timeMs": 1010,
              "value": 9.746067101079653
            },
            {
              "timeMs": 1020,
              "value": 9.241738065253323
            },
            {
              "timeMs": 1030,
              "value": 8.974888172198032
            },
            {
              "timeMs": 1040,
              "value": 8.919926131250913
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
              "timeMs": 10,
              "value": -0.1742
            },
            {
              "timeMs": 20,
              "value": -0.3475
            },
            {
              "timeMs": 30,
              "value": -0.52
            },
            {
              "timeMs": 40,
              "value": -0.6917
            },
            {
              "timeMs": 50,
              "value": -0.8626
            },
            {
              "timeMs": 60,
              "value": -1.0326
            },
            {
              "timeMs": 70,
              "value": -1.2017
            },
            {
              "timeMs": 80,
              "value": -1.3699
            },
            {
              "timeMs": 90,
              "value": -1.5372
            },
            {
              "timeMs": 100,
              "value": -1.7036
            },
            {
              "timeMs": 110,
              "value": -1.869
            },
            {
              "timeMs": 120,
              "value": -2.0335
            },
            {
              "timeMs": 130,
              "value": -2.1971
            },
            {
              "timeMs": 140,
              "value": -2.3597
            },
            {
              "timeMs": 150,
              "value": -2.5213
            },
            {
              "timeMs": 160,
              "value": -2.6819
            },
            {
              "timeMs": 170,
              "value": -2.8414
            },
            {
              "timeMs": 180,
              "value": -3
            },
            {
              "timeMs": 190,
              "value": -3.1644
            },
            {
              "timeMs": 200,
              "value": -3.34
            },
            {
              "timeMs": 210,
              "value": -3.5248
            },
            {
              "timeMs": 220,
              "value": -3.7166
            },
            {
              "timeMs": 230,
              "value": -3.9132
            },
            {
              "timeMs": 240,
              "value": -4.1126
            },
            {
              "timeMs": 250,
              "value": -4.3127
            },
            {
              "timeMs": 260,
              "value": -4.5112
            },
            {
              "timeMs": 270,
              "value": -4.706
            },
            {
              "timeMs": 280,
              "value": -4.8951
            },
            {
              "timeMs": 290,
              "value": -5.0763
            },
            {
              "timeMs": 300,
              "value": -5.2474
            },
            {
              "timeMs": 310,
              "value": -5.4064
            },
            {
              "timeMs": 320,
              "value": -5.5511
            },
            {
              "timeMs": 330,
              "value": -5.6794
            },
            {
              "timeMs": 340,
              "value": -5.7891
            },
            {
              "timeMs": 350,
              "value": -5.8782
            },
            {
              "timeMs": 360,
              "value": -5.9444
            },
            {
              "timeMs": 370,
              "value": -5.9858
            },
            {
              "timeMs": 380,
              "value": -6
            },
            {
              "timeMs": 390,
              "value": -6
            },
            {
              "timeMs": 400,
              "value": -6
            },
            {
              "timeMs": 410,
              "value": -6
            },
            {
              "timeMs": 420,
              "value": -6
            },
            {
              "timeMs": 430,
              "value": -6
            },
            {
              "timeMs": 440,
              "value": -6
            },
            {
              "timeMs": 450,
              "value": -6
            },
            {
              "timeMs": 460,
              "value": -6
            },
            {
              "timeMs": 470,
              "value": -5.8498
            },
            {
              "timeMs": 480,
              "value": -5.4349
            },
            {
              "timeMs": 490,
              "value": -4.8087
            },
            {
              "timeMs": 500,
              "value": -4.0247
            },
            {
              "timeMs": 510,
              "value": -3.1364
            },
            {
              "timeMs": 520,
              "value": -2.1971
            },
            {
              "timeMs": 530,
              "value": -1.2604
            },
            {
              "timeMs": 540,
              "value": -0.3796
            },
            {
              "timeMs": 550,
              "value": 0.3916
            },
            {
              "timeMs": 560,
              "value": 1
            },
            {
              "timeMs": 570,
              "value": 1.5244
            },
            {
              "timeMs": 580,
              "value": 2.0676
            },
            {
              "timeMs": 590,
              "value": 2.6124
            },
            {
              "timeMs": 600,
              "value": 3.1411
            },
            {
              "timeMs": 610,
              "value": 3.6364
            },
            {
              "timeMs": 620,
              "value": 4.0807
            },
            {
              "timeMs": 630,
              "value": 4.4567
            },
            {
              "timeMs": 640,
              "value": 4.7469
            },
            {
              "timeMs": 650,
              "value": 4.9338
            },
            {
              "timeMs": 660,
              "value": 5
            },
            {
              "timeMs": 670,
              "value": 5
            },
            {
              "timeMs": 680,
              "value": 5
            },
            {
              "timeMs": 690,
              "value": 5
            },
            {
              "timeMs": 700,
              "value": 5
            },
            {
              "timeMs": 710,
              "value": 5
            },
            {
              "timeMs": 720,
              "value": 5
            },
            {
              "timeMs": 730,
              "value": 4.9523
            },
            {
              "timeMs": 740,
              "value": 4.8189
            },
            {
              "timeMs": 750,
              "value": 4.6146
            },
            {
              "timeMs": 760,
              "value": 4.3539
            },
            {
              "timeMs": 770,
              "value": 4.0516
            },
            {
              "timeMs": 780,
              "value": 3.7222
            },
            {
              "timeMs": 790,
              "value": 3.3805
            },
            {
              "timeMs": 800,
              "value": 3.0412
            },
            {
              "timeMs": 810,
              "value": 2.7188
            },
            {
              "timeMs": 820,
              "value": 2.428
            },
            {
              "timeMs": 830,
              "value": 2.1835
            },
            {
              "timeMs": 840,
              "value": 2
            },
            {
              "timeMs": 850,
              "value": 1.8521
            },
            {
              "timeMs": 860,
              "value": 1.7051
            },
            {
              "timeMs": 870,
              "value": 1.5598
            },
            {
              "timeMs": 880,
              "value": 1.4167
            },
            {
              "timeMs": 890,
              "value": 1.2767
            },
            {
              "timeMs": 900,
              "value": 1.1403
            },
            {
              "timeMs": 910,
              "value": 1.0083
            },
            {
              "timeMs": 920,
              "value": 0.8813
            },
            {
              "timeMs": 930,
              "value": 0.7601
            },
            {
              "timeMs": 940,
              "value": 0.6453
            },
            {
              "timeMs": 950,
              "value": 0.5375
            },
            {
              "timeMs": 960,
              "value": 0.4376
            },
            {
              "timeMs": 970,
              "value": 0.3461
            },
            {
              "timeMs": 980,
              "value": 0.2637
            },
            {
              "timeMs": 990,
              "value": 0.1912
            },
            {
              "timeMs": 1000,
              "value": 0.1292
            },
            {
              "timeMs": 1010,
              "value": 0.0784
            },
            {
              "timeMs": 1020,
              "value": 0.0395
            },
            {
              "timeMs": 1030,
              "value": 0.0131
            },
            {
              "timeMs": 1040,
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
              "timeMs": 10,
              "value": -0.4644
            },
            {
              "timeMs": 20,
              "value": -0.9267
            },
            {
              "timeMs": 30,
              "value": -1.3868
            },
            {
              "timeMs": 40,
              "value": -1.8446
            },
            {
              "timeMs": 50,
              "value": -2.3002
            },
            {
              "timeMs": 60,
              "value": -2.7535
            },
            {
              "timeMs": 70,
              "value": -3.2044
            },
            {
              "timeMs": 80,
              "value": -3.653
            },
            {
              "timeMs": 90,
              "value": -4.0991
            },
            {
              "timeMs": 100,
              "value": -4.5428
            },
            {
              "timeMs": 110,
              "value": -4.984
            },
            {
              "timeMs": 120,
              "value": -5.4227
            },
            {
              "timeMs": 130,
              "value": -5.8589
            },
            {
              "timeMs": 140,
              "value": -6.2924
            },
            {
              "timeMs": 150,
              "value": -6.7234
            },
            {
              "timeMs": 160,
              "value": -7.1516
            },
            {
              "timeMs": 170,
              "value": -7.5772
            },
            {
              "timeMs": 180,
              "value": -8
            },
            {
              "timeMs": 190,
              "value": -8.4384
            },
            {
              "timeMs": 200,
              "value": -8.9067
            },
            {
              "timeMs": 210,
              "value": -9.3995
            },
            {
              "timeMs": 220,
              "value": -9.9109
            },
            {
              "timeMs": 230,
              "value": -10.4353
            },
            {
              "timeMs": 240,
              "value": -10.967
            },
            {
              "timeMs": 250,
              "value": -11.5004
            },
            {
              "timeMs": 260,
              "value": -12.0298
            },
            {
              "timeMs": 270,
              "value": -12.5494
            },
            {
              "timeMs": 280,
              "value": -13.0536
            },
            {
              "timeMs": 290,
              "value": -13.5368
            },
            {
              "timeMs": 300,
              "value": -13.9932
            },
            {
              "timeMs": 310,
              "value": -14.4171
            },
            {
              "timeMs": 320,
              "value": -14.803
            },
            {
              "timeMs": 330,
              "value": -15.1451
            },
            {
              "timeMs": 340,
              "value": -15.4377
            },
            {
              "timeMs": 350,
              "value": -15.6752
            },
            {
              "timeMs": 360,
              "value": -15.8519
            },
            {
              "timeMs": 370,
              "value": -15.962
            },
            {
              "timeMs": 380,
              "value": -16
            },
            {
              "timeMs": 390,
              "value": -15.9817
            },
            {
              "timeMs": 400,
              "value": -15.9284
            },
            {
              "timeMs": 410,
              "value": -15.8423
            },
            {
              "timeMs": 420,
              "value": -15.7257
            },
            {
              "timeMs": 430,
              "value": -15.5809
            },
            {
              "timeMs": 440,
              "value": -15.4101
            },
            {
              "timeMs": 450,
              "value": -15.2157
            },
            {
              "timeMs": 460,
              "value": -15
            },
            {
              "timeMs": 470,
              "value": -14.4986
            },
            {
              "timeMs": 480,
              "value": -13.5027
            },
            {
              "timeMs": 490,
              "value": -12.0979
            },
            {
              "timeMs": 500,
              "value": -10.3697
            },
            {
              "timeMs": 510,
              "value": -8.4036
            },
            {
              "timeMs": 520,
              "value": -6.2853
            },
            {
              "timeMs": 530,
              "value": -4.1002
            },
            {
              "timeMs": 540,
              "value": -1.934
            },
            {
              "timeMs": 550,
              "value": 0.128
            },
            {
              "timeMs": 560,
              "value": 2
            },
            {
              "timeMs": 570,
              "value": 3.9203
            },
            {
              "timeMs": 580,
              "value": 6.1102
            },
            {
              "timeMs": 590,
              "value": 8.4584
            },
            {
              "timeMs": 600,
              "value": 10.8539
            },
            {
              "timeMs": 610,
              "value": 13.1857
            },
            {
              "timeMs": 620,
              "value": 15.3426
            },
            {
              "timeMs": 630,
              "value": 17.2136
            },
            {
              "timeMs": 640,
              "value": 18.6875
            },
            {
              "timeMs": 650,
              "value": 19.6534
            },
            {
              "timeMs": 660,
              "value": 20
            },
            {
              "timeMs": 670,
              "value": 19.9613
            },
            {
              "timeMs": 680,
              "value": 19.8539
            },
            {
              "timeMs": 690,
              "value": 19.691
            },
            {
              "timeMs": 700,
              "value": 19.4857
            },
            {
              "timeMs": 710,
              "value": 19.251
            },
            {
              "timeMs": 720,
              "value": 19
            },
            {
              "timeMs": 730,
              "value": 18.6555
            },
            {
              "timeMs": 740,
              "value": 18.1491
            },
            {
              "timeMs": 750,
              "value": 17.5071
            },
            {
              "timeMs": 760,
              "value": 16.7562
            },
            {
              "timeMs": 770,
              "value": 15.9227
            },
            {
              "timeMs": 780,
              "value": 15.0332
            },
            {
              "timeMs": 790,
              "value": 14.114
            },
            {
              "timeMs": 800,
              "value": 13.1917
            },
            {
              "timeMs": 810,
              "value": 12.2926
            },
            {
              "timeMs": 820,
              "value": 11.4434
            },
            {
              "timeMs": 830,
              "value": 10.6703
            },
            {
              "timeMs": 840,
              "value": 10
            },
            {
              "timeMs": 850,
              "value": 9.3932
            },
            {
              "timeMs": 860,
              "value": 8.7934
            },
            {
              "timeMs": 870,
              "value": 8.2014
            },
            {
              "timeMs": 880,
              "value": 7.618
            },
            {
              "timeMs": 890,
              "value": 7.0437
            },
            {
              "timeMs": 900,
              "value": 6.4792
            },
            {
              "timeMs": 910,
              "value": 5.9253
            },
            {
              "timeMs": 920,
              "value": 5.3827
            },
            {
              "timeMs": 930,
              "value": 4.852
            },
            {
              "timeMs": 940,
              "value": 4.334
            },
            {
              "timeMs": 950,
              "value": 3.8292
            },
            {
              "timeMs": 960,
              "value": 3.3385
            },
            {
              "timeMs": 970,
              "value": 2.8624
            },
            {
              "timeMs": 980,
              "value": 2.4018
            },
            {
              "timeMs": 990,
              "value": 1.9573
            },
            {
              "timeMs": 1000,
              "value": 1.5295
            },
            {
              "timeMs": 1010,
              "value": 1.1192
            },
            {
              "timeMs": 1020,
              "value": 0.727
            },
            {
              "timeMs": 1030,
              "value": 0.3538
            },
            {
              "timeMs": 1040,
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
              "timeMs": 10,
              "value": -0.6161
            },
            {
              "timeMs": 20,
              "value": -1.2316
            },
            {
              "timeMs": 30,
              "value": -1.8466
            },
            {
              "timeMs": 40,
              "value": -2.461
            },
            {
              "timeMs": 50,
              "value": -3.0748
            },
            {
              "timeMs": 60,
              "value": -3.688
            },
            {
              "timeMs": 70,
              "value": -4.3007
            },
            {
              "timeMs": 80,
              "value": -4.9128
            },
            {
              "timeMs": 90,
              "value": -5.5242
            },
            {
              "timeMs": 100,
              "value": -6.1351
            },
            {
              "timeMs": 110,
              "value": -6.7454
            },
            {
              "timeMs": 120,
              "value": -7.355
            },
            {
              "timeMs": 130,
              "value": -7.9641
            },
            {
              "timeMs": 140,
              "value": -8.5725
            },
            {
              "timeMs": 150,
              "value": -9.1803
            },
            {
              "timeMs": 160,
              "value": -9.7875
            },
            {
              "timeMs": 170,
              "value": -10.3941
            },
            {
              "timeMs": 180,
              "value": -11
            },
            {
              "timeMs": 190,
              "value": -11.6336
            },
            {
              "timeMs": 200,
              "value": -12.3171
            },
            {
              "timeMs": 210,
              "value": -13.0416
            },
            {
              "timeMs": 220,
              "value": -13.7983
            },
            {
              "timeMs": 230,
              "value": -14.5783
            },
            {
              "timeMs": 240,
              "value": -15.3725
            },
            {
              "timeMs": 250,
              "value": -16.1721
            },
            {
              "timeMs": 260,
              "value": -16.9681
            },
            {
              "timeMs": 270,
              "value": -17.7518
            },
            {
              "timeMs": 280,
              "value": -18.514
            },
            {
              "timeMs": 290,
              "value": -19.246
            },
            {
              "timeMs": 300,
              "value": -19.9388
            },
            {
              "timeMs": 310,
              "value": -20.5834
            },
            {
              "timeMs": 320,
              "value": -21.1711
            },
            {
              "timeMs": 330,
              "value": -21.6928
            },
            {
              "timeMs": 340,
              "value": -22.1396
            },
            {
              "timeMs": 350,
              "value": -22.5026
            },
            {
              "timeMs": 360,
              "value": -22.773
            },
            {
              "timeMs": 370,
              "value": -22.9418
            },
            {
              "timeMs": 380,
              "value": -23
            },
            {
              "timeMs": 390,
              "value": -22.9597
            },
            {
              "timeMs": 400,
              "value": -22.8441
            },
            {
              "timeMs": 410,
              "value": -22.6608
            },
            {
              "timeMs": 420,
              "value": -22.4175
            },
            {
              "timeMs": 430,
              "value": -22.1221
            },
            {
              "timeMs": 440,
              "value": -21.7822
            },
            {
              "timeMs": 450,
              "value": -21.4056
            },
            {
              "timeMs": 460,
              "value": -21
            },
            {
              "timeMs": 470,
              "value": -20.3852
            },
            {
              "timeMs": 480,
              "value": -19.4156
            },
            {
              "timeMs": 490,
              "value": -18.1503
            },
            {
              "timeMs": 500,
              "value": -16.6488
            },
            {
              "timeMs": 510,
              "value": -14.9703
            },
            {
              "timeMs": 520,
              "value": -13.1742
            },
            {
              "timeMs": 530,
              "value": -11.3198
            },
            {
              "timeMs": 540,
              "value": -9.4664
            },
            {
              "timeMs": 550,
              "value": -7.6734
            },
            {
              "timeMs": 560,
              "value": -6
            },
            {
              "timeMs": 570,
              "value": -4.2331
            },
            {
              "timeMs": 580,
              "value": -2.192
            },
            {
              "timeMs": 590,
              "value": 0.0148
            },
            {
              "timeMs": 600,
              "value": 2.279
            },
            {
              "timeMs": 610,
              "value": 4.4922
            },
            {
              "timeMs": 620,
              "value": 6.546
            },
            {
              "timeMs": 630,
              "value": 8.3321
            },
            {
              "timeMs": 640,
              "value": 9.742
            },
            {
              "timeMs": 650,
              "value": 10.6674
            },
            {
              "timeMs": 660,
              "value": 11
            },
            {
              "timeMs": 670,
              "value": 11
            },
            {
              "timeMs": 680,
              "value": 11
            },
            {
              "timeMs": 690,
              "value": 11
            },
            {
              "timeMs": 700,
              "value": 11
            },
            {
              "timeMs": 710,
              "value": 11
            },
            {
              "timeMs": 720,
              "value": 11
            },
            {
              "timeMs": 730,
              "value": 10.9081
            },
            {
              "timeMs": 740,
              "value": 10.6508
            },
            {
              "timeMs": 750,
              "value": 10.2554
            },
            {
              "timeMs": 760,
              "value": 9.7492
            },
            {
              "timeMs": 770,
              "value": 9.1597
            },
            {
              "timeMs": 780,
              "value": 8.5143
            },
            {
              "timeMs": 790,
              "value": 7.8403
            },
            {
              "timeMs": 800,
              "value": 7.1651
            },
            {
              "timeMs": 810,
              "value": 6.5161
            },
            {
              "timeMs": 820,
              "value": 5.9206
            },
            {
              "timeMs": 830,
              "value": 5.4062
            },
            {
              "timeMs": 840,
              "value": 5
            },
            {
              "timeMs": 850,
              "value": 4.6588
            },
            {
              "timeMs": 860,
              "value": 4.3214
            },
            {
              "timeMs": 870,
              "value": 3.989
            },
            {
              "timeMs": 880,
              "value": 3.6623
            },
            {
              "timeMs": 890,
              "value": 3.3424
            },
            {
              "timeMs": 900,
              "value": 3.0301
            },
            {
              "timeMs": 910,
              "value": 2.7265
            },
            {
              "timeMs": 920,
              "value": 2.4326
            },
            {
              "timeMs": 930,
              "value": 2.1491
            },
            {
              "timeMs": 940,
              "value": 1.8772
            },
            {
              "timeMs": 950,
              "value": 1.6178
            },
            {
              "timeMs": 960,
              "value": 1.3717
            },
            {
              "timeMs": 970,
              "value": 1.14
            },
            {
              "timeMs": 980,
              "value": 0.9236
            },
            {
              "timeMs": 990,
              "value": 0.7235
            },
            {
              "timeMs": 1000,
              "value": 0.5406
            },
            {
              "timeMs": 1010,
              "value": 0.3758
            },
            {
              "timeMs": 1020,
              "value": 0.2302
            },
            {
              "timeMs": 1030,
              "value": 0.1046
            },
            {
              "timeMs": 1040,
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
              "timeMs": 10,
              "value": 0.7528
            },
            {
              "timeMs": 20,
              "value": 1.5035
            },
            {
              "timeMs": 30,
              "value": 2.252
            },
            {
              "timeMs": 40,
              "value": 2.9984
            },
            {
              "timeMs": 50,
              "value": 3.7426
            },
            {
              "timeMs": 60,
              "value": 4.4844
            },
            {
              "timeMs": 70,
              "value": 5.2241
            },
            {
              "timeMs": 80,
              "value": 5.9614
            },
            {
              "timeMs": 90,
              "value": 6.6963
            },
            {
              "timeMs": 100,
              "value": 7.4289
            },
            {
              "timeMs": 110,
              "value": 8.1591
            },
            {
              "timeMs": 120,
              "value": 8.8868
            },
            {
              "timeMs": 130,
              "value": 9.612
            },
            {
              "timeMs": 140,
              "value": 10.3348
            },
            {
              "timeMs": 150,
              "value": 11.055
            },
            {
              "timeMs": 160,
              "value": 11.7726
            },
            {
              "timeMs": 170,
              "value": 12.4876
            },
            {
              "timeMs": 180,
              "value": 13.2
            },
            {
              "timeMs": 190,
              "value": 13.9418
            },
            {
              "timeMs": 200,
              "value": 14.7383
            },
            {
              "timeMs": 210,
              "value": 15.5796
            },
            {
              "timeMs": 220,
              "value": 16.4555
            },
            {
              "timeMs": 230,
              "value": 17.3561
            },
            {
              "timeMs": 240,
              "value": 18.2713
            },
            {
              "timeMs": 250,
              "value": 19.1911
            },
            {
              "timeMs": 260,
              "value": 20.1054
            },
            {
              "timeMs": 270,
              "value": 21.0043
            },
            {
              "timeMs": 280,
              "value": 21.8776
            },
            {
              "timeMs": 290,
              "value": 22.7154
            },
            {
              "timeMs": 300,
              "value": 23.5076
            },
            {
              "timeMs": 310,
              "value": 24.2442
            },
            {
              "timeMs": 320,
              "value": 24.9151
            },
            {
              "timeMs": 330,
              "value": 25.5104
            },
            {
              "timeMs": 340,
              "value": 26.0199
            },
            {
              "timeMs": 350,
              "value": 26.4336
            },
            {
              "timeMs": 360,
              "value": 26.7416
            },
            {
              "timeMs": 370,
              "value": 26.9337
            },
            {
              "timeMs": 380,
              "value": 27
            },
            {
              "timeMs": 390,
              "value": 26.9649
            },
            {
              "timeMs": 400,
              "value": 26.8635
            },
            {
              "timeMs": 410,
              "value": 26.7018
            },
            {
              "timeMs": 420,
              "value": 26.4859
            },
            {
              "timeMs": 430,
              "value": 26.2218
            },
            {
              "timeMs": 440,
              "value": 25.9154
            },
            {
              "timeMs": 450,
              "value": 25.5728
            },
            {
              "timeMs": 460,
              "value": 25.2
            },
            {
              "timeMs": 470,
              "value": 24.4402
            },
            {
              "timeMs": 480,
              "value": 23.0119
            },
            {
              "timeMs": 490,
              "value": 21.0341
            },
            {
              "timeMs": 500,
              "value": 18.6259
            },
            {
              "timeMs": 510,
              "value": 15.9062
            },
            {
              "timeMs": 520,
              "value": 12.9939
            },
            {
              "timeMs": 530,
              "value": 10.0082
            },
            {
              "timeMs": 540,
              "value": 7.068
            },
            {
              "timeMs": 550,
              "value": 4.2923
            },
            {
              "timeMs": 560,
              "value": 1.8
            },
            {
              "timeMs": 570,
              "value": -0.727
            },
            {
              "timeMs": 580,
              "value": -3.5915
            },
            {
              "timeMs": 590,
              "value": -6.6513
            },
            {
              "timeMs": 600,
              "value": -9.7644
            },
            {
              "timeMs": 610,
              "value": -12.7886
            },
            {
              "timeMs": 620,
              "value": -15.5816
            },
            {
              "timeMs": 630,
              "value": -18.0014
            },
            {
              "timeMs": 640,
              "value": -19.9059
            },
            {
              "timeMs": 650,
              "value": -21.1528
            },
            {
              "timeMs": 660,
              "value": -21.6
            },
            {
              "timeMs": 670,
              "value": -21.5768
            },
            {
              "timeMs": 680,
              "value": -21.5124
            },
            {
              "timeMs": 690,
              "value": -21.4146
            },
            {
              "timeMs": 700,
              "value": -21.2914
            },
            {
              "timeMs": 710,
              "value": -21.1506
            },
            {
              "timeMs": 720,
              "value": -21
            },
            {
              "timeMs": 730,
              "value": -20.7096
            },
            {
              "timeMs": 740,
              "value": -20.1713
            },
            {
              "timeMs": 750,
              "value": -19.4262
            },
            {
              "timeMs": 760,
              "value": -18.5156
            },
            {
              "timeMs": 770,
              "value": -17.4804
            },
            {
              "timeMs": 780,
              "value": -16.3618
            },
            {
              "timeMs": 790,
              "value": -15.2009
            },
            {
              "timeMs": 800,
              "value": -14.0387
            },
            {
              "timeMs": 810,
              "value": -12.9165
            },
            {
              "timeMs": 820,
              "value": -11.8752
            },
            {
              "timeMs": 830,
              "value": -10.956
            },
            {
              "timeMs": 840,
              "value": -10.2
            },
            {
              "timeMs": 850,
              "value": -9.5424
            },
            {
              "timeMs": 860,
              "value": -8.892
            },
            {
              "timeMs": 870,
              "value": -8.2501
            },
            {
              "timeMs": 880,
              "value": -7.6182
            },
            {
              "timeMs": 890,
              "value": -6.9976
            },
            {
              "timeMs": 900,
              "value": -6.3898
            },
            {
              "timeMs": 910,
              "value": -5.7961
            },
            {
              "timeMs": 920,
              "value": -5.218
            },
            {
              "timeMs": 930,
              "value": -4.6568
            },
            {
              "timeMs": 940,
              "value": -4.1139
            },
            {
              "timeMs": 950,
              "value": -3.5907
            },
            {
              "timeMs": 960,
              "value": -3.0886
            },
            {
              "timeMs": 970,
              "value": -2.6091
            },
            {
              "timeMs": 980,
              "value": -2.1535
            },
            {
              "timeMs": 990,
              "value": -1.7232
            },
            {
              "timeMs": 1000,
              "value": -1.3195
            },
            {
              "timeMs": 1010,
              "value": -0.944
            },
            {
              "timeMs": 1020,
              "value": -0.598
            },
            {
              "timeMs": 1030,
              "value": -0.2829
            },
            {
              "timeMs": 1040,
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
              "timeMs": 10,
              "value": 0.1742
            },
            {
              "timeMs": 20,
              "value": 0.3475
            },
            {
              "timeMs": 30,
              "value": 0.52
            },
            {
              "timeMs": 40,
              "value": 0.6917
            },
            {
              "timeMs": 50,
              "value": 0.8626
            },
            {
              "timeMs": 60,
              "value": 1.0326
            },
            {
              "timeMs": 70,
              "value": 1.2017
            },
            {
              "timeMs": 80,
              "value": 1.3699
            },
            {
              "timeMs": 90,
              "value": 1.5372
            },
            {
              "timeMs": 100,
              "value": 1.7036
            },
            {
              "timeMs": 110,
              "value": 1.869
            },
            {
              "timeMs": 120,
              "value": 2.0335
            },
            {
              "timeMs": 130,
              "value": 2.1971
            },
            {
              "timeMs": 140,
              "value": 2.3597
            },
            {
              "timeMs": 150,
              "value": 2.5213
            },
            {
              "timeMs": 160,
              "value": 2.6819
            },
            {
              "timeMs": 170,
              "value": 2.8414
            },
            {
              "timeMs": 180,
              "value": 3
            },
            {
              "timeMs": 190,
              "value": 3.1644
            },
            {
              "timeMs": 200,
              "value": 3.34
            },
            {
              "timeMs": 210,
              "value": 3.5248
            },
            {
              "timeMs": 220,
              "value": 3.7166
            },
            {
              "timeMs": 230,
              "value": 3.9132
            },
            {
              "timeMs": 240,
              "value": 4.1126
            },
            {
              "timeMs": 250,
              "value": 4.3127
            },
            {
              "timeMs": 260,
              "value": 4.5112
            },
            {
              "timeMs": 270,
              "value": 4.706
            },
            {
              "timeMs": 280,
              "value": 4.8951
            },
            {
              "timeMs": 290,
              "value": 5.0763
            },
            {
              "timeMs": 300,
              "value": 5.2474
            },
            {
              "timeMs": 310,
              "value": 5.4064
            },
            {
              "timeMs": 320,
              "value": 5.5511
            },
            {
              "timeMs": 330,
              "value": 5.6794
            },
            {
              "timeMs": 340,
              "value": 5.7891
            },
            {
              "timeMs": 350,
              "value": 5.8782
            },
            {
              "timeMs": 360,
              "value": 5.9444
            },
            {
              "timeMs": 370,
              "value": 5.9858
            },
            {
              "timeMs": 380,
              "value": 6
            },
            {
              "timeMs": 390,
              "value": 6
            },
            {
              "timeMs": 400,
              "value": 6
            },
            {
              "timeMs": 410,
              "value": 6
            },
            {
              "timeMs": 420,
              "value": 6
            },
            {
              "timeMs": 430,
              "value": 6
            },
            {
              "timeMs": 440,
              "value": 6
            },
            {
              "timeMs": 450,
              "value": 6
            },
            {
              "timeMs": 460,
              "value": 6
            },
            {
              "timeMs": 470,
              "value": 5.8498
            },
            {
              "timeMs": 480,
              "value": 5.4349
            },
            {
              "timeMs": 490,
              "value": 4.8087
            },
            {
              "timeMs": 500,
              "value": 4.0247
            },
            {
              "timeMs": 510,
              "value": 3.1364
            },
            {
              "timeMs": 520,
              "value": 2.1971
            },
            {
              "timeMs": 530,
              "value": 1.2604
            },
            {
              "timeMs": 540,
              "value": 0.3796
            },
            {
              "timeMs": 550,
              "value": -0.3916
            },
            {
              "timeMs": 560,
              "value": -1
            },
            {
              "timeMs": 570,
              "value": -1.5244
            },
            {
              "timeMs": 580,
              "value": -2.0676
            },
            {
              "timeMs": 590,
              "value": -2.6124
            },
            {
              "timeMs": 600,
              "value": -3.1411
            },
            {
              "timeMs": 610,
              "value": -3.6364
            },
            {
              "timeMs": 620,
              "value": -4.0807
            },
            {
              "timeMs": 630,
              "value": -4.4567
            },
            {
              "timeMs": 640,
              "value": -4.7469
            },
            {
              "timeMs": 650,
              "value": -4.9338
            },
            {
              "timeMs": 660,
              "value": -5
            },
            {
              "timeMs": 670,
              "value": -5
            },
            {
              "timeMs": 680,
              "value": -5
            },
            {
              "timeMs": 690,
              "value": -5
            },
            {
              "timeMs": 700,
              "value": -5
            },
            {
              "timeMs": 710,
              "value": -5
            },
            {
              "timeMs": 720,
              "value": -5
            },
            {
              "timeMs": 730,
              "value": -4.9523
            },
            {
              "timeMs": 740,
              "value": -4.8189
            },
            {
              "timeMs": 750,
              "value": -4.6146
            },
            {
              "timeMs": 760,
              "value": -4.3539
            },
            {
              "timeMs": 770,
              "value": -4.0516
            },
            {
              "timeMs": 780,
              "value": -3.7222
            },
            {
              "timeMs": 790,
              "value": -3.3805
            },
            {
              "timeMs": 800,
              "value": -3.0412
            },
            {
              "timeMs": 810,
              "value": -2.7188
            },
            {
              "timeMs": 820,
              "value": -2.428
            },
            {
              "timeMs": 830,
              "value": -2.1835
            },
            {
              "timeMs": 840,
              "value": -2
            },
            {
              "timeMs": 850,
              "value": -1.8521
            },
            {
              "timeMs": 860,
              "value": -1.7051
            },
            {
              "timeMs": 870,
              "value": -1.5598
            },
            {
              "timeMs": 880,
              "value": -1.4167
            },
            {
              "timeMs": 890,
              "value": -1.2767
            },
            {
              "timeMs": 900,
              "value": -1.1403
            },
            {
              "timeMs": 910,
              "value": -1.0083
            },
            {
              "timeMs": 920,
              "value": -0.8813
            },
            {
              "timeMs": 930,
              "value": -0.7601
            },
            {
              "timeMs": 940,
              "value": -0.6453
            },
            {
              "timeMs": 950,
              "value": -0.5375
            },
            {
              "timeMs": 960,
              "value": -0.4376
            },
            {
              "timeMs": 970,
              "value": -0.3461
            },
            {
              "timeMs": 980,
              "value": -0.2637
            },
            {
              "timeMs": 990,
              "value": -0.1912
            },
            {
              "timeMs": 1000,
              "value": -0.1292
            },
            {
              "timeMs": 1010,
              "value": -0.0784
            },
            {
              "timeMs": 1020,
              "value": -0.0395
            },
            {
              "timeMs": 1030,
              "value": -0.0131
            },
            {
              "timeMs": 1040,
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
              "value": 0
            },
            {
              "timeMs": 10,
              "value": 0.1742
            },
            {
              "timeMs": 20,
              "value": 0.3475
            },
            {
              "timeMs": 30,
              "value": 0.52
            },
            {
              "timeMs": 40,
              "value": 0.6917
            },
            {
              "timeMs": 50,
              "value": 0.8626
            },
            {
              "timeMs": 60,
              "value": 1.0326
            },
            {
              "timeMs": 70,
              "value": 1.2017
            },
            {
              "timeMs": 80,
              "value": 1.3699
            },
            {
              "timeMs": 90,
              "value": 1.5372
            },
            {
              "timeMs": 100,
              "value": 1.7036
            },
            {
              "timeMs": 110,
              "value": 1.869
            },
            {
              "timeMs": 120,
              "value": 2.0335
            },
            {
              "timeMs": 130,
              "value": 2.1971
            },
            {
              "timeMs": 140,
              "value": 2.3597
            },
            {
              "timeMs": 150,
              "value": 2.5213
            },
            {
              "timeMs": 160,
              "value": 2.6819
            },
            {
              "timeMs": 170,
              "value": 2.8414
            },
            {
              "timeMs": 180,
              "value": 3
            },
            {
              "timeMs": 190,
              "value": 3.1644
            },
            {
              "timeMs": 200,
              "value": 3.34
            },
            {
              "timeMs": 210,
              "value": 3.5248
            },
            {
              "timeMs": 220,
              "value": 3.7166
            },
            {
              "timeMs": 230,
              "value": 3.9132
            },
            {
              "timeMs": 240,
              "value": 4.1126
            },
            {
              "timeMs": 250,
              "value": 4.3127
            },
            {
              "timeMs": 260,
              "value": 4.5112
            },
            {
              "timeMs": 270,
              "value": 4.706
            },
            {
              "timeMs": 280,
              "value": 4.8951
            },
            {
              "timeMs": 290,
              "value": 5.0763
            },
            {
              "timeMs": 300,
              "value": 5.2474
            },
            {
              "timeMs": 310,
              "value": 5.4064
            },
            {
              "timeMs": 320,
              "value": 5.5511
            },
            {
              "timeMs": 330,
              "value": 5.6794
            },
            {
              "timeMs": 340,
              "value": 5.7891
            },
            {
              "timeMs": 350,
              "value": 5.8782
            },
            {
              "timeMs": 360,
              "value": 5.9444
            },
            {
              "timeMs": 370,
              "value": 5.9858
            },
            {
              "timeMs": 380,
              "value": 6
            },
            {
              "timeMs": 390,
              "value": 6
            },
            {
              "timeMs": 400,
              "value": 6
            },
            {
              "timeMs": 410,
              "value": 6
            },
            {
              "timeMs": 420,
              "value": 6
            },
            {
              "timeMs": 430,
              "value": 6
            },
            {
              "timeMs": 440,
              "value": 6
            },
            {
              "timeMs": 450,
              "value": 6
            },
            {
              "timeMs": 460,
              "value": 6
            },
            {
              "timeMs": 470,
              "value": 5.8498
            },
            {
              "timeMs": 480,
              "value": 5.4349
            },
            {
              "timeMs": 490,
              "value": 4.8087
            },
            {
              "timeMs": 500,
              "value": 4.0247
            },
            {
              "timeMs": 510,
              "value": 3.1364
            },
            {
              "timeMs": 520,
              "value": 2.1971
            },
            {
              "timeMs": 530,
              "value": 1.2604
            },
            {
              "timeMs": 540,
              "value": 0.3796
            },
            {
              "timeMs": 550,
              "value": -0.3916
            },
            {
              "timeMs": 560,
              "value": -1
            },
            {
              "timeMs": 570,
              "value": -1.5244
            },
            {
              "timeMs": 580,
              "value": -2.0676
            },
            {
              "timeMs": 590,
              "value": -2.6124
            },
            {
              "timeMs": 600,
              "value": -3.1411
            },
            {
              "timeMs": 610,
              "value": -3.6364
            },
            {
              "timeMs": 620,
              "value": -4.0807
            },
            {
              "timeMs": 630,
              "value": -4.4567
            },
            {
              "timeMs": 640,
              "value": -4.7469
            },
            {
              "timeMs": 650,
              "value": -4.9338
            },
            {
              "timeMs": 660,
              "value": -5
            },
            {
              "timeMs": 670,
              "value": -5
            },
            {
              "timeMs": 680,
              "value": -5
            },
            {
              "timeMs": 690,
              "value": -5
            },
            {
              "timeMs": 700,
              "value": -5
            },
            {
              "timeMs": 710,
              "value": -5
            },
            {
              "timeMs": 720,
              "value": -5
            },
            {
              "timeMs": 730,
              "value": -4.9523
            },
            {
              "timeMs": 740,
              "value": -4.8189
            },
            {
              "timeMs": 750,
              "value": -4.6146
            },
            {
              "timeMs": 760,
              "value": -4.3539
            },
            {
              "timeMs": 770,
              "value": -4.0516
            },
            {
              "timeMs": 780,
              "value": -3.7222
            },
            {
              "timeMs": 790,
              "value": -3.3805
            },
            {
              "timeMs": 800,
              "value": -3.0412
            },
            {
              "timeMs": 810,
              "value": -2.7188
            },
            {
              "timeMs": 820,
              "value": -2.428
            },
            {
              "timeMs": 830,
              "value": -2.1835
            },
            {
              "timeMs": 840,
              "value": -2
            },
            {
              "timeMs": 850,
              "value": -1.8521
            },
            {
              "timeMs": 860,
              "value": -1.7051
            },
            {
              "timeMs": 870,
              "value": -1.5598
            },
            {
              "timeMs": 880,
              "value": -1.4167
            },
            {
              "timeMs": 890,
              "value": -1.2767
            },
            {
              "timeMs": 900,
              "value": -1.1403
            },
            {
              "timeMs": 910,
              "value": -1.0083
            },
            {
              "timeMs": 920,
              "value": -0.8813
            },
            {
              "timeMs": 930,
              "value": -0.7601
            },
            {
              "timeMs": 940,
              "value": -0.6453
            },
            {
              "timeMs": 950,
              "value": -0.5375
            },
            {
              "timeMs": 960,
              "value": -0.4376
            },
            {
              "timeMs": 970,
              "value": -0.3461
            },
            {
              "timeMs": 980,
              "value": -0.2637
            },
            {
              "timeMs": 990,
              "value": -0.1912
            },
            {
              "timeMs": 1000,
              "value": -0.1292
            },
            {
              "timeMs": 1010,
              "value": -0.0784
            },
            {
              "timeMs": 1020,
              "value": -0.0395
            },
            {
              "timeMs": 1030,
              "value": -0.0131
            },
            {
              "timeMs": 1040,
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
              "value": 35
            },
            {
              "timeMs": 10,
              "value": 34.99999999999999
            },
            {
              "timeMs": 20,
              "value": 34.99999999999999
            },
            {
              "timeMs": 30,
              "value": 34.99999999999999
            },
            {
              "timeMs": 40,
              "value": 34.99999999999999
            },
            {
              "timeMs": 50,
              "value": 34.99999999999999
            },
            {
              "timeMs": 60,
              "value": 34.99999999999999
            },
            {
              "timeMs": 70,
              "value": 34.99999999999999
            },
            {
              "timeMs": 80,
              "value": 34.99999999999999
            },
            {
              "timeMs": 90,
              "value": 34.99999999999999
            },
            {
              "timeMs": 100,
              "value": 34.99999999999999
            },
            {
              "timeMs": 110,
              "value": 34.99999999999999
            },
            {
              "timeMs": 120,
              "value": 34.99999999999999
            },
            {
              "timeMs": 130,
              "value": 34.99999999999999
            },
            {
              "timeMs": 140,
              "value": 34.99999999999999
            },
            {
              "timeMs": 150,
              "value": 34.99999999999999
            },
            {
              "timeMs": 160,
              "value": 34.99999999999999
            },
            {
              "timeMs": 170,
              "value": 34.99999999999999
            },
            {
              "timeMs": 180,
              "value": 34.99999999999999
            },
            {
              "timeMs": 190,
              "value": 34.999999999999666
            },
            {
              "timeMs": 200,
              "value": 34.999999999262485
            },
            {
              "timeMs": 210,
              "value": 34.79016
            },
            {
              "timeMs": 220,
              "value": 33.43473
            },
            {
              "timeMs": 230,
              "value": 30.81836
            },
            {
              "timeMs": 240,
              "value": 26.56008
            },
            {
              "timeMs": 250,
              "value": 20.87761
            },
            {
              "timeMs": 260,
              "value": 14.54282
            },
            {
              "timeMs": 270,
              "value": 8.29252
            },
            {
              "timeMs": 280,
              "value": 2.40628
            },
            {
              "timeMs": 290,
              "value": -3.32323
            },
            {
              "timeMs": 300,
              "value": -8.84143
            },
            {
              "timeMs": 310,
              "value": -14.14025
            },
            {
              "timeMs": 320,
              "value": -19.15696
            },
            {
              "timeMs": 330,
              "value": -23.73123
            },
            {
              "timeMs": 340,
              "value": -27.64836
            },
            {
              "timeMs": 350,
              "value": -30.71098
            },
            {
              "timeMs": 360,
              "value": -32.81907
            },
            {
              "timeMs": 370,
              "value": -35
            },
            {
              "timeMs": 380,
              "value": -34.67475
            },
            {
              "timeMs": 390,
              "value": -34.90785
            },
            {
              "timeMs": 400,
              "value": -34.97721
            },
            {
              "timeMs": 410,
              "value": -34.9833
            },
            {
              "timeMs": 420,
              "value": -34.94214
            },
            {
              "timeMs": 430,
              "value": -34.80016
            },
            {
              "timeMs": 440,
              "value": -35
            },
            {
              "timeMs": 450,
              "value": -33.70673
            },
            {
              "timeMs": 460,
              "value": -32.55134
            },
            {
              "timeMs": 470,
              "value": -30.87234
            },
            {
              "timeMs": 480,
              "value": -28.69941
            },
            {
              "timeMs": 490,
              "value": -26.08038
            },
            {
              "timeMs": 500,
              "value": -23.06991
            },
            {
              "timeMs": 510,
              "value": -19.59814
            },
            {
              "timeMs": 520,
              "value": -15.49052
            },
            {
              "timeMs": 530,
              "value": -10.42687
            },
            {
              "timeMs": 540,
              "value": -3.78252
            },
            {
              "timeMs": 550,
              "value": 4.155
            },
            {
              "timeMs": 560,
              "value": 12.82029
            },
            {
              "timeMs": 570,
              "value": 21.21091832783046
            },
            {
              "timeMs": 580,
              "value": 27.578635516114424
            },
            {
              "timeMs": 590,
              "value": 31.394571408034913
            },
            {
              "timeMs": 600,
              "value": 33.098825826585205
            },
            {
              "timeMs": 610,
              "value": 34.08576434779803
            },
            {
              "timeMs": 620,
              "value": 34.34086227561226
            },
            {
              "timeMs": 630,
              "value": 34.37444635027789
            },
            {
              "timeMs": 640,
              "value": 34.4756627168127
            },
            {
              "timeMs": 650,
              "value": 34.6014984831962
            },
            {
              "timeMs": 660,
              "value": 34.66045729836489
            },
            {
              "timeMs": 670,
              "value": 34.643087271198866
            },
            {
              "timeMs": 680,
              "value": 34.6000815335236
            },
            {
              "timeMs": 690,
              "value": 34.53917764478903
            },
            {
              "timeMs": 700,
              "value": 34.413380014899346
            },
            {
              "timeMs": 710,
              "value": 34.31475516980613
            },
            {
              "timeMs": 720,
              "value": 34.307823590762425
            },
            {
              "timeMs": 730,
              "value": 34.39800598443712
            },
            {
              "timeMs": 740,
              "value": 34.54151074100663
            },
            {
              "timeMs": 750,
              "value": 34.44161183113454
            },
            {
              "timeMs": 760,
              "value": 34.69835370232125
            },
            {
              "timeMs": 770,
              "value": 34.99999999999965
            },
            {
              "timeMs": 780,
              "value": 34.99999999999999
            },
            {
              "timeMs": 790,
              "value": 34.99999999999999
            },
            {
              "timeMs": 800,
              "value": 34.99999999999999
            },
            {
              "timeMs": 810,
              "value": 34.999999999999986
            },
            {
              "timeMs": 820,
              "value": 34.99999999999999
            },
            {
              "timeMs": 830,
              "value": 34.999999999999766
            },
            {
              "timeMs": 840,
              "value": 34.99999999999655
            },
            {
              "timeMs": 850,
              "value": 34.99999999999999
            },
            {
              "timeMs": 860,
              "value": 34.99999999999999
            },
            {
              "timeMs": 870,
              "value": 34.99999999999999
            },
            {
              "timeMs": 880,
              "value": 34.99999999999999
            },
            {
              "timeMs": 890,
              "value": 34.99999999999999
            },
            {
              "timeMs": 900,
              "value": 34.99999999999999
            },
            {
              "timeMs": 910,
              "value": 34.99999999999999
            },
            {
              "timeMs": 920,
              "value": 34.99999999999999
            },
            {
              "timeMs": 930,
              "value": 34.99999999999999
            },
            {
              "timeMs": 940,
              "value": 34.99999999999999
            },
            {
              "timeMs": 950,
              "value": 34.99999999999999
            },
            {
              "timeMs": 960,
              "value": 34.99999999999999
            },
            {
              "timeMs": 970,
              "value": 34.99999999999999
            },
            {
              "timeMs": 980,
              "value": 34.99999999999999
            },
            {
              "timeMs": 990,
              "value": 34.99999999999999
            },
            {
              "timeMs": 1000,
              "value": 34.99999999997973
            },
            {
              "timeMs": 1010,
              "value": 34.99999999999999
            },
            {
              "timeMs": 1020,
              "value": 34.99999999999999
            },
            {
              "timeMs": 1030,
              "value": 34.99999999999999
            },
            {
              "timeMs": 1040,
              "value": 35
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
              "value": -35
            },
            {
              "timeMs": 10,
              "value": -34.99999999999999
            },
            {
              "timeMs": 20,
              "value": -34.99999999992522
            },
            {
              "timeMs": 30,
              "value": -34.99999999999887
            },
            {
              "timeMs": 40,
              "value": -32.851249574488364
            },
            {
              "timeMs": 50,
              "value": -27.476784173223848
            },
            {
              "timeMs": 60,
              "value": -22.296828085610397
            },
            {
              "timeMs": 70,
              "value": -18.18810194936713
            },
            {
              "timeMs": 80,
              "value": -14.92276944185999
            },
            {
              "timeMs": 90,
              "value": -12.157201122853976
            },
            {
              "timeMs": 100,
              "value": -9.614031209183262
            },
            {
              "timeMs": 110,
              "value": -7.675897845676472
            },
            {
              "timeMs": 120,
              "value": -6.29147524908038
            },
            {
              "timeMs": 130,
              "value": -5.3984862333627195
            },
            {
              "timeMs": 140,
              "value": -4.938352478785862
            },
            {
              "timeMs": 150,
              "value": -4.745219141617614
            },
            {
              "timeMs": 160,
              "value": -4.84334609717417
            },
            {
              "timeMs": 170,
              "value": -5.6980037167337665
            },
            {
              "timeMs": 180,
              "value": -7.331457486113432
            },
            {
              "timeMs": 190,
              "value": -9.627003822458752
            },
            {
              "timeMs": 200,
              "value": -12.538050804061045
            },
            {
              "timeMs": 210,
              "value": -15.52578
            },
            {
              "timeMs": 220,
              "value": -18.46005
            },
            {
              "timeMs": 230,
              "value": -21.30697
            },
            {
              "timeMs": 240,
              "value": -24.07317
            },
            {
              "timeMs": 250,
              "value": -26.65279
            },
            {
              "timeMs": 260,
              "value": -28.87246
            },
            {
              "timeMs": 270,
              "value": -30.61077
            },
            {
              "timeMs": 280,
              "value": -31.86812
            },
            {
              "timeMs": 290,
              "value": -32.79975
            },
            {
              "timeMs": 300,
              "value": -33.4618
            },
            {
              "timeMs": 310,
              "value": -33.91639
            },
            {
              "timeMs": 320,
              "value": -34.22113
            },
            {
              "timeMs": 330,
              "value": -34.42249
            },
            {
              "timeMs": 340,
              "value": -34.56572
            },
            {
              "timeMs": 350,
              "value": -34.69042
            },
            {
              "timeMs": 360,
              "value": -34.80958
            },
            {
              "timeMs": 370,
              "value": -35
            },
            {
              "timeMs": 380,
              "value": -34.95369
            },
            {
              "timeMs": 390,
              "value": -34.98568
            },
            {
              "timeMs": 400,
              "value": -34.99741
            },
            {
              "timeMs": 410,
              "value": -34.99665
            },
            {
              "timeMs": 420,
              "value": -34.9816
            },
            {
              "timeMs": 430,
              "value": -34.93985
            },
            {
              "timeMs": 440,
              "value": -35
            },
            {
              "timeMs": 450,
              "value": -34.73698
            },
            {
              "timeMs": 460,
              "value": -34.58972
            },
            {
              "timeMs": 470,
              "value": -34.52032
            },
            {
              "timeMs": 480,
              "value": -34.57435
            },
            {
              "timeMs": 490,
              "value": -34.73487
            },
            {
              "timeMs": 500,
              "value": -34.91455
            },
            {
              "timeMs": 510,
              "value": -35
            },
            {
              "timeMs": 520,
              "value": -35
            },
            {
              "timeMs": 530,
              "value": -35
            },
            {
              "timeMs": 540,
              "value": -34.45933
            },
            {
              "timeMs": 550,
              "value": -33.41136
            },
            {
              "timeMs": 560,
              "value": -31.65787
            },
            {
              "timeMs": 570,
              "value": -28.846967381576516
            },
            {
              "timeMs": 580,
              "value": -24.549891428893666
            },
            {
              "timeMs": 590,
              "value": -18.714716611680373
            },
            {
              "timeMs": 600,
              "value": -12.030639895330134
            },
            {
              "timeMs": 610,
              "value": -5.543084873097164
            },
            {
              "timeMs": 620,
              "value": -0.21520664827114194
            },
            {
              "timeMs": 630,
              "value": 4.196013045818349
            },
            {
              "timeMs": 640,
              "value": 7.870021337208639
            },
            {
              "timeMs": 650,
              "value": 10.480630236231399
            },
            {
              "timeMs": 660,
              "value": 11.664570478721476
            },
            {
              "timeMs": 670,
              "value": 11.939435064252097
            },
            {
              "timeMs": 680,
              "value": 12.138065409669302
            },
            {
              "timeMs": 690,
              "value": 12.464626484640654
            },
            {
              "timeMs": 700,
              "value": 12.984414961322559
            },
            {
              "timeMs": 710,
              "value": 13.683328220304674
            },
            {
              "timeMs": 720,
              "value": 14.54887130941803
            },
            {
              "timeMs": 730,
              "value": 15.518182111317389
            },
            {
              "timeMs": 740,
              "value": 16.550057681684297
            },
            {
              "timeMs": 750,
              "value": 17.538560288876315
            },
            {
              "timeMs": 760,
              "value": 18.072789866218326
            },
            {
              "timeMs": 770,
              "value": 18.25463170114994
            },
            {
              "timeMs": 780,
              "value": 18.053106894369574
            },
            {
              "timeMs": 790,
              "value": 17.467740190354025
            },
            {
              "timeMs": 800,
              "value": 16.493805589185953
            },
            {
              "timeMs": 810,
              "value": 15.132190203020619
            },
            {
              "timeMs": 820,
              "value": 13.389312567304287
            },
            {
              "timeMs": 830,
              "value": 11.54539075600319
            },
            {
              "timeMs": 840,
              "value": 9.73428160336101
            },
            {
              "timeMs": 850,
              "value": 7.837114752577022
            },
            {
              "timeMs": 860,
              "value": 5.775319005494372
            },
            {
              "timeMs": 870,
              "value": 3.520826775699064
            },
            {
              "timeMs": 880,
              "value": 1.085575096804485
            },
            {
              "timeMs": 890,
              "value": -1.5062160990029534
            },
            {
              "timeMs": 900,
              "value": -4.254520093615522
            },
            {
              "timeMs": 910,
              "value": -7.074776178301031
            },
            {
              "timeMs": 920,
              "value": -9.871721093239575
            },
            {
              "timeMs": 930,
              "value": -12.68985628794879
            },
            {
              "timeMs": 940,
              "value": -15.723548170613558
            },
            {
              "timeMs": 950,
              "value": -19.121785263721673
            },
            {
              "timeMs": 960,
              "value": -22.9618729250907
            },
            {
              "timeMs": 970,
              "value": -27.15920993005698
            },
            {
              "timeMs": 980,
              "value": -31.283297792023145
            },
            {
              "timeMs": 990,
              "value": -34.377193236007564
            },
            {
              "timeMs": 1000,
              "value": -34.999999999998934
            },
            {
              "timeMs": 1010,
              "value": -34.99999999999999
            },
            {
              "timeMs": 1020,
              "value": -34.99999999997879
            },
            {
              "timeMs": 1030,
              "value": -34.99999999999999
            },
            {
              "timeMs": 1040,
              "value": -35
            }
          ]
        },
        {
          "boneId": "shoulder_r",
          "channel": "offsetX",
          "interpolation": "linear",
          "keyframes": [
            {
              "timeMs": 0,
              "value": -4.8724377852866
            },
            {
              "timeMs": 10,
              "value": -5.24655501415072
            },
            {
              "timeMs": 20,
              "value": -6.253822066432631
            },
            {
              "timeMs": 30,
              "value": -7.723863684590293
            },
            {
              "timeMs": 40,
              "value": -6.529217990084738
            },
            {
              "timeMs": 50,
              "value": -2.4708129877935616
            },
            {
              "timeMs": 60,
              "value": -1.052824327475585
            },
            {
              "timeMs": 70,
              "value": -2.7764391914981252
            },
            {
              "timeMs": 80,
              "value": -6.331660894910385
            },
            {
              "timeMs": 90,
              "value": -10.776993237610123
            },
            {
              "timeMs": 100,
              "value": -15.781205237068407
            },
            {
              "timeMs": 110,
              "value": -21.64637451162165
            },
            {
              "timeMs": 120,
              "value": -27.691286825788286
            },
            {
              "timeMs": 130,
              "value": -33.33748279542817
            },
            {
              "timeMs": 140,
              "value": -38.52180763592937
            },
            {
              "timeMs": 150,
              "value": -43.60653263947956
            },
            {
              "timeMs": 160,
              "value": -49.092492323555554
            },
            {
              "timeMs": 170,
              "value": -55.2410783289357
            },
            {
              "timeMs": 180,
              "value": -61.35037529605711
            },
            {
              "timeMs": 190,
              "value": -66.2596306412974
            },
            {
              "timeMs": 200,
              "value": -68.71767283409751
            },
            {
              "timeMs": 210,
              "value": -68.66002
            },
            {
              "timeMs": 220,
              "value": -66.96347
            },
            {
              "timeMs": 230,
              "value": -64.16347
            },
            {
              "timeMs": 240,
              "value": -60.42312
            },
            {
              "timeMs": 250,
              "value": -55.64775
            },
            {
              "timeMs": 260,
              "value": -50.00752
            },
            {
              "timeMs": 270,
              "value": -44.05418
            },
            {
              "timeMs": 280,
              "value": -38.3337
            },
            {
              "timeMs": 290,
              "value": -32.95091
            },
            {
              "timeMs": 300,
              "value": -27.85118
            },
            {
              "timeMs": 310,
              "value": -22.86694
            },
            {
              "timeMs": 320,
              "value": -17.95741
            },
            {
              "timeMs": 330,
              "value": -13.26645
            },
            {
              "timeMs": 340,
              "value": -9.04404
            },
            {
              "timeMs": 350,
              "value": -5.55001
            },
            {
              "timeMs": 360,
              "value": -2.97521
            },
            {
              "timeMs": 370,
              "value": 0
            },
            {
              "timeMs": 380,
              "value": -0.50405
            },
            {
              "timeMs": 390,
              "value": -0.14893
            },
            {
              "timeMs": 400,
              "value": -0.0362
            },
            {
              "timeMs": 410,
              "value": -0.02815
            },
            {
              "timeMs": 420,
              "value": -0.10355
            },
            {
              "timeMs": 430,
              "value": -0.33773
            },
            {
              "timeMs": 440,
              "value": 0
            },
            {
              "timeMs": 450,
              "value": -1.84407
            },
            {
              "timeMs": 460,
              "value": -3.31146
            },
            {
              "timeMs": 470,
              "value": -5.26552
            },
            {
              "timeMs": 480,
              "value": -7.64112
            },
            {
              "timeMs": 490,
              "value": -10.3838
            },
            {
              "timeMs": 500,
              "value": -13.50455
            },
            {
              "timeMs": 510,
              "value": -17.18357
            },
            {
              "timeMs": 520,
              "value": -21.96697
            },
            {
              "timeMs": 530,
              "value": -28.95774
            },
            {
              "timeMs": 540,
              "value": -38.92311
            },
            {
              "timeMs": 550,
              "value": -51.92497
            },
            {
              "timeMs": 560,
              "value": -66.88694
            },
            {
              "timeMs": 570,
              "value": -81.6316420725639
            },
            {
              "timeMs": 580,
              "value": -93.23759821888427
            },
            {
              "timeMs": 590,
              "value": -99.80229315841166
            },
            {
              "timeMs": 600,
              "value": -100.48469095443807
            },
            {
              "timeMs": 610,
              "value": -95.9744943672941
            },
            {
              "timeMs": 620,
              "value": -87.58921107162085
            },
            {
              "timeMs": 630,
              "value": -76.69681665919023
            },
            {
              "timeMs": 640,
              "value": -64.36503719711185
            },
            {
              "timeMs": 650,
              "value": -51.88280266261822
            },
            {
              "timeMs": 660,
              "value": -40.656632890685145
            },
            {
              "timeMs": 670,
              "value": -31.284854249316023
            },
            {
              "timeMs": 680,
              "value": -23.643547081023268
            },
            {
              "timeMs": 690,
              "value": -17.516070326448336
            },
            {
              "timeMs": 700,
              "value": -12.656660128707118
            },
            {
              "timeMs": 710,
              "value": -8.852342602080142
            },
            {
              "timeMs": 720,
              "value": -5.950199485442532
            },
            {
              "timeMs": 730,
              "value": -3.8268401700347834
            },
            {
              "timeMs": 740,
              "value": -2.3332205748015813
            },
            {
              "timeMs": 750,
              "value": -1.21717013793153
            },
            {
              "timeMs": 760,
              "value": -0.7499789355331682
            },
            {
              "timeMs": 770,
              "value": -0.6661326919909435
            },
            {
              "timeMs": 780,
              "value": -0.9976316676585344
            },
            {
              "timeMs": 790,
              "value": -1.650459969701423
            },
            {
              "timeMs": 800,
              "value": -2.6351756758927873
            },
            {
              "timeMs": 810,
              "value": -3.9572001717186187
            },
            {
              "timeMs": 820,
              "value": -5.575244570944809
            },
            {
              "timeMs": 830,
              "value": -7.198261046486736
            },
            {
              "timeMs": 840,
              "value": -8.60057233744946
            },
            {
              "timeMs": 850,
              "value": -9.682601240189049
            },
            {
              "timeMs": 860,
              "value": -10.294876859163322
            },
            {
              "timeMs": 870,
              "value": -10.30996166217094
            },
            {
              "timeMs": 880,
              "value": -9.706188863648023
            },
            {
              "timeMs": 890,
              "value": -8.606091066142167
            },
            {
              "timeMs": 900,
              "value": -7.250952120221463
            },
            {
              "timeMs": 910,
              "value": -5.773611982310276
            },
            {
              "timeMs": 920,
              "value": -4.16117239130873
            },
            {
              "timeMs": 930,
              "value": -2.481754633147667
            },
            {
              "timeMs": 940,
              "value": -1.0376190625576307
            },
            {
              "timeMs": 950,
              "value": -0.1968781393859019
            },
            {
              "timeMs": 960,
              "value": -0.41972796736056794
            },
            {
              "timeMs": 970,
              "value": -2.1125651440196056
            },
            {
              "timeMs": 980,
              "value": -5.00230344231716
            },
            {
              "timeMs": 990,
              "value": -7.417755427410843
            },
            {
              "timeMs": 1000,
              "value": -7.399458081760124
            },
            {
              "timeMs": 1010,
              "value": -6.393731633941269
            },
            {
              "timeMs": 1020,
              "value": -5.55287056103238
            },
            {
              "timeMs": 1030,
              "value": -5.08359939525645
            },
            {
              "timeMs": 1040,
              "value": -4.8724377852866
            }
          ]
        },
        {
          "boneId": "shoulder_l",
          "channel": "offsetX",
          "interpolation": "linear",
          "keyframes": [
            {
              "timeMs": 0,
              "value": 4.788148255411228e-13
            },
            {
              "timeMs": 10,
              "value": 0.3667283359741128
            },
            {
              "timeMs": 20,
              "value": 1.3332406680517948
            },
            {
              "timeMs": 30,
              "value": 2.6934207008831117
            },
            {
              "timeMs": 40,
              "value": 1.2790860849246635
            },
            {
              "timeMs": 50,
              "value": 3.16379722045091e-19
            },
            {
              "timeMs": 60,
              "value": 3.0918671966002264e-18
            },
            {
              "timeMs": 70,
              "value": 2.133445679083508e-22
            },
            {
              "timeMs": 80,
              "value": 4.1457852844807433e-19
            },
            {
              "timeMs": 90,
              "value": 0.884860419298998
            },
            {
              "timeMs": 100,
              "value": 3.724781965875589
            },
            {
              "timeMs": 110,
              "value": 6.750688549014161
            },
            {
              "timeMs": 120,
              "value": 9.124579687864518
            },
            {
              "timeMs": 130,
              "value": 10.104793003235384
            },
            {
              "timeMs": 140,
              "value": 9.491928787601793
            },
            {
              "timeMs": 150,
              "value": 7.610315873171228
            },
            {
              "timeMs": 160,
              "value": 5.153735840808901
            },
            {
              "timeMs": 170,
              "value": 2.9834013039557954
            },
            {
              "timeMs": 180,
              "value": 1.4622784337250965
            },
            {
              "timeMs": 190,
              "value": 0.700800107985284
            },
            {
              "timeMs": 200,
              "value": 0.4089628337743442
            },
            {
              "timeMs": 210,
              "value": 0.26105
            },
            {
              "timeMs": 220,
              "value": 0.17271
            },
            {
              "timeMs": 230,
              "value": 0.12426
            },
            {
              "timeMs": 240,
              "value": 0.09764
            },
            {
              "timeMs": 250,
              "value": 0.06272
            },
            {
              "timeMs": 260,
              "value": 0.04288
            },
            {
              "timeMs": 270,
              "value": 0.08705
            },
            {
              "timeMs": 280,
              "value": 0.22642
            },
            {
              "timeMs": 290,
              "value": 0.42863
            },
            {
              "timeMs": 300,
              "value": 0.85911
            },
            {
              "timeMs": 310,
              "value": 1.54827
            },
            {
              "timeMs": 320,
              "value": 2.32653
            },
            {
              "timeMs": 330,
              "value": 2.91004
            },
            {
              "timeMs": 340,
              "value": 3.05073
            },
            {
              "timeMs": 350,
              "value": 2.66455
            },
            {
              "timeMs": 360,
              "value": 1.90401
            },
            {
              "timeMs": 370,
              "value": 0
            },
            {
              "timeMs": 380,
              "value": 0.48386
            },
            {
              "timeMs": 390,
              "value": 0.16281
            },
            {
              "timeMs": 400,
              "value": 0.04627
            },
            {
              "timeMs": 410,
              "value": 0.05017
            },
            {
              "timeMs": 420,
              "value": 0.18571
            },
            {
              "timeMs": 430,
              "value": 0.57251
            },
            {
              "timeMs": 440,
              "value": 0
            },
            {
              "timeMs": 450,
              "value": 2.55932
            },
            {
              "timeMs": 460,
              "value": 4.00252
            },
            {
              "timeMs": 470,
              "value": 5.46123
            },
            {
              "timeMs": 480,
              "value": 6.78065
            },
            {
              "timeMs": 490,
              "value": 7.90933
            },
            {
              "timeMs": 500,
              "value": 8.81025
            },
            {
              "timeMs": 510,
              "value": 9.38966
            },
            {
              "timeMs": 520,
              "value": 9.54651
            },
            {
              "timeMs": 530,
              "value": 9.35735
            },
            {
              "timeMs": 540,
              "value": 8.5392
            },
            {
              "timeMs": 550,
              "value": 6.90884
            },
            {
              "timeMs": 560,
              "value": 4.75508
            },
            {
              "timeMs": 570,
              "value": 2.740522072558728
            },
            {
              "timeMs": 580,
              "value": 1.0916881895007764
            },
            {
              "timeMs": 590,
              "value": 0.13338312076707853
            },
            {
              "timeMs": 600,
              "value": 7.914935151811205e-13
            },
            {
              "timeMs": 610,
              "value": 1.1001502146955268e-21
            },
            {
              "timeMs": 620,
              "value": 0.40371102021988975
            },
            {
              "timeMs": 630,
              "value": 1.0628270063302592
            },
            {
              "timeMs": 640,
              "value": 1.417667421553084
            },
            {
              "timeMs": 650,
              "value": 1.338972549811083
            },
            {
              "timeMs": 660,
              "value": 1.116532873616032
            },
            {
              "timeMs": 670,
              "value": 0.8187042992143939
            },
            {
              "timeMs": 680,
              "value": 0.40371712620565353
            },
            {
              "timeMs": 690,
              "value": 0.03716034448539025
            },
            {
              "timeMs": 700,
              "value": 1.4683812449020828e-17
            },
            {
              "timeMs": 710,
              "value": 2.166140080801463e-17
            },
            {
              "timeMs": 720,
              "value": 1.9622569878231078e-17
            },
            {
              "timeMs": 730,
              "value": 1.6763504424337491e-18
            },
            {
              "timeMs": 740,
              "value": 3.564638135306263e-14
            },
            {
              "timeMs": 750,
              "value": 6.188085558736211e-14
            },
            {
              "timeMs": 760,
              "value": 0.2037187062597612
            },
            {
              "timeMs": 770,
              "value": 0.42093421215515775
            },
            {
              "timeMs": 780,
              "value": 0.7974523923510769
            },
            {
              "timeMs": 790,
              "value": 1.3419949373906055
            },
            {
              "timeMs": 800,
              "value": 2.1322886864536708
            },
            {
              "timeMs": 810,
              "value": 3.2191612572436497
            },
            {
              "timeMs": 820,
              "value": 4.567792093559691
            },
            {
              "timeMs": 830,
              "value": 5.902706490135381
            },
            {
              "timeMs": 840,
              "value": 7.008107307151799
            },
            {
              "timeMs": 850,
              "value": 7.790491920909829
            },
            {
              "timeMs": 860,
              "value": 8.104421131937054
            },
            {
              "timeMs": 870,
              "value": 7.8245744792565235
            },
            {
              "timeMs": 880,
              "value": 6.932560721806154
            },
            {
              "timeMs": 890,
              "value": 5.55435202856999
            },
            {
              "timeMs": 900,
              "value": 3.934612012593817
            },
            {
              "timeMs": 910,
              "value": 2.2092034664178053
            },
            {
              "timeMs": 920,
              "value": 0.3677412550237482
            },
            {
              "timeMs": 930,
              "value": 1.6217803627081617e-14
            },
            {
              "timeMs": 940,
              "value": 1.410142320901212e-17
            },
            {
              "timeMs": 950,
              "value": 3.416832866172727e-20
            },
            {
              "timeMs": 960,
              "value": 1.4628708975797966e-25
            },
            {
              "timeMs": 970,
              "value": 7.07723975963296e-21
            },
            {
              "timeMs": 980,
              "value": 0.30766454623504197
            },
            {
              "timeMs": 990,
              "value": 2.653026149833441
            },
            {
              "timeMs": 1000,
              "value": 2.5847891794782547
            },
            {
              "timeMs": 1010,
              "value": 1.546929554677764
            },
            {
              "timeMs": 1020,
              "value": 0.6886389705133568
            },
            {
              "timeMs": 1030,
              "value": 0.2124543961981599
            },
            {
              "timeMs": 1040,
              "value": 4.788148255411228e-13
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
      ],
      "haftSlidePx": [
        {
          "timeMs": 0,
          "value": 0
        },
        {
          "timeMs": 10,
          "value": 5.474
        },
        {
          "timeMs": 20,
          "value": 11.018
        },
        {
          "timeMs": 30,
          "value": 16.634
        },
        {
          "timeMs": 40,
          "value": 22.326
        },
        {
          "timeMs": 50,
          "value": 28.096
        },
        {
          "timeMs": 60,
          "value": 33.946
        },
        {
          "timeMs": 70,
          "value": 39.878
        },
        {
          "timeMs": 80,
          "value": 45.895
        },
        {
          "timeMs": 90,
          "value": 52
        },
        {
          "timeMs": 100,
          "value": 58.658
        },
        {
          "timeMs": 110,
          "value": 66.187
        },
        {
          "timeMs": 120,
          "value": 74.37
        },
        {
          "timeMs": 130,
          "value": 82.987
        },
        {
          "timeMs": 140,
          "value": 91.82
        },
        {
          "timeMs": 150,
          "value": 100.651
        },
        {
          "timeMs": 160,
          "value": 109.261
        },
        {
          "timeMs": 170,
          "value": 117.432
        },
        {
          "timeMs": 180,
          "value": 124.945
        },
        {
          "timeMs": 190,
          "value": 131.582
        },
        {
          "timeMs": 200,
          "value": 137.125
        },
        {
          "timeMs": 210,
          "value": 141.354
        },
        {
          "timeMs": 220,
          "value": 144.052
        },
        {
          "timeMs": 230,
          "value": 145
        },
        {
          "timeMs": 240,
          "value": 144.563
        },
        {
          "timeMs": 250,
          "value": 143.338
        },
        {
          "timeMs": 260,
          "value": 141.458
        },
        {
          "timeMs": 270,
          "value": 139.052
        },
        {
          "timeMs": 280,
          "value": 136.254
        },
        {
          "timeMs": 290,
          "value": 133.192
        },
        {
          "timeMs": 300,
          "value": 130
        },
        {
          "timeMs": 310,
          "value": 126.808
        },
        {
          "timeMs": 320,
          "value": 123.746
        },
        {
          "timeMs": 330,
          "value": 120.948
        },
        {
          "timeMs": 340,
          "value": 118.542
        },
        {
          "timeMs": 350,
          "value": 116.662
        },
        {
          "timeMs": 360,
          "value": 115.437
        },
        {
          "timeMs": 370,
          "value": 115
        },
        {
          "timeMs": 380,
          "value": 115
        },
        {
          "timeMs": 390,
          "value": 115
        },
        {
          "timeMs": 400,
          "value": 115
        },
        {
          "timeMs": 410,
          "value": 115
        },
        {
          "timeMs": 420,
          "value": 115
        },
        {
          "timeMs": 430,
          "value": 115
        },
        {
          "timeMs": 440,
          "value": 115
        },
        {
          "timeMs": 450,
          "value": 115.51
        },
        {
          "timeMs": 460,
          "value": 116.944
        },
        {
          "timeMs": 470,
          "value": 119.16
        },
        {
          "timeMs": 480,
          "value": 122.016
        },
        {
          "timeMs": 490,
          "value": 125.37
        },
        {
          "timeMs": 500,
          "value": 129.08
        },
        {
          "timeMs": 510,
          "value": 133.003
        },
        {
          "timeMs": 520,
          "value": 136.997
        },
        {
          "timeMs": 530,
          "value": 140.92
        },
        {
          "timeMs": 540,
          "value": 144.63
        },
        {
          "timeMs": 550,
          "value": 147.984
        },
        {
          "timeMs": 560,
          "value": 150.84
        },
        {
          "timeMs": 570,
          "value": 153.056
        },
        {
          "timeMs": 580,
          "value": 154.49
        },
        {
          "timeMs": 590,
          "value": 155
        },
        {
          "timeMs": 600,
          "value": 154.817
        },
        {
          "timeMs": 610,
          "value": 154.323
        },
        {
          "timeMs": 620,
          "value": 153.598
        },
        {
          "timeMs": 630,
          "value": 152.723
        },
        {
          "timeMs": 640,
          "value": 151.778
        },
        {
          "timeMs": 650,
          "value": 150.843
        },
        {
          "timeMs": 660,
          "value": 150
        },
        {
          "timeMs": 670,
          "value": 149.274
        },
        {
          "timeMs": 680,
          "value": 148.592
        },
        {
          "timeMs": 690,
          "value": 147.89
        },
        {
          "timeMs": 700,
          "value": 147.101
        },
        {
          "timeMs": 710,
          "value": 146.159
        },
        {
          "timeMs": 720,
          "value": 145
        },
        {
          "timeMs": 730,
          "value": 143.169
        },
        {
          "timeMs": 740,
          "value": 140.327
        },
        {
          "timeMs": 750,
          "value": 136.583
        },
        {
          "timeMs": 760,
          "value": 132.042
        },
        {
          "timeMs": 770,
          "value": 126.813
        },
        {
          "timeMs": 780,
          "value": 121.003
        },
        {
          "timeMs": 790,
          "value": 114.719
        },
        {
          "timeMs": 800,
          "value": 108.069
        },
        {
          "timeMs": 810,
          "value": 101.159
        },
        {
          "timeMs": 820,
          "value": 94.097
        },
        {
          "timeMs": 830,
          "value": 86.99
        },
        {
          "timeMs": 840,
          "value": 79.946
        },
        {
          "timeMs": 850,
          "value": 73.071
        },
        {
          "timeMs": 860,
          "value": 66.474
        },
        {
          "timeMs": 870,
          "value": 60.261
        },
        {
          "timeMs": 880,
          "value": 54.539
        },
        {
          "timeMs": 890,
          "value": 49.416
        },
        {
          "timeMs": 900,
          "value": 45
        },
        {
          "timeMs": 910,
          "value": 41.017
        },
        {
          "timeMs": 920,
          "value": 37.126
        },
        {
          "timeMs": 930,
          "value": 33.333
        },
        {
          "timeMs": 940,
          "value": 29.647
        },
        {
          "timeMs": 950,
          "value": 26.072
        },
        {
          "timeMs": 960,
          "value": 22.616
        },
        {
          "timeMs": 970,
          "value": 19.284
        },
        {
          "timeMs": 980,
          "value": 16.084
        },
        {
          "timeMs": 990,
          "value": 13.021
        },
        {
          "timeMs": 1000,
          "value": 10.103
        },
        {
          "timeMs": 1010,
          "value": 7.335
        },
        {
          "timeMs": 1020,
          "value": 4.724
        },
        {
          "timeMs": 1030,
          "value": 2.277
        },
        {
          "timeMs": 1040,
          "value": 0
        }
      ]
    }
  ],
  "localRevision": 10,
  "localChangeLog": [
    "Redrew head with a stern three-quarter expression, heavier brow, narrower eyes, an angular muzzle and smaller tusks.",
    "Redrew both hands as distinct heavy fists with visible knuckles and thumb wrap.",
    "Removed separate wrist SVG parts while retaining wrist joints.",
    "Moved hand pivots to the wrist joints by zeroing hand child offsets.",
    "Reshaped lower torso into a broad-top, narrow-bottom trapezoid.",
    "Preserved the existing display-pose node placements and non-hand part overrides.",
    "Corrected the humanoid hand anchor model: wrist nodes are at the palm root; hand nodes are non-rendering locators at the palm center with non-zero local offsets.",
    "Attached each complete hand SVG to its wrist node so the SVG origin remains at the palm root; hand locator nodes intentionally own no SVG part.",
    "Restored hand_l/hand_r offsets to the humanoid rig's palm-center offsets [-2,18] and [2,18], keeping the wrist-to-hand weapon alignment vector non-zero.",
    "Added a giant stone maul with a wrist_r grip calibrated against the wrist_r-to-hand_r attachment edge.",
    "Added a 1040 ms heavy two-arm overhead slam with anticipation, impact recoil, and recovery.",
    "Lengthened the maul haft and added a dedicated second-hand grip region.",
    "Based the attack clip on the user's edited motion; the left arm tracks reposition the second hand along the haft. Added explicit slide guide metadata; renderer IK support remains future work.",
    "Corrected the grip order and added a two-bone IK constraint for the left hand; the default bind pose is now two-handed.",
    "Fixed the actual rendered bounds to match the extended maul SVG viewBox.",
    "Reversed the grip direction so the hammer head faces toward the left hand, placing the second grip on the head-side of the primary hand.",
    "Changed the default character preview to a character-specific two-handed hold pose and added an idle clip.",
    "Neutralized right-arm attack offsets so the left-hand IK remains within reach while the torso drives the heavy swing.",
    "Aligned the secondary palm's wrist-to-palm vector to the same perpendicular grip orientation as the primary hand and made the maul the default equipped weapon.",
    "Correction: restored the user's edited outward-facing slam motion; the right hand and hammer head remain in their original orientation.",
    "Extended only the haft's local +Y butt end (screen-left in the neutral grip) to the existing left-palm position; the head geometry and primary grip point are unchanged.",
    "Added a two-handed render layer: the haft is drawn over the torso but underneath both gripping hands. No IK or motion-track rewriting is used.",
    "Replaced the previous maul attack draft with cragbreaker_slam_grip_v2: a 1040 ms two-handed overhead slam with coordinated left/right arm tracks and a 660 ms impact event."
  ]
};
 window.EDITOR_CHARACTER_BUNDLES=window.EDITOR_CHARACTER_BUNDLES||[];
 window.EDITOR_CHARACTER_BUNDLES.push(bundle);
});
