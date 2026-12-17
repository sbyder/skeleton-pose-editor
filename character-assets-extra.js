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
          },
          "primarySlideRangePx": [-20, 160],
          "secondary": {
            "boneId": "hand_l",
            "point": { "x": -22, "y": 200 },
            "slideRangePx": [-170, 170],
            "slideDirection": "toward_axis_start",
            "stopBoneId": "shoulder_l"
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
      "name": "裂山 · 直举重砸",
      "target": {
        "type": "character",
        "id": "giant_goblin_cragbreaker"
      },
      "rig": {
        "id": "humanoid_biped_3q_right",
        "version": 2
      },
      "durationMs": 760,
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
              "value": -64.18951
            },
            {
              "timeMs": 9,
              "value": -56.47893
            },
            {
              "timeMs": 18,
              "value": -51.59004
            },
            {
              "timeMs": 27,
              "value": -36.31043
            },
            {
              "timeMs": 36,
              "value": -27.04161
            },
            {
              "timeMs": 44,
              "value": -28.14554
            },
            {
              "timeMs": 52,
              "value": -32.36469
            },
            {
              "timeMs": 61,
              "value": -47.01313
            },
            {
              "timeMs": 70,
              "value": -61.42163
            },
            {
              "timeMs": 90,
              "value": -84.44182
            },
            {
              "timeMs": 115,
              "value": -101.9461
            },
            {
              "timeMs": 140,
              "value": -106.55295
            },
            {
              "timeMs": 160,
              "value": -108.8603
            },
            {
              "timeMs": 180,
              "value": -109.99782
            },
            {
              "timeMs": 290,
              "value": -109.99782
            },
            {
              "timeMs": 320,
              "value": -107.05852
            },
            {
              "timeMs": 350,
              "value": -103.51633
            },
            {
              "timeMs": 380,
              "value": -100.94037
            },
            {
              "timeMs": 410,
              "value": -97.14913
            },
            {
              "timeMs": 433,
              "value": -84.01508
            },
            {
              "timeMs": 455,
              "value": -63.39894
            },
            {
              "timeMs": 475,
              "value": -30.03624
            },
            {
              "timeMs": 490,
              "value": -9.4505
            },
            {
              "timeMs": 535,
              "value": -0.61947
            },
            {
              "timeMs": 560,
              "value": -9.76915
            },
            {
              "timeMs": 590,
              "value": -25.75169
            },
            {
              "timeMs": 620,
              "value": -31.88181
            },
            {
              "timeMs": 650,
              "value": -37.21303
            },
            {
              "timeMs": 680,
              "value": -46.1045
            },
            {
              "timeMs": 710,
              "value": -54.93417
            },
            {
              "timeMs": 760,
              "value": -64.18951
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
              "value": -13.65796
            },
            {
              "timeMs": 9,
              "value": -28.97994
            },
            {
              "timeMs": 18,
              "value": -51.99417
            },
            {
              "timeMs": 27,
              "value": -76.09858
            },
            {
              "timeMs": 36,
              "value": -98.01502
            },
            {
              "timeMs": 44,
              "value": -103.74888
            },
            {
              "timeMs": 52,
              "value": -107.07241
            },
            {
              "timeMs": 61,
              "value": -105.47738
            },
            {
              "timeMs": 70,
              "value": -102.7483
            },
            {
              "timeMs": 90,
              "value": -107.94516
            },
            {
              "timeMs": 115,
              "value": -97.2004
            },
            {
              "timeMs": 140,
              "value": -85.59594
            },
            {
              "timeMs": 160,
              "value": -75.53129
            },
            {
              "timeMs": 180,
              "value": -70.39601
            },
            {
              "timeMs": 290,
              "value": -70.39601
            },
            {
              "timeMs": 320,
              "value": -75.75466
            },
            {
              "timeMs": 350,
              "value": -85.01074
            },
            {
              "timeMs": 380,
              "value": -92.93801
            },
            {
              "timeMs": 410,
              "value": -93.02737
            },
            {
              "timeMs": 433,
              "value": -91.87987
            },
            {
              "timeMs": 455,
              "value": -90.81327
            },
            {
              "timeMs": 475,
              "value": -104.03212
            },
            {
              "timeMs": 490,
              "value": -109.61943
            },
            {
              "timeMs": 535,
              "value": -113.02863
            },
            {
              "timeMs": 560,
              "value": -108.46183
            },
            {
              "timeMs": 590,
              "value": -98.40952
            },
            {
              "timeMs": 620,
              "value": -88.74812
            },
            {
              "timeMs": 650,
              "value": -77.99546
            },
            {
              "timeMs": 680,
              "value": -57.07574
            },
            {
              "timeMs": 710,
              "value": -31.00311
            },
            {
              "timeMs": 760,
              "value": -13.65796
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
              "value": 3.7177
            },
            {
              "timeMs": 9,
              "value": 15.8127
            },
            {
              "timeMs": 18,
              "value": 26.47595
            },
            {
              "timeMs": 27,
              "value": 30.48918
            },
            {
              "timeMs": 36,
              "value": 24.57502
            },
            {
              "timeMs": 44,
              "value": 9.42913
            },
            {
              "timeMs": 52,
              "value": -3.97283
            },
            {
              "timeMs": 61,
              "value": -10.22728
            },
            {
              "timeMs": 70,
              "value": -12.22382
            },
            {
              "timeMs": 90,
              "value": 6.17577
            },
            {
              "timeMs": 115,
              "value": 16.38631
            },
            {
              "timeMs": 140,
              "value": 11.82278
            },
            {
              "timeMs": 160,
              "value": 6.69897
            },
            {
              "timeMs": 180,
              "value": 3.65639
            },
            {
              "timeMs": 290,
              "value": 3.65639
            },
            {
              "timeMs": 320,
              "value": 5.24648
            },
            {
              "timeMs": 350,
              "value": 9.54515
            },
            {
              "timeMs": 380,
              "value": 15.54089
            },
            {
              "timeMs": 410,
              "value": 18.25625
            },
            {
              "timeMs": 433,
              "value": 21.52761
            },
            {
              "timeMs": 455,
              "value": 29.65917
            },
            {
              "timeMs": 475,
              "value": 50.9834
            },
            {
              "timeMs": 490,
              "value": 53.34764
            },
            {
              "timeMs": 535,
              "value": 46.7825
            },
            {
              "timeMs": 560,
              "value": 40.04558
            },
            {
              "timeMs": 590,
              "value": 28.95867
            },
            {
              "timeMs": 620,
              "value": 26.73431
            },
            {
              "timeMs": 650,
              "value": 27.4237
            },
            {
              "timeMs": 680,
              "value": 26.89706
            },
            {
              "timeMs": 710,
              "value": 17.8927
            },
            {
              "timeMs": 760,
              "value": 3.7177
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
              "value": 11.80028
            },
            {
              "timeMs": 9,
              "value": 10.83661
            },
            {
              "timeMs": 18,
              "value": 8.21307
            },
            {
              "timeMs": 27,
              "value": 3.97407
            },
            {
              "timeMs": 36,
              "value": -4.82179
            },
            {
              "timeMs": 44,
              "value": -20.42399
            },
            {
              "timeMs": 52,
              "value": -40.58269
            },
            {
              "timeMs": 61,
              "value": -60.30771
            },
            {
              "timeMs": 70,
              "value": -72.43967
            },
            {
              "timeMs": 90,
              "value": -86.1502
            },
            {
              "timeMs": 115,
              "value": -104.66605
            },
            {
              "timeMs": 140,
              "value": -108.74138
            },
            {
              "timeMs": 160,
              "value": -107.70311
            },
            {
              "timeMs": 180,
              "value": -110
            },
            {
              "timeMs": 290,
              "value": -110
            },
            {
              "timeMs": 320,
              "value": -108.30521
            },
            {
              "timeMs": 350,
              "value": -109.86304
            },
            {
              "timeMs": 380,
              "value": -108.92326
            },
            {
              "timeMs": 410,
              "value": -104.89548
            },
            {
              "timeMs": 433,
              "value": -93.6273
            },
            {
              "timeMs": 455,
              "value": -80.79763
            },
            {
              "timeMs": 475,
              "value": -70.46206
            },
            {
              "timeMs": 490,
              "value": -66.26891
            },
            {
              "timeMs": 535,
              "value": -71.3664
            },
            {
              "timeMs": 560,
              "value": -45.3112
            },
            {
              "timeMs": 590,
              "value": -30.48285
            },
            {
              "timeMs": 620,
              "value": -18.86347
            },
            {
              "timeMs": 650,
              "value": -7.79281
            },
            {
              "timeMs": 680,
              "value": 1.64141
            },
            {
              "timeMs": 710,
              "value": 7.34385
            },
            {
              "timeMs": 760,
              "value": 11.80028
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
              "value": 0.01214
            },
            {
              "timeMs": 9,
              "value": 0
            },
            {
              "timeMs": 18,
              "value": -0.06449
            },
            {
              "timeMs": 27,
              "value": 0
            },
            {
              "timeMs": 36,
              "value": 0
            },
            {
              "timeMs": 44,
              "value": 0
            },
            {
              "timeMs": 52,
              "value": -0.8122
            },
            {
              "timeMs": 61,
              "value": -3.0982
            },
            {
              "timeMs": 70,
              "value": -0.65196
            },
            {
              "timeMs": 90,
              "value": -17.62227
            },
            {
              "timeMs": 115,
              "value": -23.99179
            },
            {
              "timeMs": 140,
              "value": -27.43137
            },
            {
              "timeMs": 160,
              "value": -33.47993
            },
            {
              "timeMs": 180,
              "value": -30.29668
            },
            {
              "timeMs": 290,
              "value": -30.29668
            },
            {
              "timeMs": 320,
              "value": -26.9298
            },
            {
              "timeMs": 350,
              "value": -16.03504
            },
            {
              "timeMs": 380,
              "value": -10.75387
            },
            {
              "timeMs": 410,
              "value": -7.07537
            },
            {
              "timeMs": 433,
              "value": -13.80192
            },
            {
              "timeMs": 455,
              "value": -19.10156
            },
            {
              "timeMs": 475,
              "value": -16.21336
            },
            {
              "timeMs": 490,
              "value": -14.07827
            },
            {
              "timeMs": 535,
              "value": -10.21458
            },
            {
              "timeMs": 560,
              "value": -4.58767
            },
            {
              "timeMs": 590,
              "value": -2.18465
            },
            {
              "timeMs": 620,
              "value": -1.33545
            },
            {
              "timeMs": 650,
              "value": -0.29022
            },
            {
              "timeMs": 680,
              "value": -0.08285
            },
            {
              "timeMs": 710,
              "value": -0.1602
            },
            {
              "timeMs": 760,
              "value": 0.01214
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
              "value": 8.91993
            },
            {
              "timeMs": 9,
              "value": 9.7887
            },
            {
              "timeMs": 18,
              "value": 9.81408
            },
            {
              "timeMs": 27,
              "value": 8.5645
            },
            {
              "timeMs": 36,
              "value": 5.89319
            },
            {
              "timeMs": 44,
              "value": 3.92869
            },
            {
              "timeMs": 52,
              "value": 3.4609
            },
            {
              "timeMs": 61,
              "value": 3.62939
            },
            {
              "timeMs": 70,
              "value": 15.25124
            },
            {
              "timeMs": 90,
              "value": 5.6613
            },
            {
              "timeMs": 115,
              "value": 9.13584
            },
            {
              "timeMs": 140,
              "value": 5.29074
            },
            {
              "timeMs": 160,
              "value": 1.93554
            },
            {
              "timeMs": 180,
              "value": 8.71888
            },
            {
              "timeMs": 290,
              "value": 8.71888
            },
            {
              "timeMs": 320,
              "value": -3.43725
            },
            {
              "timeMs": 350,
              "value": -5.34034
            },
            {
              "timeMs": 380,
              "value": -0.38811
            },
            {
              "timeMs": 410,
              "value": 7.48912
            },
            {
              "timeMs": 433,
              "value": 18.12197
            },
            {
              "timeMs": 455,
              "value": 29.44187
            },
            {
              "timeMs": 475,
              "value": 40.03578
            },
            {
              "timeMs": 490,
              "value": 44.04396
            },
            {
              "timeMs": 535,
              "value": 41.89755
            },
            {
              "timeMs": 560,
              "value": 31.39022
            },
            {
              "timeMs": 590,
              "value": 14.927
            },
            {
              "timeMs": 620,
              "value": 12.15321
            },
            {
              "timeMs": 650,
              "value": 10.71992
            },
            {
              "timeMs": 680,
              "value": 10.55109
            },
            {
              "timeMs": 710,
              "value": 10.4224
            },
            {
              "timeMs": 760,
              "value": 8.91993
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
              "timeMs": 9,
              "value": -0.15484
            },
            {
              "timeMs": 18,
              "value": -0.3475
            },
            {
              "timeMs": 27,
              "value": -0.62237
            },
            {
              "timeMs": 36,
              "value": -0.8626
            },
            {
              "timeMs": 44,
              "value": -0.95835
            },
            {
              "timeMs": 52,
              "value": -1.0326
            },
            {
              "timeMs": 61,
              "value": -1.10707
            },
            {
              "timeMs": 70,
              "value": -1.2017
            },
            {
              "timeMs": 90,
              "value": -2.04199
            },
            {
              "timeMs": 115,
              "value": -3.5248
            },
            {
              "timeMs": 140,
              "value": -4.75273
            },
            {
              "timeMs": 160,
              "value": -5.61537
            },
            {
              "timeMs": 180,
              "value": -5.9858
            },
            {
              "timeMs": 290,
              "value": -6
            },
            {
              "timeMs": 320,
              "value": -4.53277
            },
            {
              "timeMs": 350,
              "value": -2.1971
            },
            {
              "timeMs": 380,
              "value": -0.58385
            },
            {
              "timeMs": 410,
              "value": 1
            },
            {
              "timeMs": 433,
              "value": 2.40291
            },
            {
              "timeMs": 455,
              "value": 3.6364
            },
            {
              "timeMs": 475,
              "value": 4.63379
            },
            {
              "timeMs": 490,
              "value": 5
            },
            {
              "timeMs": 535,
              "value": 5
            },
            {
              "timeMs": 560,
              "value": 4.95901
            },
            {
              "timeMs": 590,
              "value": 4.8189
            },
            {
              "timeMs": 620,
              "value": 3.83369
            },
            {
              "timeMs": 650,
              "value": 2.428
            },
            {
              "timeMs": 680,
              "value": 1.41471
            },
            {
              "timeMs": 710,
              "value": 0.6453
            },
            {
              "timeMs": 760,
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
              "timeMs": 9,
              "value": -0.41292
            },
            {
              "timeMs": 18,
              "value": -0.9267
            },
            {
              "timeMs": 27,
              "value": -1.65965
            },
            {
              "timeMs": 36,
              "value": -2.3002
            },
            {
              "timeMs": 44,
              "value": -2.55551
            },
            {
              "timeMs": 52,
              "value": -2.7535
            },
            {
              "timeMs": 61,
              "value": -2.95206
            },
            {
              "timeMs": 70,
              "value": -3.2044
            },
            {
              "timeMs": 90,
              "value": -5.44524
            },
            {
              "timeMs": 115,
              "value": -9.3995
            },
            {
              "timeMs": 140,
              "value": -12.67836
            },
            {
              "timeMs": 160,
              "value": -14.9814
            },
            {
              "timeMs": 180,
              "value": -15.962
            },
            {
              "timeMs": 290,
              "value": -15.4101
            },
            {
              "timeMs": 320,
              "value": -11.85308
            },
            {
              "timeMs": 350,
              "value": -6.2853
            },
            {
              "timeMs": 380,
              "value": -2.40701
            },
            {
              "timeMs": 410,
              "value": 2
            },
            {
              "timeMs": 433,
              "value": 7.52011
            },
            {
              "timeMs": 455,
              "value": 13.1857
            },
            {
              "timeMs": 475,
              "value": 18.11608
            },
            {
              "timeMs": 490,
              "value": 20
            },
            {
              "timeMs": 535,
              "value": 19.4857
            },
            {
              "timeMs": 560,
              "value": 19.03919
            },
            {
              "timeMs": 590,
              "value": 18.1491
            },
            {
              "timeMs": 620,
              "value": 15.3623
            },
            {
              "timeMs": 650,
              "value": 11.4434
            },
            {
              "timeMs": 680,
              "value": 7.77338
            },
            {
              "timeMs": 710,
              "value": 4.334
            },
            {
              "timeMs": 760,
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
              "timeMs": 9,
              "value": -0.54695
            },
            {
              "timeMs": 18,
              "value": -1.2316
            },
            {
              "timeMs": 27,
              "value": -2.21339
            },
            {
              "timeMs": 36,
              "value": -3.0748
            },
            {
              "timeMs": 44,
              "value": -3.41977
            },
            {
              "timeMs": 52,
              "value": -3.688
            },
            {
              "timeMs": 61,
              "value": -3.95711
            },
            {
              "timeMs": 70,
              "value": -4.3007
            },
            {
              "timeMs": 90,
              "value": -7.42134
            },
            {
              "timeMs": 115,
              "value": -13.0416
            },
            {
              "timeMs": 140,
              "value": -17.93703
            },
            {
              "timeMs": 160,
              "value": -21.43949
            },
            {
              "timeMs": 180,
              "value": -22.9418
            },
            {
              "timeMs": 290,
              "value": -21.7822
            },
            {
              "timeMs": 320,
              "value": -18.29553
            },
            {
              "timeMs": 350,
              "value": -13.1742
            },
            {
              "timeMs": 380,
              "value": -9.81288
            },
            {
              "timeMs": 410,
              "value": -6
            },
            {
              "timeMs": 433,
              "value": -0.88
            },
            {
              "timeMs": 455,
              "value": 4.4922
            },
            {
              "timeMs": 475,
              "value": 9.19507
            },
            {
              "timeMs": 490,
              "value": 11
            },
            {
              "timeMs": 535,
              "value": 11
            },
            {
              "timeMs": 560,
              "value": 10.9211
            },
            {
              "timeMs": 590,
              "value": 10.6508
            },
            {
              "timeMs": 620,
              "value": 8.74363
            },
            {
              "timeMs": 650,
              "value": 5.9206
            },
            {
              "timeMs": 680,
              "value": 3.71249
            },
            {
              "timeMs": 710,
              "value": 1.8772
            },
            {
              "timeMs": 760,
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
              "timeMs": 9,
              "value": 0.66884
            },
            {
              "timeMs": 18,
              "value": 1.5035
            },
            {
              "timeMs": 27,
              "value": 2.69729
            },
            {
              "timeMs": 36,
              "value": 3.7426
            },
            {
              "timeMs": 44,
              "value": 4.16016
            },
            {
              "timeMs": 52,
              "value": 4.4844
            },
            {
              "timeMs": 61,
              "value": 4.8097
            },
            {
              "timeMs": 70,
              "value": 5.2241
            },
            {
              "timeMs": 90,
              "value": 8.94496
            },
            {
              "timeMs": 115,
              "value": 15.5796
            },
            {
              "timeMs": 140,
              "value": 21.22241
            },
            {
              "timeMs": 160,
              "value": 25.22357
            },
            {
              "timeMs": 180,
              "value": 26.9337
            },
            {
              "timeMs": 290,
              "value": 25.9154
            },
            {
              "timeMs": 320,
              "value": 20.80783
            },
            {
              "timeMs": 350,
              "value": 12.9939
            },
            {
              "timeMs": 380,
              "value": 7.69683
            },
            {
              "timeMs": 410,
              "value": 1.8
            },
            {
              "timeMs": 433,
              "value": -5.43593
            },
            {
              "timeMs": 455,
              "value": -12.7886
            },
            {
              "timeMs": 475,
              "value": -19.16765
            },
            {
              "timeMs": 490,
              "value": -21.6
            },
            {
              "timeMs": 535,
              "value": -21.2914
            },
            {
              "timeMs": 560,
              "value": -20.95014
            },
            {
              "timeMs": 590,
              "value": -20.1713
            },
            {
              "timeMs": 620,
              "value": -16.7623
            },
            {
              "timeMs": 650,
              "value": -11.8752
            },
            {
              "timeMs": 680,
              "value": -7.74138
            },
            {
              "timeMs": 710,
              "value": -4.1139
            },
            {
              "timeMs": 760,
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
              "timeMs": 9,
              "value": 0.15484
            },
            {
              "timeMs": 18,
              "value": 0.3475
            },
            {
              "timeMs": 27,
              "value": 0.62237
            },
            {
              "timeMs": 36,
              "value": 0.8626
            },
            {
              "timeMs": 44,
              "value": 0.95835
            },
            {
              "timeMs": 52,
              "value": 1.0326
            },
            {
              "timeMs": 61,
              "value": 1.10707
            },
            {
              "timeMs": 70,
              "value": 1.2017
            },
            {
              "timeMs": 90,
              "value": 2.04199
            },
            {
              "timeMs": 115,
              "value": 3.5248
            },
            {
              "timeMs": 140,
              "value": 4.75273
            },
            {
              "timeMs": 160,
              "value": 5.61537
            },
            {
              "timeMs": 180,
              "value": 5.9858
            },
            {
              "timeMs": 290,
              "value": 6
            },
            {
              "timeMs": 320,
              "value": 4.53277
            },
            {
              "timeMs": 350,
              "value": 2.1971
            },
            {
              "timeMs": 380,
              "value": 0.58385
            },
            {
              "timeMs": 410,
              "value": -1
            },
            {
              "timeMs": 433,
              "value": -2.40291
            },
            {
              "timeMs": 455,
              "value": -3.6364
            },
            {
              "timeMs": 475,
              "value": -4.63379
            },
            {
              "timeMs": 490,
              "value": -5
            },
            {
              "timeMs": 535,
              "value": -5
            },
            {
              "timeMs": 560,
              "value": -4.95901
            },
            {
              "timeMs": 590,
              "value": -4.8189
            },
            {
              "timeMs": 620,
              "value": -3.83369
            },
            {
              "timeMs": 650,
              "value": -2.428
            },
            {
              "timeMs": 680,
              "value": -1.41471
            },
            {
              "timeMs": 710,
              "value": -0.6453
            },
            {
              "timeMs": 760,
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
              "timeMs": 9,
              "value": 0.15484
            },
            {
              "timeMs": 18,
              "value": 0.3475
            },
            {
              "timeMs": 27,
              "value": 0.62237
            },
            {
              "timeMs": 36,
              "value": 0.8626
            },
            {
              "timeMs": 44,
              "value": 0.95835
            },
            {
              "timeMs": 52,
              "value": 1.0326
            },
            {
              "timeMs": 61,
              "value": 1.10707
            },
            {
              "timeMs": 70,
              "value": 1.2017
            },
            {
              "timeMs": 90,
              "value": 2.04199
            },
            {
              "timeMs": 115,
              "value": 3.5248
            },
            {
              "timeMs": 140,
              "value": 4.75273
            },
            {
              "timeMs": 160,
              "value": 5.61537
            },
            {
              "timeMs": 180,
              "value": 5.9858
            },
            {
              "timeMs": 290,
              "value": 6
            },
            {
              "timeMs": 320,
              "value": 4.53277
            },
            {
              "timeMs": 350,
              "value": 2.1971
            },
            {
              "timeMs": 380,
              "value": 0.58385
            },
            {
              "timeMs": 410,
              "value": -1
            },
            {
              "timeMs": 433,
              "value": -2.40291
            },
            {
              "timeMs": 455,
              "value": -3.6364
            },
            {
              "timeMs": 475,
              "value": -4.63379
            },
            {
              "timeMs": 490,
              "value": -5
            },
            {
              "timeMs": 535,
              "value": -5
            },
            {
              "timeMs": 560,
              "value": -4.95901
            },
            {
              "timeMs": 590,
              "value": -4.8189
            },
            {
              "timeMs": 620,
              "value": -3.83369
            },
            {
              "timeMs": 650,
              "value": -2.428
            },
            {
              "timeMs": 680,
              "value": -1.41471
            },
            {
              "timeMs": 710,
              "value": -0.6453
            },
            {
              "timeMs": 760,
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
              "timeMs": 9,
              "value": 31.35221
            },
            {
              "timeMs": 18,
              "value": 34.33507
            },
            {
              "timeMs": 27,
              "value": 28.96423
            },
            {
              "timeMs": 36,
              "value": 29.19072
            },
            {
              "timeMs": 44,
              "value": 28.19307
            },
            {
              "timeMs": 52,
              "value": 26.40406
            },
            {
              "timeMs": 61,
              "value": 25.268
            },
            {
              "timeMs": 70,
              "value": 24.63061
            },
            {
              "timeMs": 90,
              "value": 19.44847
            },
            {
              "timeMs": 115,
              "value": 2.39539
            },
            {
              "timeMs": 140,
              "value": -15.44952
            },
            {
              "timeMs": 160,
              "value": -28.95658
            },
            {
              "timeMs": 180,
              "value": -35
            },
            {
              "timeMs": 290,
              "value": -35
            },
            {
              "timeMs": 320,
              "value": -28.13893
            },
            {
              "timeMs": 350,
              "value": -15.19979
            },
            {
              "timeMs": 380,
              "value": 0.00576
            },
            {
              "timeMs": 410,
              "value": 15.79801
            },
            {
              "timeMs": 433,
              "value": 21.98887
            },
            {
              "timeMs": 455,
              "value": 20.11427
            },
            {
              "timeMs": 475,
              "value": 15.60832
            },
            {
              "timeMs": 490,
              "value": 14.33341
            },
            {
              "timeMs": 535,
              "value": 15.38865
            },
            {
              "timeMs": 560,
              "value": 20.83291
            },
            {
              "timeMs": 590,
              "value": 30.22816
            },
            {
              "timeMs": 620,
              "value": 32.60484
            },
            {
              "timeMs": 650,
              "value": 33.26926
            },
            {
              "timeMs": 680,
              "value": 30.34475
            },
            {
              "timeMs": 710,
              "value": 28.24107
            },
            {
              "timeMs": 760,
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
              "timeMs": 9,
              "value": -35
            },
            {
              "timeMs": 18,
              "value": -35
            },
            {
              "timeMs": 27,
              "value": -35
            },
            {
              "timeMs": 36,
              "value": -35
            },
            {
              "timeMs": 44,
              "value": -35
            },
            {
              "timeMs": 52,
              "value": -35
            },
            {
              "timeMs": 61,
              "value": -35
            },
            {
              "timeMs": 70,
              "value": -35
            },
            {
              "timeMs": 90,
              "value": -31.11058
            },
            {
              "timeMs": 115,
              "value": -28.37772
            },
            {
              "timeMs": 140,
              "value": -30.30652
            },
            {
              "timeMs": 160,
              "value": -32.52784
            },
            {
              "timeMs": 180,
              "value": -35
            },
            {
              "timeMs": 290,
              "value": -35
            },
            {
              "timeMs": 320,
              "value": -32.75652
            },
            {
              "timeMs": 350,
              "value": -30.94204
            },
            {
              "timeMs": 380,
              "value": -28.72196
            },
            {
              "timeMs": 410,
              "value": -24.7665
            },
            {
              "timeMs": 433,
              "value": -19.51675
            },
            {
              "timeMs": 455,
              "value": -14.1419
            },
            {
              "timeMs": 475,
              "value": -8.1982
            },
            {
              "timeMs": 490,
              "value": -5.10576
            },
            {
              "timeMs": 535,
              "value": -1.41765
            },
            {
              "timeMs": 560,
              "value": -29.35385
            },
            {
              "timeMs": 590,
              "value": -35
            },
            {
              "timeMs": 620,
              "value": -35
            },
            {
              "timeMs": 650,
              "value": -35
            },
            {
              "timeMs": 680,
              "value": -35
            },
            {
              "timeMs": 710,
              "value": -35
            },
            {
              "timeMs": 760,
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
              "value": -4.87244
            },
            {
              "timeMs": 9,
              "value": -17.65371
            },
            {
              "timeMs": 18,
              "value": -20.99081
            },
            {
              "timeMs": 27,
              "value": -15.71347
            },
            {
              "timeMs": 36,
              "value": 0
            },
            {
              "timeMs": 44,
              "value": 0
            },
            {
              "timeMs": 52,
              "value": 0
            },
            {
              "timeMs": 61,
              "value": -2.40221
            },
            {
              "timeMs": 70,
              "value": -2.77644
            },
            {
              "timeMs": 90,
              "value": -14.12419
            },
            {
              "timeMs": 115,
              "value": -13.28598
            },
            {
              "timeMs": 140,
              "value": -8.15272
            },
            {
              "timeMs": 160,
              "value": -3.4927
            },
            {
              "timeMs": 180,
              "value": 0
            },
            {
              "timeMs": 290,
              "value": 0
            },
            {
              "timeMs": 320,
              "value": 0
            },
            {
              "timeMs": 350,
              "value": -3.44713
            },
            {
              "timeMs": 380,
              "value": -19.34307
            },
            {
              "timeMs": 410,
              "value": -36.48959
            },
            {
              "timeMs": 433,
              "value": -50.98588
            },
            {
              "timeMs": 455,
              "value": -61.35922
            },
            {
              "timeMs": 475,
              "value": -52.73397
            },
            {
              "timeMs": 490,
              "value": -29.34928
            },
            {
              "timeMs": 535,
              "value": -1.3807
            },
            {
              "timeMs": 560,
              "value": -0.00001
            },
            {
              "timeMs": 590,
              "value": 0
            },
            {
              "timeMs": 620,
              "value": -0.751
            },
            {
              "timeMs": 650,
              "value": -3.74537
            },
            {
              "timeMs": 680,
              "value": -22.02171
            },
            {
              "timeMs": 710,
              "value": -26.77025
            },
            {
              "timeMs": 760,
              "value": -4.87244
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
              "value": 0
            },
            {
              "timeMs": 9,
              "value": 12.51773
            },
            {
              "timeMs": 18,
              "value": 27.19777
            },
            {
              "timeMs": 27,
              "value": 50.87823
            },
            {
              "timeMs": 36,
              "value": 76.66614
            },
            {
              "timeMs": 44,
              "value": 84.70072
            },
            {
              "timeMs": 52,
              "value": 60.76118
            },
            {
              "timeMs": 61,
              "value": 34.01276
            },
            {
              "timeMs": 70,
              "value": 0
            },
            {
              "timeMs": 90,
              "value": 7.96491
            },
            {
              "timeMs": 115,
              "value": 28.22053
            },
            {
              "timeMs": 140,
              "value": 15.65673
            },
            {
              "timeMs": 160,
              "value": 3.46527
            },
            {
              "timeMs": 180,
              "value": 0
            },
            {
              "timeMs": 290,
              "value": 0
            },
            {
              "timeMs": 320,
              "value": 10.92094
            },
            {
              "timeMs": 350,
              "value": 31.5769
            },
            {
              "timeMs": 380,
              "value": 43.64167
            },
            {
              "timeMs": 410,
              "value": 64.62217
            },
            {
              "timeMs": 433,
              "value": 78.70952
            },
            {
              "timeMs": 455,
              "value": 93.06845
            },
            {
              "timeMs": 475,
              "value": 93.76785
            },
            {
              "timeMs": 490,
              "value": 88.33034
            },
            {
              "timeMs": 535,
              "value": 87.97846
            },
            {
              "timeMs": 560,
              "value": 69.21984
            },
            {
              "timeMs": 590,
              "value": 56.17555
            },
            {
              "timeMs": 620,
              "value": 56.36011
            },
            {
              "timeMs": 650,
              "value": 54.86456
            },
            {
              "timeMs": 680,
              "value": 43.58852
            },
            {
              "timeMs": 710,
              "value": 22.99578
            },
            {
              "timeMs": 760,
              "value": 0
            }
          ]
        }
      ],
      "events": [
        {
          "timeMs": 490,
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
          "timeMs": 18,
          "value": 7
        },
        {
          "timeMs": 36,
          "value": 17
        },
        {
          "timeMs": 52,
          "value": 29
        },
        {
          "timeMs": 70,
          "value": 40
        },
        {
          "timeMs": 115,
          "value": 85
        },
        {
          "timeMs": 180,
          "value": 115
        },
        {
          "timeMs": 290,
          "value": 115
        },
        {
          "timeMs": 350,
          "value": 121
        },
        {
          "timeMs": 410,
          "value": 130
        },
        {
          "timeMs": 455,
          "value": 134
        },
        {
          "timeMs": 490,
          "value": 128
        },
        {
          "timeMs": 535,
          "value": 128
        },
        {
          "timeMs": 590,
          "value": 92
        },
        {
          "timeMs": 650,
          "value": 52
        },
        {
          "timeMs": 710,
          "value": 12
        },
        {
          "timeMs": 760,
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
