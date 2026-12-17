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
      "name": "裂山 · 双手重砸",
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
              "value": 12.3948
            },
            {
              "timeMs": 10,
              "value": 14.4747
            },
            {
              "timeMs": 20,
              "value": 16.4723
            },
            {
              "timeMs": 30,
              "value": 18.4018
            },
            {
              "timeMs": 40,
              "value": 20.2721
            },
            {
              "timeMs": 50,
              "value": 22.0905
            },
            {
              "timeMs": 60,
              "value": 23.8632
            },
            {
              "timeMs": 70,
              "value": 25.5958
            },
            {
              "timeMs": 80,
              "value": 27.2927
            },
            {
              "timeMs": 90,
              "value": 28.9579
            },
            {
              "timeMs": 100,
              "value": 30.5948
            },
            {
              "timeMs": 110,
              "value": 32.2065
            },
            {
              "timeMs": 120,
              "value": 33.7956
            },
            {
              "timeMs": 130,
              "value": 35.3646
            },
            {
              "timeMs": 140,
              "value": 36.9156
            },
            {
              "timeMs": 150,
              "value": 38.4507
            },
            {
              "timeMs": 160,
              "value": 39.972
            },
            {
              "timeMs": 170,
              "value": 41.4823
            },
            {
              "timeMs": 180,
              "value": 42.9937
            },
            {
              "timeMs": 190,
              "value": 45.1078
            },
            {
              "timeMs": 200,
              "value": 48.7142
            },
            {
              "timeMs": 210,
              "value": 52.9844
            },
            {
              "timeMs": 220,
              "value": 57.8488
            },
            {
              "timeMs": 230,
              "value": 63.4495
            },
            {
              "timeMs": 240,
              "value": 69.9399
            },
            {
              "timeMs": 250,
              "value": 77.5257
            },
            {
              "timeMs": 260,
              "value": 86.4504
            },
            {
              "timeMs": 270,
              "value": 96.8816
            },
            {
              "timeMs": 280,
              "value": 108.6515
            },
            {
              "timeMs": 290,
              "value": 120.9889
            },
            {
              "timeMs": 300,
              "value": 132.6592
            },
            {
              "timeMs": 310,
              "value": 142.5918
            },
            {
              "timeMs": 320,
              "value": 150.3449
            },
            {
              "timeMs": 330,
              "value": 156.0287
            },
            {
              "timeMs": 340,
              "value": 160.0083
            },
            {
              "timeMs": 350,
              "value": 162.6887
            },
            {
              "timeMs": 360,
              "value": 164.4235
            },
            {
              "timeMs": 370,
              "value": 165.4901
            },
            {
              "timeMs": 380,
              "value": 166.0877
            },
            {
              "timeMs": 390,
              "value": 166.4699
            },
            {
              "timeMs": 400,
              "value": 166.7957
            },
            {
              "timeMs": 410,
              "value": 167.0657
            },
            {
              "timeMs": 420,
              "value": 167.2811
            },
            {
              "timeMs": 430,
              "value": 167.4446
            },
            {
              "timeMs": 440,
              "value": 167.5595
            },
            {
              "timeMs": 450,
              "value": 167.6283
            },
            {
              "timeMs": 460,
              "value": 167.6512
            },
            {
              "timeMs": 470,
              "value": 167.4135
            },
            {
              "timeMs": 480,
              "value": 166.3698
            },
            {
              "timeMs": 490,
              "value": 163.5317
            },
            {
              "timeMs": 500,
              "value": 157.3037
            },
            {
              "timeMs": 510,
              "value": 145.6736
            },
            {
              "timeMs": 520,
              "value": 127.6481
            },
            {
              "timeMs": 530,
              "value": 106.4178
            },
            {
              "timeMs": 540,
              "value": 87.8996
            },
            {
              "timeMs": 550,
              "value": 74.3681
            },
            {
              "timeMs": 560,
              "value": 64.9973
            },
            {
              "timeMs": 570,
              "value": 57.3532
            },
            {
              "timeMs": 580,
              "value": 49.8724
            },
            {
              "timeMs": 590,
              "value": 42.7339
            },
            {
              "timeMs": 600,
              "value": 36.4162
            },
            {
              "timeMs": 610,
              "value": 32.3512
            },
            {
              "timeMs": 620,
              "value": 29.1816
            },
            {
              "timeMs": 630,
              "value": 26.4069
            },
            {
              "timeMs": 640,
              "value": 24.1691
            },
            {
              "timeMs": 650,
              "value": 22.6385
            },
            {
              "timeMs": 660,
              "value": 21.9896
            },
            {
              "timeMs": 670,
              "value": 21.899
            },
            {
              "timeMs": 680,
              "value": 21.9032
            },
            {
              "timeMs": 690,
              "value": 21.9681
            },
            {
              "timeMs": 700,
              "value": 22.0589
            },
            {
              "timeMs": 710,
              "value": 22.1411
            },
            {
              "timeMs": 720,
              "value": 22.1799
            },
            {
              "timeMs": 730,
              "value": 22.1731
            },
            {
              "timeMs": 740,
              "value": 22.1422
            },
            {
              "timeMs": 750,
              "value": 22.0876
            },
            {
              "timeMs": 760,
              "value": 22.0098
            },
            {
              "timeMs": 770,
              "value": 21.9087
            },
            {
              "timeMs": 780,
              "value": 21.784
            },
            {
              "timeMs": 790,
              "value": 21.635
            },
            {
              "timeMs": 800,
              "value": 21.4611
            },
            {
              "timeMs": 810,
              "value": 21.261
            },
            {
              "timeMs": 820,
              "value": 21.036
            },
            {
              "timeMs": 830,
              "value": 21.1552
            },
            {
              "timeMs": 840,
              "value": 21.6927
            },
            {
              "timeMs": 850,
              "value": 21.9194
            },
            {
              "timeMs": 860,
              "value": 21.9631
            },
            {
              "timeMs": 870,
              "value": 21.9303
            },
            {
              "timeMs": 880,
              "value": 21.8498
            },
            {
              "timeMs": 890,
              "value": 21.7263
            },
            {
              "timeMs": 900,
              "value": 21.5587
            },
            {
              "timeMs": 910,
              "value": 21.3447
            },
            {
              "timeMs": 920,
              "value": 21.0813
            },
            {
              "timeMs": 930,
              "value": 20.7653
            },
            {
              "timeMs": 940,
              "value": 20.393
            },
            {
              "timeMs": 950,
              "value": 19.9605
            },
            {
              "timeMs": 960,
              "value": 19.4636
            },
            {
              "timeMs": 970,
              "value": 18.8976
            },
            {
              "timeMs": 980,
              "value": 18.2573
            },
            {
              "timeMs": 990,
              "value": 17.5373
            },
            {
              "timeMs": 1000,
              "value": 16.7323
            },
            {
              "timeMs": 1010,
              "value": 15.8381
            },
            {
              "timeMs": 1020,
              "value": 14.8558
            },
            {
              "timeMs": 1030,
              "value": 13.8052
            },
            {
              "timeMs": 1040,
              "value": 12.3948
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
              "value": -73.8994
            },
            {
              "timeMs": 10,
              "value": -77.3208
            },
            {
              "timeMs": 20,
              "value": -80.598
            },
            {
              "timeMs": 30,
              "value": -83.7362
            },
            {
              "timeMs": 40,
              "value": -86.7476
            },
            {
              "timeMs": 50,
              "value": -89.6421
            },
            {
              "timeMs": 60,
              "value": -92.428
            },
            {
              "timeMs": 70,
              "value": -95.1124
            },
            {
              "timeMs": 80,
              "value": -97.7015
            },
            {
              "timeMs": 90,
              "value": -100.2007
            },
            {
              "timeMs": 100,
              "value": -102.6146
            },
            {
              "timeMs": 110,
              "value": -104.9474
            },
            {
              "timeMs": 120,
              "value": -107.2028
            },
            {
              "timeMs": 130,
              "value": -109.3842
            },
            {
              "timeMs": 140,
              "value": -111.4943
            },
            {
              "timeMs": 150,
              "value": -113.5359
            },
            {
              "timeMs": 160,
              "value": -115.5113
            },
            {
              "timeMs": 170,
              "value": -117.4237
            },
            {
              "timeMs": 180,
              "value": -119.2892
            },
            {
              "timeMs": 190,
              "value": -121.986
            },
            {
              "timeMs": 200,
              "value": -126.546
            },
            {
              "timeMs": 210,
              "value": -131.6418
            },
            {
              "timeMs": 220,
              "value": -136.9824
            },
            {
              "timeMs": 230,
              "value": -142.4409
            },
            {
              "timeMs": 240,
              "value": -147.8002
            },
            {
              "timeMs": 250,
              "value": -152.7826
            },
            {
              "timeMs": 260,
              "value": -157.0442
            },
            {
              "timeMs": 270,
              "value": -160.1799
            },
            {
              "timeMs": 280,
              "value": -161.7959
            },
            {
              "timeMs": 290,
              "value": -161.6727
            },
            {
              "timeMs": 300,
              "value": -159.9109
            },
            {
              "timeMs": 310,
              "value": -156.8871
            },
            {
              "timeMs": 320,
              "value": -153.0716
            },
            {
              "timeMs": 330,
              "value": -148.8915
            },
            {
              "timeMs": 340,
              "value": -144.6951
            },
            {
              "timeMs": 350,
              "value": -140.7659
            },
            {
              "timeMs": 360,
              "value": -137.3443
            },
            {
              "timeMs": 370,
              "value": -134.642
            },
            {
              "timeMs": 380,
              "value": -132.8484
            },
            {
              "timeMs": 390,
              "value": -131.5839
            },
            {
              "timeMs": 400,
              "value": -130.3719
            },
            {
              "timeMs": 410,
              "value": -129.2414
            },
            {
              "timeMs": 420,
              "value": -128.2299
            },
            {
              "timeMs": 430,
              "value": -127.3761
            },
            {
              "timeMs": 440,
              "value": -126.7189
            },
            {
              "timeMs": 450,
              "value": -126.2971
            },
            {
              "timeMs": 460,
              "value": -126.1483
            },
            {
              "timeMs": 470,
              "value": -128.0766
            },
            {
              "timeMs": 480,
              "value": -133.2808
            },
            {
              "timeMs": 490,
              "value": -140.6944
            },
            {
              "timeMs": 500,
              "value": -149.0612
            },
            {
              "timeMs": 510,
              "value": -156.8934
            },
            {
              "timeMs": 520,
              "value": -162.2689
            },
            {
              "timeMs": 530,
              "value": -163.3037
            },
            {
              "timeMs": 540,
              "value": -159.9298
            },
            {
              "timeMs": 550,
              "value": -154.1244
            },
            {
              "timeMs": 560,
              "value": -148.0926
            },
            {
              "timeMs": 570,
              "value": -142.0475
            },
            {
              "timeMs": 580,
              "value": -135.0786
            },
            {
              "timeMs": 590,
              "value": -127.3972
            },
            {
              "timeMs": 600,
              "value": -119.8372
            },
            {
              "timeMs": 610,
              "value": -115.0378
            },
            {
              "timeMs": 620,
              "value": -111.322
            },
            {
              "timeMs": 630,
              "value": -107.8965
            },
            {
              "timeMs": 640,
              "value": -105.0013
            },
            {
              "timeMs": 650,
              "value": -102.9407
            },
            {
              "timeMs": 660,
              "value": -102.0163
            },
            {
              "timeMs": 670,
              "value": -101.7621
            },
            {
              "timeMs": 680,
              "value": -101.5197
            },
            {
              "timeMs": 690,
              "value": -101.2762
            },
            {
              "timeMs": 700,
              "value": -101.0193
            },
            {
              "timeMs": 710,
              "value": -100.7369
            },
            {
              "timeMs": 720,
              "value": -100.4172
            },
            {
              "timeMs": 730,
              "value": -100.0401
            },
            {
              "timeMs": 740,
              "value": -99.5974
            },
            {
              "timeMs": 750,
              "value": -99.0963
            },
            {
              "timeMs": 760,
              "value": -98.544
            },
            {
              "timeMs": 770,
              "value": -97.9486
            },
            {
              "timeMs": 780,
              "value": -97.3182
            },
            {
              "timeMs": 790,
              "value": -96.6622
            },
            {
              "timeMs": 800,
              "value": -95.9901
            },
            {
              "timeMs": 810,
              "value": -95.3127
            },
            {
              "timeMs": 820,
              "value": -94.6446
            },
            {
              "timeMs": 830,
              "value": -94.6579
            },
            {
              "timeMs": 840,
              "value": -95.5346
            },
            {
              "timeMs": 850,
              "value": -95.8969
            },
            {
              "timeMs": 860,
              "value": -95.9104
            },
            {
              "timeMs": 870,
              "value": -95.7706
            },
            {
              "timeMs": 880,
              "value": -95.5307
            },
            {
              "timeMs": 890,
              "value": -95.1987
            },
            {
              "timeMs": 900,
              "value": -94.7714
            },
            {
              "timeMs": 910,
              "value": -94.2433
            },
            {
              "timeMs": 920,
              "value": -93.608
            },
            {
              "timeMs": 930,
              "value": -92.858
            },
            {
              "timeMs": 940,
              "value": -91.9856
            },
            {
              "timeMs": 950,
              "value": -90.9821
            },
            {
              "timeMs": 960,
              "value": -89.8378
            },
            {
              "timeMs": 970,
              "value": -88.5426
            },
            {
              "timeMs": 980,
              "value": -87.085
            },
            {
              "timeMs": 990,
              "value": -85.4528
            },
            {
              "timeMs": 1000,
              "value": -83.6337
            },
            {
              "timeMs": 1010,
              "value": -81.6174
            },
            {
              "timeMs": 1020,
              "value": -79.4033
            },
            {
              "timeMs": 1030,
              "value": -77.0268
            },
            {
              "timeMs": 1040,
              "value": -73.8994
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
              "value": 20.8448
            },
            {
              "timeMs": 10,
              "value": 20.6638
            },
            {
              "timeMs": 20,
              "value": 20.4235
            },
            {
              "timeMs": 30,
              "value": 20.1148
            },
            {
              "timeMs": 40,
              "value": 19.7411
            },
            {
              "timeMs": 50,
              "value": 19.305
            },
            {
              "timeMs": 60,
              "value": 18.8085
            },
            {
              "timeMs": 70,
              "value": 18.2534
            },
            {
              "timeMs": 80,
              "value": 17.6412
            },
            {
              "timeMs": 90,
              "value": 16.9735
            },
            {
              "timeMs": 100,
              "value": 16.2515
            },
            {
              "timeMs": 110,
              "value": 15.4764
            },
            {
              "timeMs": 120,
              "value": 14.6492
            },
            {
              "timeMs": 130,
              "value": 13.7709
            },
            {
              "timeMs": 140,
              "value": 12.8421
            },
            {
              "timeMs": 150,
              "value": 11.8635
            },
            {
              "timeMs": 160,
              "value": 10.8353
            },
            {
              "timeMs": 170,
              "value": 9.758
            },
            {
              "timeMs": 180,
              "value": 8.6357
            },
            {
              "timeMs": 190,
              "value": 7.6769
            },
            {
              "timeMs": 200,
              "value": 6.9705
            },
            {
              "timeMs": 210,
              "value": 6.0388
            },
            {
              "timeMs": 220,
              "value": 4.6818
            },
            {
              "timeMs": 230,
              "value": 2.6518
            },
            {
              "timeMs": 240,
              "value": -0.4001
            },
            {
              "timeMs": 250,
              "value": -4.936
            },
            {
              "timeMs": 260,
              "value": -11.522
            },
            {
              "timeMs": 270,
              "value": -20.7095
            },
            {
              "timeMs": 280,
              "value": -32.703
            },
            {
              "timeMs": 290,
              "value": -46.9293
            },
            {
              "timeMs": 300,
              "value": -62.0321
            },
            {
              "timeMs": 310,
              "value": -76.5428
            },
            {
              "timeMs": 320,
              "value": -89.5276
            },
            {
              "timeMs": 330,
              "value": -100.6486
            },
            {
              "timeMs": 340,
              "value": -109.901
            },
            {
              "timeMs": 350,
              "value": -117.385
            },
            {
              "timeMs": 360,
              "value": -123.1926
            },
            {
              "timeMs": 370,
              "value": -127.3677
            },
            {
              "timeMs": 380,
              "value": -129.8991
            },
            {
              "timeMs": 390,
              "value": -131.4837
            },
            {
              "timeMs": 400,
              "value": -132.844
            },
            {
              "timeMs": 410,
              "value": -133.9646
            },
            {
              "timeMs": 420,
              "value": -134.8222
            },
            {
              "timeMs": 430,
              "value": -135.3938
            },
            {
              "timeMs": 440,
              "value": -135.6567
            },
            {
              "timeMs": 450,
              "value": -135.5878
            },
            {
              "timeMs": 460,
              "value": -135.1628
            },
            {
              "timeMs": 470,
              "value": -132.155
            },
            {
              "timeMs": 480,
              "value": -124.6498
            },
            {
              "timeMs": 490,
              "value": -112.7926
            },
            {
              "timeMs": 500,
              "value": -96.312
            },
            {
              "timeMs": 510,
              "value": -74.7513
            },
            {
              "timeMs": 520,
              "value": -49.1071
            },
            {
              "timeMs": 530,
              "value": -24.5214
            },
            {
              "timeMs": 540,
              "value": -7.0472
            },
            {
              "timeMs": 550,
              "value": 2.9507
            },
            {
              "timeMs": 560,
              "value": 8.4355
            },
            {
              "timeMs": 570,
              "value": 12.3199
            },
            {
              "timeMs": 580,
              "value": 15.4757
            },
            {
              "timeMs": 590,
              "value": 17.798
            },
            {
              "timeMs": 600,
              "value": 19.5048
            },
            {
              "timeMs": 610,
              "value": 21.6656
            },
            {
              "timeMs": 620,
              "value": 23.8236
            },
            {
              "timeMs": 630,
              "value": 25.5484
            },
            {
              "timeMs": 640,
              "value": 26.8008
            },
            {
              "timeMs": 650,
              "value": 27.577
            },
            {
              "timeMs": 660,
              "value": 27.8669
            },
            {
              "timeMs": 670,
              "value": 27.8275
            },
            {
              "timeMs": 680,
              "value": 27.6663
            },
            {
              "timeMs": 690,
              "value": 27.4214
            },
            {
              "timeMs": 700,
              "value": 27.1321
            },
            {
              "timeMs": 710,
              "value": 26.8374
            },
            {
              "timeMs": 720,
              "value": 26.5775
            },
            {
              "timeMs": 730,
              "value": 26.3426
            },
            {
              "timeMs": 740,
              "value": 26.0983
            },
            {
              "timeMs": 750,
              "value": 25.8476
            },
            {
              "timeMs": 760,
              "value": 25.5944
            },
            {
              "timeMs": 770,
              "value": 25.3431
            },
            {
              "timeMs": 780,
              "value": 25.0993
            },
            {
              "timeMs": 790,
              "value": 24.8692
            },
            {
              "timeMs": 800,
              "value": 24.6601
            },
            {
              "timeMs": 810,
              "value": 24.4803
            },
            {
              "timeMs": 820,
              "value": 24.3402
            },
            {
              "timeMs": 830,
              "value": 24.5393
            },
            {
              "timeMs": 840,
              "value": 25.1822
            },
            {
              "timeMs": 850,
              "value": 25.6247
            },
            {
              "timeMs": 860,
              "value": 25.9117
            },
            {
              "timeMs": 870,
              "value": 26.132
            },
            {
              "timeMs": 880,
              "value": 26.31
            },
            {
              "timeMs": 890,
              "value": 26.4487
            },
            {
              "timeMs": 900,
              "value": 26.5462
            },
            {
              "timeMs": 910,
              "value": 26.5993
            },
            {
              "timeMs": 920,
              "value": 26.6042
            },
            {
              "timeMs": 930,
              "value": 26.557
            },
            {
              "timeMs": 940,
              "value": 26.4532
            },
            {
              "timeMs": 950,
              "value": 26.2879
            },
            {
              "timeMs": 960,
              "value": 26.056
            },
            {
              "timeMs": 970,
              "value": 25.7517
            },
            {
              "timeMs": 980,
              "value": 25.3686
            },
            {
              "timeMs": 990,
              "value": 24.9
            },
            {
              "timeMs": 1000,
              "value": 24.3388
            },
            {
              "timeMs": 1010,
              "value": 23.6787
            },
            {
              "timeMs": 1020,
              "value": 22.9181
            },
            {
              "timeMs": 1030,
              "value": 22.0725
            },
            {
              "timeMs": 1040,
              "value": 20.8448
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
              "value": -27.5401
            },
            {
              "timeMs": 10,
              "value": -27.4685
            },
            {
              "timeMs": 20,
              "value": -27.2877
            },
            {
              "timeMs": 30,
              "value": -27.1237
            },
            {
              "timeMs": 40,
              "value": -27.0058
            },
            {
              "timeMs": 50,
              "value": -26.9325
            },
            {
              "timeMs": 60,
              "value": -26.8976
            },
            {
              "timeMs": 70,
              "value": -26.8994
            },
            {
              "timeMs": 80,
              "value": -26.9323
            },
            {
              "timeMs": 90,
              "value": -26.9967
            },
            {
              "timeMs": 100,
              "value": -27.0903
            },
            {
              "timeMs": 110,
              "value": -27.211
            },
            {
              "timeMs": 120,
              "value": -27.3567
            },
            {
              "timeMs": 130,
              "value": -27.5253
            },
            {
              "timeMs": 140,
              "value": -27.7129
            },
            {
              "timeMs": 150,
              "value": -27.9121
            },
            {
              "timeMs": 160,
              "value": -28.1049
            },
            {
              "timeMs": 170,
              "value": -28.2328
            },
            {
              "timeMs": 180,
              "value": -27.9551
            },
            {
              "timeMs": 190,
              "value": -23.3388
            },
            {
              "timeMs": 200,
              "value": -17.489
            },
            {
              "timeMs": 210,
              "value": -13.1846
            },
            {
              "timeMs": 220,
              "value": -9.6518
            },
            {
              "timeMs": 230,
              "value": -6.5855
            },
            {
              "timeMs": 240,
              "value": -3.9364
            },
            {
              "timeMs": 250,
              "value": -1.7163
            },
            {
              "timeMs": 260,
              "value": 0.0436
            },
            {
              "timeMs": 270,
              "value": 1.3091
            },
            {
              "timeMs": 280,
              "value": 2.0542
            },
            {
              "timeMs": 290,
              "value": 2.261
            },
            {
              "timeMs": 300,
              "value": 1.9028
            },
            {
              "timeMs": 310,
              "value": 0.9523
            },
            {
              "timeMs": 320,
              "value": -0.5774
            },
            {
              "timeMs": 330,
              "value": -2.609
            },
            {
              "timeMs": 340,
              "value": -4.9988
            },
            {
              "timeMs": 350,
              "value": -7.5418
            },
            {
              "timeMs": 360,
              "value": -9.9833
            },
            {
              "timeMs": 370,
              "value": -12.0419
            },
            {
              "timeMs": 380,
              "value": -13.4395
            },
            {
              "timeMs": 390,
              "value": -14.3928
            },
            {
              "timeMs": 400,
              "value": -15.2867
            },
            {
              "timeMs": 410,
              "value": -16.1125
            },
            {
              "timeMs": 420,
              "value": -16.848
            },
            {
              "timeMs": 430,
              "value": -17.4618
            },
            {
              "timeMs": 440,
              "value": -17.9129
            },
            {
              "timeMs": 450,
              "value": -18.1514
            },
            {
              "timeMs": 460,
              "value": -18.1195
            },
            {
              "timeMs": 470,
              "value": -15.865
            },
            {
              "timeMs": 480,
              "value": -10.4212
            },
            {
              "timeMs": 490,
              "value": -3.8918
            },
            {
              "timeMs": 500,
              "value": 1.6172
            },
            {
              "timeMs": 510,
              "value": 4.975
            },
            {
              "timeMs": 520,
              "value": 6.0988
            },
            {
              "timeMs": 530,
              "value": 5.3558
            },
            {
              "timeMs": 540,
              "value": 3.1214
            },
            {
              "timeMs": 550,
              "value": 0.0057
            },
            {
              "timeMs": 560,
              "value": -3.23
            },
            {
              "timeMs": 570,
              "value": -6.6497
            },
            {
              "timeMs": 580,
              "value": -11.0245
            },
            {
              "timeMs": 590,
              "value": -16.7829
            },
            {
              "timeMs": 600,
              "value": -24.7733
            },
            {
              "timeMs": 610,
              "value": -30.3144
            },
            {
              "timeMs": 620,
              "value": -31.5079
            },
            {
              "timeMs": 630,
              "value": -31.7732
            },
            {
              "timeMs": 640,
              "value": -31.9362
            },
            {
              "timeMs": 650,
              "value": -32.0566
            },
            {
              "timeMs": 660,
              "value": -32.0992
            },
            {
              "timeMs": 670,
              "value": -32.056
            },
            {
              "timeMs": 680,
              "value": -31.9573
            },
            {
              "timeMs": 690,
              "value": -31.8185
            },
            {
              "timeMs": 700,
              "value": -31.6567
            },
            {
              "timeMs": 710,
              "value": -31.49
            },
            {
              "timeMs": 720,
              "value": -31.336
            },
            {
              "timeMs": 730,
              "value": -31.1882
            },
            {
              "timeMs": 740,
              "value": -31.0296
            },
            {
              "timeMs": 750,
              "value": -30.8625
            },
            {
              "timeMs": 760,
              "value": -30.69
            },
            {
              "timeMs": 770,
              "value": -30.516
            },
            {
              "timeMs": 780,
              "value": -30.3446
            },
            {
              "timeMs": 790,
              "value": -30.1833
            },
            {
              "timeMs": 800,
              "value": -30.0411
            },
            {
              "timeMs": 810,
              "value": -29.9448
            },
            {
              "timeMs": 820,
              "value": -30.1117
            },
            {
              "timeMs": 830,
              "value": -34.3097
            },
            {
              "timeMs": 840,
              "value": -37.9622
            },
            {
              "timeMs": 850,
              "value": -39.6269
            },
            {
              "timeMs": 860,
              "value": -40.5708
            },
            {
              "timeMs": 870,
              "value": -41.2521
            },
            {
              "timeMs": 880,
              "value": -41.7876
            },
            {
              "timeMs": 890,
              "value": -42.2076
            },
            {
              "timeMs": 900,
              "value": -42.5215
            },
            {
              "timeMs": 910,
              "value": -42.7326
            },
            {
              "timeMs": 920,
              "value": -42.8415
            },
            {
              "timeMs": 930,
              "value": -42.8461
            },
            {
              "timeMs": 940,
              "value": -42.7425
            },
            {
              "timeMs": 950,
              "value": -42.5247
            },
            {
              "timeMs": 960,
              "value": -42.184
            },
            {
              "timeMs": 970,
              "value": -41.7087
            },
            {
              "timeMs": 980,
              "value": -41.0826
            },
            {
              "timeMs": 990,
              "value": -40.2832
            },
            {
              "timeMs": 1000,
              "value": -39.278
            },
            {
              "timeMs": 1010,
              "value": -38.0192
            },
            {
              "timeMs": 1020,
              "value": -36.434
            },
            {
              "timeMs": 1030,
              "value": -34.4211
            },
            {
              "timeMs": 1040,
              "value": -27.5401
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
              "value": 0.0949
            },
            {
              "timeMs": 10,
              "value": 0.4649
            },
            {
              "timeMs": 20,
              "value": 0.4746
            },
            {
              "timeMs": 30,
              "value": 0.4233
            },
            {
              "timeMs": 40,
              "value": 0.3827
            },
            {
              "timeMs": 50,
              "value": 0.3554
            },
            {
              "timeMs": 60,
              "value": 0.3334
            },
            {
              "timeMs": 70,
              "value": 0.3175
            },
            {
              "timeMs": 80,
              "value": 0.2989
            },
            {
              "timeMs": 90,
              "value": 0.2814
            },
            {
              "timeMs": 100,
              "value": 0.2626
            },
            {
              "timeMs": 110,
              "value": 0.2399
            },
            {
              "timeMs": 120,
              "value": 0.2108
            },
            {
              "timeMs": 130,
              "value": 0.1722
            },
            {
              "timeMs": 140,
              "value": 0.1175
            },
            {
              "timeMs": 150,
              "value": 0.0317
            },
            {
              "timeMs": 160,
              "value": -0.1226
            },
            {
              "timeMs": 170,
              "value": -0.4717
            },
            {
              "timeMs": 180,
              "value": -1.7584
            },
            {
              "timeMs": 190,
              "value": -12.6948
            },
            {
              "timeMs": 200,
              "value": -26.6249
            },
            {
              "timeMs": 210,
              "value": -37.5172
            },
            {
              "timeMs": 220,
              "value": -47.1085
            },
            {
              "timeMs": 230,
              "value": -56.1121
            },
            {
              "timeMs": 240,
              "value": -64.6908
            },
            {
              "timeMs": 250,
              "value": -72.8788
            },
            {
              "timeMs": 260,
              "value": -80.6706
            },
            {
              "timeMs": 270,
              "value": -88.0446
            },
            {
              "timeMs": 280,
              "value": -94.9814
            },
            {
              "timeMs": 290,
              "value": -101.4721
            },
            {
              "timeMs": 300,
              "value": -107.4964
            },
            {
              "timeMs": 310,
              "value": -112.9995
            },
            {
              "timeMs": 320,
              "value": -117.916
            },
            {
              "timeMs": 330,
              "value": -122.1998
            },
            {
              "timeMs": 340,
              "value": -125.8312
            },
            {
              "timeMs": 350,
              "value": -128.8155
            },
            {
              "timeMs": 360,
              "value": -131.1802
            },
            {
              "timeMs": 370,
              "value": -132.9691
            },
            {
              "timeMs": 380,
              "value": -134.2287
            },
            {
              "timeMs": 390,
              "value": -135.2878
            },
            {
              "timeMs": 400,
              "value": -136.4301
            },
            {
              "timeMs": 410,
              "value": -137.6233
            },
            {
              "timeMs": 420,
              "value": -138.8318
            },
            {
              "timeMs": 430,
              "value": -140.0211
            },
            {
              "timeMs": 440,
              "value": -141.1576
            },
            {
              "timeMs": 450,
              "value": -142.2078
            },
            {
              "timeMs": 460,
              "value": -143.1368
            },
            {
              "timeMs": 470,
              "value": -143.0248
            },
            {
              "timeMs": 480,
              "value": -140.8743
            },
            {
              "timeMs": 490,
              "value": -136.4415
            },
            {
              "timeMs": 500,
              "value": -129.7229
            },
            {
              "timeMs": 510,
              "value": -121.0551
            },
            {
              "timeMs": 520,
              "value": -110.9587
            },
            {
              "timeMs": 530,
              "value": -99.8476
            },
            {
              "timeMs": 540,
              "value": -88.157
            },
            {
              "timeMs": 550,
              "value": -76.7298
            },
            {
              "timeMs": 560,
              "value": -66.7241
            },
            {
              "timeMs": 570,
              "value": -57.2732
            },
            {
              "timeMs": 580,
              "value": -46.2295
            },
            {
              "timeMs": 590,
              "value": -32.6619
            },
            {
              "timeMs": 600,
              "value": -14.6882
            },
            {
              "timeMs": 610,
              "value": -2.47
            },
            {
              "timeMs": 620,
              "value": -0.0062
            },
            {
              "timeMs": 630,
              "value": 0.2929
            },
            {
              "timeMs": 640,
              "value": 0.3299
            },
            {
              "timeMs": 650,
              "value": 0.3399
            },
            {
              "timeMs": 660,
              "value": 0.3448
            },
            {
              "timeMs": 670,
              "value": 0.3463
            },
            {
              "timeMs": 680,
              "value": 0.3487
            },
            {
              "timeMs": 690,
              "value": 0.3498
            },
            {
              "timeMs": 700,
              "value": 0.3494
            },
            {
              "timeMs": 710,
              "value": 0.3497
            },
            {
              "timeMs": 720,
              "value": 0.3501
            },
            {
              "timeMs": 730,
              "value": 0.3516
            },
            {
              "timeMs": 740,
              "value": 0.354
            },
            {
              "timeMs": 750,
              "value": 0.357
            },
            {
              "timeMs": 760,
              "value": 0.3611
            },
            {
              "timeMs": 770,
              "value": 0.3672
            },
            {
              "timeMs": 780,
              "value": 0.3762
            },
            {
              "timeMs": 790,
              "value": 0.3948
            },
            {
              "timeMs": 800,
              "value": 0.4321
            },
            {
              "timeMs": 810,
              "value": 0.5348
            },
            {
              "timeMs": 820,
              "value": 1.1661
            },
            {
              "timeMs": 830,
              "value": 10.5585
            },
            {
              "timeMs": 840,
              "value": 18.6789
            },
            {
              "timeMs": 850,
              "value": 22.4114
            },
            {
              "timeMs": 860,
              "value": 24.5813
            },
            {
              "timeMs": 870,
              "value": 26.1886
            },
            {
              "timeMs": 880,
              "value": 27.488
            },
            {
              "timeMs": 890,
              "value": 28.5454
            },
            {
              "timeMs": 900,
              "value": 29.3822
            },
            {
              "timeMs": 910,
              "value": 30.0059
            },
            {
              "timeMs": 920,
              "value": 30.4177
            },
            {
              "timeMs": 930,
              "value": 30.6138
            },
            {
              "timeMs": 940,
              "value": 30.5858
            },
            {
              "timeMs": 950,
              "value": 30.3208
            },
            {
              "timeMs": 960,
              "value": 29.8001
            },
            {
              "timeMs": 970,
              "value": 28.9983
            },
            {
              "timeMs": 980,
              "value": 27.88
            },
            {
              "timeMs": 990,
              "value": 26.3961
            },
            {
              "timeMs": 1000,
              "value": 24.4761
            },
            {
              "timeMs": 1010,
              "value": 22.0156
            },
            {
              "timeMs": 1020,
              "value": 18.8561
            },
            {
              "timeMs": 1030,
              "value": 14.7769
            },
            {
              "timeMs": 1040,
              "value": 0.0949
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
              "value": 9.105
            },
            {
              "timeMs": 10,
              "value": 7.141
            },
            {
              "timeMs": 20,
              "value": 5.4305
            },
            {
              "timeMs": 30,
              "value": 3.8004
            },
            {
              "timeMs": 40,
              "value": 2.2084
            },
            {
              "timeMs": 50,
              "value": 0.6501
            },
            {
              "timeMs": 60,
              "value": -0.8725
            },
            {
              "timeMs": 70,
              "value": -2.3617
            },
            {
              "timeMs": 80,
              "value": -3.8146
            },
            {
              "timeMs": 90,
              "value": -5.2344
            },
            {
              "timeMs": 100,
              "value": -6.6209
            },
            {
              "timeMs": 110,
              "value": -7.9738
            },
            {
              "timeMs": 120,
              "value": -9.2925
            },
            {
              "timeMs": 130,
              "value": -10.576
            },
            {
              "timeMs": 140,
              "value": -11.8216
            },
            {
              "timeMs": 150,
              "value": -13.0217
            },
            {
              "timeMs": 160,
              "value": -14.1569
            },
            {
              "timeMs": 170,
              "value": -15.1593
            },
            {
              "timeMs": 180,
              "value": -15.6267
            },
            {
              "timeMs": 190,
              "value": -10.848
            },
            {
              "timeMs": 200,
              "value": -4.4278
            },
            {
              "timeMs": 210,
              "value": 0.4027
            },
            {
              "timeMs": 220,
              "value": 4.628
            },
            {
              "timeMs": 230,
              "value": 8.6777
            },
            {
              "timeMs": 240,
              "value": 12.6864
            },
            {
              "timeMs": 250,
              "value": 16.7219
            },
            {
              "timeMs": 260,
              "value": 20.8307
            },
            {
              "timeMs": 270,
              "value": 25.0473
            },
            {
              "timeMs": 280,
              "value": 29.3995
            },
            {
              "timeMs": 290,
              "value": 33.9176
            },
            {
              "timeMs": 300,
              "value": 38.6294
            },
            {
              "timeMs": 310,
              "value": 43.5288
            },
            {
              "timeMs": 320,
              "value": 48.5587
            },
            {
              "timeMs": 330,
              "value": 53.617
            },
            {
              "timeMs": 340,
              "value": 58.5618
            },
            {
              "timeMs": 350,
              "value": 63.2147
            },
            {
              "timeMs": 360,
              "value": 67.3698
            },
            {
              "timeMs": 370,
              "value": 70.811
            },
            {
              "timeMs": 380,
              "value": 73.3281
            },
            {
              "timeMs": 390,
              "value": 75.4025
            },
            {
              "timeMs": 400,
              "value": 77.6161
            },
            {
              "timeMs": 410,
              "value": 79.9151
            },
            {
              "timeMs": 420,
              "value": 82.2284
            },
            {
              "timeMs": 430,
              "value": 84.4772
            },
            {
              "timeMs": 440,
              "value": 86.574
            },
            {
              "timeMs": 450,
              "value": 88.4222
            },
            {
              "timeMs": 460,
              "value": 89.9161
            },
            {
              "timeMs": 470,
              "value": 88.3913
            },
            {
              "timeMs": 480,
              "value": 82.0544
            },
            {
              "timeMs": 490,
              "value": 72.6976
            },
            {
              "timeMs": 500,
              "value": 62.3558
            },
            {
              "timeMs": 510,
              "value": 52.4286
            },
            {
              "timeMs": 520,
              "value": 43.4518
            },
            {
              "timeMs": 530,
              "value": 35.4041
            },
            {
              "timeMs": 540,
              "value": 28.2779
            },
            {
              "timeMs": 550,
              "value": 22.2382
            },
            {
              "timeMs": 560,
              "value": 17.6139
            },
            {
              "timeMs": 570,
              "value": 13.868
            },
            {
              "timeMs": 580,
              "value": 9.8432
            },
            {
              "timeMs": 590,
              "value": 4.8992
            },
            {
              "timeMs": 600,
              "value": -2.1351
            },
            {
              "timeMs": 610,
              "value": -5.917
            },
            {
              "timeMs": 620,
              "value": -4.483
            },
            {
              "timeMs": 630,
              "value": -2.1413
            },
            {
              "timeMs": 640,
              "value": -0.1056
            },
            {
              "timeMs": 650,
              "value": 1.3112
            },
            {
              "timeMs": 660,
              "value": 1.9143
            },
            {
              "timeMs": 670,
              "value": 1.9937
            },
            {
              "timeMs": 680,
              "value": 1.978
            },
            {
              "timeMs": 690,
              "value": 1.9015
            },
            {
              "timeMs": 700,
              "value": 1.7985
            },
            {
              "timeMs": 710,
              "value": 1.7016
            },
            {
              "timeMs": 720,
              "value": 1.6457
            },
            {
              "timeMs": 730,
              "value": 1.6319
            },
            {
              "timeMs": 740,
              "value": 1.6382
            },
            {
              "timeMs": 750,
              "value": 1.664
            },
            {
              "timeMs": 760,
              "value": 1.7087
            },
            {
              "timeMs": 770,
              "value": 1.7717
            },
            {
              "timeMs": 780,
              "value": 1.853
            },
            {
              "timeMs": 790,
              "value": 1.9502
            },
            {
              "timeMs": 800,
              "value": 2.0597
            },
            {
              "timeMs": 810,
              "value": 2.1582
            },
            {
              "timeMs": 820,
              "value": 1.9968
            },
            {
              "timeMs": 830,
              "value": -2.8926
            },
            {
              "timeMs": 840,
              "value": -7.0569
            },
            {
              "timeMs": 850,
              "value": -8.8177
            },
            {
              "timeMs": 860,
              "value": -9.7265
            },
            {
              "timeMs": 870,
              "value": -10.3252
            },
            {
              "timeMs": 880,
              "value": -10.7517
            },
            {
              "timeMs": 890,
              "value": -11.0419
            },
            {
              "timeMs": 900,
              "value": -11.2075
            },
            {
              "timeMs": 910,
              "value": -11.2529
            },
            {
              "timeMs": 920,
              "value": -11.179
            },
            {
              "timeMs": 930,
              "value": -10.9839
            },
            {
              "timeMs": 940,
              "value": -10.6632
            },
            {
              "timeMs": 950,
              "value": -10.2101
            },
            {
              "timeMs": 960,
              "value": -9.6147
            },
            {
              "timeMs": 970,
              "value": -8.8632
            },
            {
              "timeMs": 980,
              "value": -7.9368
            },
            {
              "timeMs": 990,
              "value": -6.8087
            },
            {
              "timeMs": 1000,
              "value": -5.4411
            },
            {
              "timeMs": 1010,
              "value": -3.7774
            },
            {
              "timeMs": 1020,
              "value": -1.7318
            },
            {
              "timeMs": 1030,
              "value": 0.8147
            },
            {
              "timeMs": 1040,
              "value": 9.105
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
