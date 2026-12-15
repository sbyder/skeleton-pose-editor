// Exact approved character.json data and SVG files from the RPG asset server.
window.EDITOR_CHARACTER_BUNDLES = [
  {
    "format": "rpg-character-bundle-v1",
    "serverAsset": {
      "id": "ghost_moss_vine_mask_imp",
      "version": 1,
      "state": "approved",
      "name": "藤面小妖 · 幽苔泽",
      "character_id": "f7fff114-23ea-4672-8694-5a4f0c5216cc",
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
      "id": "ghost_moss_vine_mask_imp",
      "name": "藤面小妖 · 幽苔泽",
      "rig": {
        "id": "humanoid_biped_3q_right",
        "version": 2
      },
      "viewId": "three_quarter_right",
      "coordinateSpace": "bone_local",
      "referenceCanvas": {
        "width": 600,
        "height": 600
      },
      "bindPose": {
        "root": {
          "restOffset": [
            0,
            0
          ],
          "referencePivot": {
            "x": 300,
            "y": 500
          },
          "rotationDeg": 0
        },
        "pelvis": {
          "restOffset": [
            0,
            -200
          ],
          "referencePivot": {
            "x": 300,
            "y": 300
          },
          "rotationDeg": 0
        },
        "spine_lower": {
          "restOffset": [
            0,
            -34
          ],
          "referencePivot": {
            "x": 300,
            "y": 266
          },
          "rotationDeg": 0
        },
        "chest": {
          "restOffset": [
            0,
            -64
          ],
          "referencePivot": {
            "x": 300,
            "y": 202
          },
          "rotationDeg": 0
        },
        "neck": {
          "restOffset": [
            0,
            -60
          ],
          "referencePivot": {
            "x": 300,
            "y": 142
          },
          "rotationDeg": 0
        },
        "head": {
          "restOffset": [
            3,
            -24
          ],
          "referencePivot": {
            "x": 303,
            "y": 118
          },
          "rotationDeg": 0
        },
        "shoulder_l": {
          "restOffset": [
            -36,
            -47
          ],
          "referencePivot": {
            "x": 264,
            "y": 155
          },
          "rotationDeg": 0
        },
        "upper_arm_l": {
          "restOffset": [
            -17,
            9
          ],
          "referencePivot": {
            "x": 247,
            "y": 164
          },
          "rotationDeg": 0
        },
        "forearm_l": {
          "restOffset": [
            -29,
            65
          ],
          "referencePivot": {
            "x": 218,
            "y": 229
          },
          "rotationDeg": 0
        },
        "wrist_l": {
          "restOffset": [
            -20,
            46
          ],
          "referencePivot": {
            "x": 198,
            "y": 275
          },
          "rotationDeg": 0
        },
        "hand_l": {
          "restOffset": [
            -2,
            18
          ],
          "referencePivot": {
            "x": 196,
            "y": 293
          },
          "rotationDeg": 0
        },
        "shoulder_r": {
          "restOffset": [
            37,
            -48
          ],
          "referencePivot": {
            "x": 337,
            "y": 154
          },
          "rotationDeg": 0
        },
        "upper_arm_r": {
          "restOffset": [
            17,
            9
          ],
          "referencePivot": {
            "x": 354,
            "y": 163
          },
          "rotationDeg": 0
        },
        "forearm_r": {
          "restOffset": [
            29,
            65
          ],
          "referencePivot": {
            "x": 383,
            "y": 228
          },
          "rotationDeg": 0
        },
        "wrist_r": {
          "restOffset": [
            20,
            46
          ],
          "referencePivot": {
            "x": 403,
            "y": 274
          },
          "rotationDeg": 0
        },
        "hand_r": {
          "restOffset": [
            2,
            18
          ],
          "referencePivot": {
            "x": 405,
            "y": 292
          },
          "rotationDeg": 0
        },
        "thigh_l": {
          "restOffset": [
            -23,
            8
          ],
          "referencePivot": {
            "x": 277,
            "y": 308
          },
          "rotationDeg": 0
        },
        "shin_l": {
          "restOffset": [
            -8,
            102
          ],
          "referencePivot": {
            "x": 269,
            "y": 410
          },
          "rotationDeg": 0
        },
        "foot_l": {
          "restOffset": [
            -1,
            101
          ],
          "referencePivot": {
            "x": 268,
            "y": 511
          },
          "rotationDeg": 0
        },
        "toe_l": {
          "restOffset": [
            -3,
            20
          ],
          "referencePivot": {
            "x": 265,
            "y": 531
          },
          "rotationDeg": 0
        },
        "thigh_r": {
          "restOffset": [
            23,
            8
          ],
          "referencePivot": {
            "x": 323,
            "y": 308
          },
          "rotationDeg": 0
        },
        "shin_r": {
          "restOffset": [
            8,
            102
          ],
          "referencePivot": {
            "x": 331,
            "y": 410
          },
          "rotationDeg": 0
        },
        "foot_r": {
          "restOffset": [
            1,
            101
          ],
          "referencePivot": {
            "x": 332,
            "y": 511
          },
          "rotationDeg": 0
        },
        "toe_r": {
          "restOffset": [
            3,
            20
          ],
          "referencePivot": {
            "x": 335,
            "y": 531
          },
          "rotationDeg": 0
        }
      },
      "parts": [
        {
          "id": "thigh_r",
          "boneId": "thigh_r",
          "asset": "parts/thigh_r.svg",
          "coordinateSpace": "bone_local",
          "bounds": {
            "x": -100,
            "y": -115,
            "width": 210,
            "height": 240
          },
          "zIndex": 0,
          "slot": "thigh_r",
          "description": "thigh_r",
          "pivotReference": {
            "x": 323,
            "y": 308
          },
          "pathCount": 5
        },
        {
          "id": "shin_r",
          "boneId": "shin_r",
          "asset": "parts/shin_r.svg",
          "coordinateSpace": "bone_local",
          "bounds": {
            "x": -100,
            "y": -115,
            "width": 210,
            "height": 240
          },
          "zIndex": 10,
          "slot": "shin_r",
          "description": "shin_r",
          "pivotReference": {
            "x": 331,
            "y": 410
          },
          "pathCount": 4
        },
        {
          "id": "foot_r",
          "boneId": "foot_r",
          "asset": "parts/foot_r.svg",
          "coordinateSpace": "bone_local",
          "bounds": {
            "x": -100,
            "y": -115,
            "width": 210,
            "height": 240
          },
          "zIndex": 20,
          "slot": "foot_r",
          "description": "foot_r",
          "pivotReference": {
            "x": 332,
            "y": 511
          },
          "pathCount": 2
        },
        {
          "id": "toe_r",
          "boneId": "toe_r",
          "asset": "parts/toe_r.svg",
          "coordinateSpace": "bone_local",
          "bounds": {
            "x": -100,
            "y": -115,
            "width": 210,
            "height": 240
          },
          "zIndex": 30,
          "slot": "toe_r",
          "description": "toe_r",
          "pivotReference": {
            "x": 335,
            "y": 531
          },
          "pathCount": 2
        },
        {
          "id": "shoulder_r",
          "boneId": "shoulder_r",
          "asset": "parts/shoulder_r.svg",
          "coordinateSpace": "bone_local",
          "bounds": {
            "x": -100,
            "y": -115,
            "width": 210,
            "height": 240
          },
          "zIndex": 40,
          "slot": "shoulder_r",
          "description": "shoulder_r",
          "pivotReference": {
            "x": 337,
            "y": 154
          },
          "pathCount": 4
        },
        {
          "id": "upper_arm_r",
          "boneId": "upper_arm_r",
          "asset": "parts/upper_arm_r.svg",
          "coordinateSpace": "bone_local",
          "bounds": {
            "x": -100,
            "y": -115,
            "width": 210,
            "height": 240
          },
          "zIndex": 50,
          "slot": "upper_arm_r",
          "description": "upper_arm_r",
          "pivotReference": {
            "x": 354,
            "y": 163
          },
          "pathCount": 5
        },
        {
          "id": "forearm_r",
          "boneId": "forearm_r",
          "asset": "parts/forearm_r.svg",
          "coordinateSpace": "bone_local",
          "bounds": {
            "x": -100,
            "y": -115,
            "width": 210,
            "height": 240
          },
          "zIndex": 60,
          "slot": "forearm_r",
          "description": "forearm_r",
          "pivotReference": {
            "x": 383,
            "y": 228
          },
          "pathCount": 4
        },
        {
          "id": "wrist_r",
          "boneId": "wrist_r",
          "asset": "parts/wrist_r.svg",
          "coordinateSpace": "bone_local",
          "bounds": {
            "x": -100,
            "y": -115,
            "width": 210,
            "height": 240
          },
          "zIndex": 70,
          "slot": "wrist_r",
          "description": "wrist_r",
          "pivotReference": {
            "x": 403,
            "y": 274
          },
          "pathCount": 4
        },
        {
          "id": "hand_r",
          "boneId": "hand_r",
          "asset": "parts/hand_r.svg",
          "coordinateSpace": "bone_local",
          "bounds": {
            "x": -100,
            "y": -115,
            "width": 210,
            "height": 240
          },
          "zIndex": 80,
          "slot": "hand_r",
          "description": "hand_r",
          "pivotReference": {
            "x": 405,
            "y": 292
          },
          "pathCount": 2
        },
        {
          "id": "thigh_l",
          "boneId": "thigh_l",
          "asset": "parts/thigh_l.svg",
          "coordinateSpace": "bone_local",
          "bounds": {
            "x": -100,
            "y": -115,
            "width": 210,
            "height": 240
          },
          "zIndex": 90,
          "slot": "thigh_l",
          "description": "thigh_l",
          "pivotReference": {
            "x": 277,
            "y": 308
          },
          "pathCount": 5
        },
        {
          "id": "shin_l",
          "boneId": "shin_l",
          "asset": "parts/shin_l.svg",
          "coordinateSpace": "bone_local",
          "bounds": {
            "x": -100,
            "y": -115,
            "width": 210,
            "height": 240
          },
          "zIndex": 100,
          "slot": "shin_l",
          "description": "shin_l",
          "pivotReference": {
            "x": 269,
            "y": 410
          },
          "pathCount": 4
        },
        {
          "id": "foot_l",
          "boneId": "foot_l",
          "asset": "parts/foot_l.svg",
          "coordinateSpace": "bone_local",
          "bounds": {
            "x": -100,
            "y": -115,
            "width": 210,
            "height": 240
          },
          "zIndex": 110,
          "slot": "foot_l",
          "description": "foot_l",
          "pivotReference": {
            "x": 268,
            "y": 511
          },
          "pathCount": 2
        },
        {
          "id": "toe_l",
          "boneId": "toe_l",
          "asset": "parts/toe_l.svg",
          "coordinateSpace": "bone_local",
          "bounds": {
            "x": -100,
            "y": -115,
            "width": 210,
            "height": 240
          },
          "zIndex": 120,
          "slot": "toe_l",
          "description": "toe_l",
          "pivotReference": {
            "x": 265,
            "y": 531
          },
          "pathCount": 2
        },
        {
          "id": "pelvis",
          "boneId": "pelvis",
          "asset": "parts/pelvis.svg",
          "coordinateSpace": "bone_local",
          "bounds": {
            "x": -100,
            "y": -115,
            "width": 210,
            "height": 240
          },
          "zIndex": 130,
          "slot": "pelvis",
          "description": "pelvis",
          "pivotReference": {
            "x": 300,
            "y": 300
          },
          "pathCount": 3
        },
        {
          "id": "spine_lower",
          "boneId": "spine_lower",
          "asset": "parts/spine_lower.svg",
          "coordinateSpace": "bone_local",
          "bounds": {
            "x": -100,
            "y": -115,
            "width": 210,
            "height": 240
          },
          "zIndex": 140,
          "slot": "spine_lower",
          "description": "spine_lower",
          "pivotReference": {
            "x": 300,
            "y": 266
          },
          "pathCount": 3
        },
        {
          "id": "chest",
          "boneId": "chest",
          "asset": "parts/chest.svg",
          "coordinateSpace": "bone_local",
          "bounds": {
            "x": -100,
            "y": -115,
            "width": 210,
            "height": 240
          },
          "zIndex": 150,
          "slot": "chest",
          "description": "chest",
          "pivotReference": {
            "x": 300,
            "y": 202
          },
          "pathCount": 10
        },
        {
          "id": "neck",
          "boneId": "neck",
          "asset": "parts/neck.svg",
          "coordinateSpace": "bone_local",
          "bounds": {
            "x": -100,
            "y": -115,
            "width": 210,
            "height": 240
          },
          "zIndex": 160,
          "slot": "neck",
          "description": "neck",
          "pivotReference": {
            "x": 300,
            "y": 142
          },
          "pathCount": 4
        },
        {
          "id": "head",
          "boneId": "head",
          "asset": "parts/head.svg",
          "coordinateSpace": "bone_local",
          "bounds": {
            "x": -100,
            "y": -115,
            "width": 210,
            "height": 240
          },
          "zIndex": 170,
          "slot": "head",
          "description": "head",
          "pivotReference": {
            "x": 303,
            "y": 118
          },
          "pathCount": 18
        },
        {
          "id": "shoulder_l",
          "boneId": "shoulder_l",
          "asset": "parts/shoulder_l.svg",
          "coordinateSpace": "bone_local",
          "bounds": {
            "x": -100,
            "y": -115,
            "width": 210,
            "height": 240
          },
          "zIndex": 180,
          "slot": "shoulder_l",
          "description": "shoulder_l",
          "pivotReference": {
            "x": 264,
            "y": 155
          },
          "pathCount": 4
        },
        {
          "id": "upper_arm_l",
          "boneId": "upper_arm_l",
          "asset": "parts/upper_arm_l.svg",
          "coordinateSpace": "bone_local",
          "bounds": {
            "x": -100,
            "y": -115,
            "width": 210,
            "height": 240
          },
          "zIndex": 190,
          "slot": "upper_arm_l",
          "description": "upper_arm_l",
          "pivotReference": {
            "x": 247,
            "y": 164
          },
          "pathCount": 5
        },
        {
          "id": "forearm_l",
          "boneId": "forearm_l",
          "asset": "parts/forearm_l.svg",
          "coordinateSpace": "bone_local",
          "bounds": {
            "x": -100,
            "y": -115,
            "width": 210,
            "height": 240
          },
          "zIndex": 200,
          "slot": "forearm_l",
          "description": "forearm_l",
          "pivotReference": {
            "x": 218,
            "y": 229
          },
          "pathCount": 4
        },
        {
          "id": "wrist_l",
          "boneId": "wrist_l",
          "asset": "parts/wrist_l.svg",
          "coordinateSpace": "bone_local",
          "bounds": {
            "x": -100,
            "y": -115,
            "width": 210,
            "height": 240
          },
          "zIndex": 210,
          "slot": "wrist_l",
          "description": "wrist_l",
          "pivotReference": {
            "x": 198,
            "y": 275
          },
          "pathCount": 4
        },
        {
          "id": "hand_l",
          "boneId": "hand_l",
          "asset": "parts/hand_l.svg",
          "coordinateSpace": "bone_local",
          "bounds": {
            "x": -100,
            "y": -115,
            "width": 210,
            "height": 240
          },
          "zIndex": 220,
          "slot": "hand_l",
          "description": "hand_l",
          "pivotReference": {
            "x": 196,
            "y": 293
          },
          "pathCount": 2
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
        "wrist_r",
        "hand_r",
        "thigh_l",
        "shin_l",
        "foot_l",
        "toe_l",
        "pelvis",
        "spine_lower",
        "chest",
        "neck",
        "head",
        "shoulder_l",
        "upper_arm_l",
        "forearm_l",
        "wrist_l",
        "hand_l"
      ],
      "appearance": {
        "style": "手绘感木灵",
        "palette": [
          "#17221f",
          "#c6a66c",
          "#8e7049",
          "#748d59",
          "#31463a",
          "#8de9af"
        ],
        "notes": "幽苔泽藤木小妖；墨色轮廓、木纹、青苔与青玉灵光。"
      }
    },
    "files": {
      "parts/thigh_r.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-100 -115 210 240\"><defs><linearGradient id=\"bark\" x1=\"0%\" x2=\"100%\" y1=\"0%\" y2=\"65%\"><stop stop-color=\"#c6a66c\"/><stop offset=\".4\" stop-color=\"#8e7049\"/><stop offset=\"1\" stop-color=\"#414335\"/></linearGradient><linearGradient id=\"moss\" x1=\"0%\" x2=\"100%\" y1=\"0%\" y2=\"65%\"><stop stop-color=\"#c0c58a\"/><stop offset=\".38\" stop-color=\"#748d59\"/><stop offset=\"1\" stop-color=\"#31463a\"/></linearGradient></defs><g transform=\"rotate(-4.48)\"><path d=\"M-14.3 -8 Q-22 4 -18.259999999999998 32.74 L-12 79.8 Q-15 109.31 0 110.31 Q15 109.31 12.75 79.8 L17.16 32.74 Q22 0 12.76 -8Z\" fill=\"#35493a\" stroke=\"#17221f\" stroke-width=\"2.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M-11.66 1 Q-18.259999999999998 30.69 -4.95 69.57 L-6 99.31 L1.5 80.83 L4.4 26.6 L2.2 0Z\" fill=\"#586d49\" stroke=\"none\" stroke-width=\"0\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M9.459999999999999 7Q4.4 31.72 6.9 59.34L3.3 92.08\" fill=\"none\" stroke=\"#394331\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M-10.34 22.51l14.3 8M-6.75 65.48l13.5 6\" fill=\"none\" stroke=\"#495137\" stroke-width=\"1.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M-16.5 1Q0 -11 13.2 3L9.9 19.44 0 13.3 -7.699999999999999 26.6Z\" fill=\"#4d6345\" stroke=\"#384b35\" stroke-width=\"1.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></g></svg>",
      "parts/shin_r.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-100 -115 210 240\"><defs><linearGradient id=\"bark\" x1=\"0%\" x2=\"100%\" y1=\"0%\" y2=\"65%\"><stop stop-color=\"#c6a66c\"/><stop offset=\".4\" stop-color=\"#8e7049\"/><stop offset=\"1\" stop-color=\"#414335\"/></linearGradient><linearGradient id=\"moss\" x1=\"0%\" x2=\"100%\" y1=\"0%\" y2=\"65%\"><stop stop-color=\"#c0c58a\"/><stop offset=\".38\" stop-color=\"#748d59\"/><stop offset=\"1\" stop-color=\"#31463a\"/></linearGradient></defs><g transform=\"rotate(-0.57)\"><path d=\"M-10.4 -8 Q-16 4 -13.28 32.32 L-9.600000000000001 78.78 Q-12 108 0 109 Q12 108 10.2 78.78 L12.48 32.32 Q16 0 9.28 -8Z\" fill=\"#35493a\" stroke=\"#17221f\" stroke-width=\"2.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M-8.48 1 Q-13.28 30.3 -3.96 68.68 L-4.800000000000001 98 L1.2000000000000002 79.79 L3.2 26.26 L1.6 0Z\" fill=\"#586d49\" stroke=\"none\" stroke-width=\"0\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M6.88 7Q3.2 31.31 5.5200000000000005 58.58L2.64 90.9\" fill=\"none\" stroke=\"#394331\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M-7.52 22.22l10.4 8M-5.4 64.64l10.8 6\" fill=\"none\" stroke=\"#495137\" stroke-width=\"1.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></g></svg>",
      "parts/foot_r.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-100 -115 210 240\"><defs><linearGradient id=\"bark\" x1=\"0%\" x2=\"100%\" y1=\"0%\" y2=\"65%\"><stop stop-color=\"#c6a66c\"/><stop offset=\".4\" stop-color=\"#8e7049\"/><stop offset=\"1\" stop-color=\"#414335\"/></linearGradient><linearGradient id=\"moss\" x1=\"0%\" x2=\"100%\" y1=\"0%\" y2=\"65%\"><stop stop-color=\"#c0c58a\"/><stop offset=\".38\" stop-color=\"#748d59\"/><stop offset=\"1\" stop-color=\"#31463a\"/></linearGradient></defs><path d=\"M-11 -8Q0 -14 11 -7L17 7 18 20 2 25 -15 19 -17 8Z\" fill=\"#4b4e37\" stroke=\"#17221f\" stroke-width=\"2.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M-9 1Q4 -2 10 10\" fill=\"none\" stroke=\"#b19a66\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></svg>",
      "parts/toe_r.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-100 -115 210 240\"><defs><linearGradient id=\"bark\" x1=\"0%\" x2=\"100%\" y1=\"0%\" y2=\"65%\"><stop stop-color=\"#c6a66c\"/><stop offset=\".4\" stop-color=\"#8e7049\"/><stop offset=\"1\" stop-color=\"#414335\"/></linearGradient><linearGradient id=\"moss\" x1=\"0%\" x2=\"100%\" y1=\"0%\" y2=\"65%\"><stop stop-color=\"#c0c58a\"/><stop offset=\".38\" stop-color=\"#748d59\"/><stop offset=\"1\" stop-color=\"#31463a\"/></linearGradient></defs><path d=\"M-14 -5Q0 -10 16 -3L23 7 14 14 6 9 0 15 -9 10 -17 10Z\" fill=\"#595b3f\" stroke=\"#17221f\" stroke-width=\"2.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M-7 0L-4 10M4 -1L8 9M13 0L16 7\" fill=\"none\" stroke=\"#423c2b\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></svg>",
      "parts/shoulder_r.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-100 -115 210 240\"><defs><linearGradient id=\"bark\" x1=\"0%\" x2=\"100%\" y1=\"0%\" y2=\"65%\"><stop stop-color=\"#c6a66c\"/><stop offset=\".4\" stop-color=\"#8e7049\"/><stop offset=\"1\" stop-color=\"#414335\"/></linearGradient><linearGradient id=\"moss\" x1=\"0%\" x2=\"100%\" y1=\"0%\" y2=\"65%\"><stop stop-color=\"#c0c58a\"/><stop offset=\".38\" stop-color=\"#748d59\"/><stop offset=\"1\" stop-color=\"#31463a\"/></linearGradient></defs><path d=\"M-23 -5Q-20 -23 1 -23Q20 -22 25 -3L14 19 -4 15 -22 11Z\" fill=\"#43583e\" stroke=\"#17221f\" stroke-width=\"2.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M-18 -9L-9 -25 9 -19 15 -8 -2 -2Z\" fill=\"#687951\" stroke=\"#40573a\" stroke-width=\"1.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><g transform=\"translate(6 -17) rotate(-25) scale(0.68)\"><path d=\"M0 0Q7 -16 30 -13Q27 3 16 7Z\" fill=\"#77995b\" stroke=\"#17221f\" stroke-width=\"1.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M2 0L25 -9\" fill=\"none\" stroke=\"#b6c888\" stroke-width=\"1.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></g></svg>",
      "parts/upper_arm_r.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-100 -115 210 240\"><defs><linearGradient id=\"bark\" x1=\"0%\" x2=\"100%\" y1=\"0%\" y2=\"65%\"><stop stop-color=\"#c6a66c\"/><stop offset=\".4\" stop-color=\"#8e7049\"/><stop offset=\"1\" stop-color=\"#414335\"/></linearGradient><linearGradient id=\"moss\" x1=\"0%\" x2=\"100%\" y1=\"0%\" y2=\"65%\"><stop stop-color=\"#c0c58a\"/><stop offset=\".38\" stop-color=\"#748d59\"/><stop offset=\"1\" stop-color=\"#31463a\"/></linearGradient></defs><g transform=\"rotate(-24.04)\"><path d=\"M-11.700000000000001 -8 Q-18 4 -14.94 22.78 L-9.600000000000001 55.52 Q-12 78.18 0 79.18 Q12 78.18 10.2 55.52 L14.040000000000001 22.78 Q18 0 10.44 -8Z\" fill=\"#35493a\" stroke=\"#17221f\" stroke-width=\"2.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M-9.540000000000001 1 Q-14.94 21.35 -3.96 48.4 L-4.800000000000001 68.18 L1.2000000000000002 56.23 L3.6 18.51 L1.8 0Z\" fill=\"#586d49\" stroke=\"none\" stroke-width=\"0\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M7.74 7Q3.6 22.06 5.5200000000000005 41.28L2.64 64.06\" fill=\"none\" stroke=\"#394331\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M-8.459999999999999 15.66l11.700000000000001 8M-5.4 45.55l10.8 6\" fill=\"none\" stroke=\"#495137\" stroke-width=\"1.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M-13.5 1Q0 -11 10.799999999999999 3L8.1 13.52 0 9.25 -6.3 18.51Z\" fill=\"#4d6345\" stroke=\"#384b35\" stroke-width=\"1.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></g></svg>",
      "parts/forearm_r.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-100 -115 210 240\"><defs><linearGradient id=\"bark\" x1=\"0%\" x2=\"100%\" y1=\"0%\" y2=\"65%\"><stop stop-color=\"#c6a66c\"/><stop offset=\".4\" stop-color=\"#8e7049\"/><stop offset=\"1\" stop-color=\"#414335\"/></linearGradient><linearGradient id=\"moss\" x1=\"0%\" x2=\"100%\" y1=\"0%\" y2=\"65%\"><stop stop-color=\"#c0c58a\"/><stop offset=\".38\" stop-color=\"#748d59\"/><stop offset=\"1\" stop-color=\"#31463a\"/></linearGradient></defs><g transform=\"rotate(-23.5)\"><path d=\"M-9.75 -8 Q-15 4 -12.45 16.05 L-8 39.12 Q-10 57.16 0 58.16 Q10 57.16 8.5 39.12 L11.700000000000001 16.05 Q15 0 8.7 -8Z\" fill=\"#35493a\" stroke=\"#17221f\" stroke-width=\"2.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M-7.95 1 Q-12.45 15.05 -3.3000000000000003 34.11 L-4 47.16 L1 39.63 L3 13.04 L1.5 0Z\" fill=\"#586d49\" stroke=\"none\" stroke-width=\"0\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M6.45 7Q3 15.55 4.6000000000000005 29.09L2.2 45.14\" fill=\"none\" stroke=\"#394331\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M-7.05 11.04l9.75 8M-4.5 32.1l9 6\" fill=\"none\" stroke=\"#495137\" stroke-width=\"1.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></g></svg>",
      "parts/wrist_r.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-100 -115 210 240\"><defs><linearGradient id=\"bark\" x1=\"0%\" x2=\"100%\" y1=\"0%\" y2=\"65%\"><stop stop-color=\"#c6a66c\"/><stop offset=\".4\" stop-color=\"#8e7049\"/><stop offset=\"1\" stop-color=\"#414335\"/></linearGradient><linearGradient id=\"moss\" x1=\"0%\" x2=\"100%\" y1=\"0%\" y2=\"65%\"><stop stop-color=\"#c0c58a\"/><stop offset=\".38\" stop-color=\"#748d59\"/><stop offset=\"1\" stop-color=\"#31463a\"/></linearGradient></defs><g transform=\"rotate(-6.34)\"><path d=\"M-6.5 -8 Q-10 4 -8.299999999999999 5.8 L-7.2 14.13 Q-9 25.11 0 26.11 Q9 25.11 7.6499999999999995 14.13 L7.800000000000001 5.8 Q10 0 5.8 -8Z\" fill=\"#35493a\" stroke=\"#17221f\" stroke-width=\"2.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M-5.300000000000001 1 Q-8.299999999999999 5.43 -2.97 12.32 L-3.6 15.11 L0.9 14.31 L2 4.71 L1 0Z\" fill=\"#586d49\" stroke=\"none\" stroke-width=\"0\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M4.3 7Q2 5.61 4.140000000000001 10.5L1.98 16.3\" fill=\"none\" stroke=\"#394331\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M-4.699999999999999 3.98l6.5 8M-4.05 11.59l8.1 6\" fill=\"none\" stroke=\"#495137\" stroke-width=\"1.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></g></svg>",
      "parts/hand_r.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-100 -115 210 240\"><defs><linearGradient id=\"bark\" x1=\"0%\" x2=\"100%\" y1=\"0%\" y2=\"65%\"><stop stop-color=\"#c6a66c\"/><stop offset=\".4\" stop-color=\"#8e7049\"/><stop offset=\"1\" stop-color=\"#414335\"/></linearGradient><linearGradient id=\"moss\" x1=\"0%\" x2=\"100%\" y1=\"0%\" y2=\"65%\"><stop stop-color=\"#c0c58a\"/><stop offset=\".38\" stop-color=\"#748d59\"/><stop offset=\"1\" stop-color=\"#31463a\"/></linearGradient></defs><path d=\"M-10 -7Q0 -12 10 -5L14 8 12 17 5 16 2 23 -5 19 -9 23 -14 15 -17 4Z\" fill=\"#51543c\" stroke=\"#17221f\" stroke-width=\"2.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M-10 8L-8 17M-2 8L-1 18M6 7L8 15\" fill=\"none\" stroke=\"#3e4030\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></svg>",
      "parts/thigh_l.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-100 -115 210 240\"><defs><linearGradient id=\"bark\" x1=\"0%\" x2=\"100%\" y1=\"0%\" y2=\"65%\"><stop stop-color=\"#c6a66c\"/><stop offset=\".4\" stop-color=\"#8e7049\"/><stop offset=\"1\" stop-color=\"#414335\"/></linearGradient><linearGradient id=\"moss\" x1=\"0%\" x2=\"100%\" y1=\"0%\" y2=\"65%\"><stop stop-color=\"#c0c58a\"/><stop offset=\".38\" stop-color=\"#748d59\"/><stop offset=\"1\" stop-color=\"#31463a\"/></linearGradient></defs><g transform=\"rotate(4.48)\"><path d=\"M-14.3 -8 Q-22 4 -18.259999999999998 32.74 L-12 79.8 Q-15 109.31 0 110.31 Q15 109.31 12.75 79.8 L17.16 32.74 Q22 0 12.76 -8Z\" fill=\"url(#bark)\" stroke=\"#17221f\" stroke-width=\"2.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M-11.66 1 Q-18.259999999999998 30.69 -4.95 69.57 L-6 99.31 L1.5 80.83 L4.4 26.6 L2.2 0Z\" fill=\"#b79b62\" stroke=\"none\" stroke-width=\"0\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M9.459999999999999 7Q4.4 31.72 6.9 59.34L3.3 92.08\" fill=\"none\" stroke=\"#394331\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M-10.34 22.51l14.3 8M-6.75 65.48l13.5 6\" fill=\"none\" stroke=\"#495137\" stroke-width=\"1.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M-16.5 1Q0 -11 13.2 3L9.9 19.44 0 13.3 -7.699999999999999 26.6Z\" fill=\"url(#moss)\" stroke=\"#384b35\" stroke-width=\"1.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></g></svg>",
      "parts/shin_l.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-100 -115 210 240\"><defs><linearGradient id=\"bark\" x1=\"0%\" x2=\"100%\" y1=\"0%\" y2=\"65%\"><stop stop-color=\"#c6a66c\"/><stop offset=\".4\" stop-color=\"#8e7049\"/><stop offset=\"1\" stop-color=\"#414335\"/></linearGradient><linearGradient id=\"moss\" x1=\"0%\" x2=\"100%\" y1=\"0%\" y2=\"65%\"><stop stop-color=\"#c0c58a\"/><stop offset=\".38\" stop-color=\"#748d59\"/><stop offset=\"1\" stop-color=\"#31463a\"/></linearGradient></defs><g transform=\"rotate(0.57)\"><path d=\"M-10.4 -8 Q-16 4 -13.28 32.32 L-9.600000000000001 78.78 Q-12 108 0 109 Q12 108 10.2 78.78 L12.48 32.32 Q16 0 9.28 -8Z\" fill=\"url(#bark)\" stroke=\"#17221f\" stroke-width=\"2.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M-8.48 1 Q-13.28 30.3 -3.96 68.68 L-4.800000000000001 98 L1.2000000000000002 79.79 L3.2 26.26 L1.6 0Z\" fill=\"#b79b62\" stroke=\"none\" stroke-width=\"0\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M6.88 7Q3.2 31.31 5.5200000000000005 58.58L2.64 90.9\" fill=\"none\" stroke=\"#394331\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M-7.52 22.22l10.4 8M-5.4 64.64l10.8 6\" fill=\"none\" stroke=\"#495137\" stroke-width=\"1.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></g></svg>",
      "parts/foot_l.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-100 -115 210 240\"><defs><linearGradient id=\"bark\" x1=\"0%\" x2=\"100%\" y1=\"0%\" y2=\"65%\"><stop stop-color=\"#c6a66c\"/><stop offset=\".4\" stop-color=\"#8e7049\"/><stop offset=\"1\" stop-color=\"#414335\"/></linearGradient><linearGradient id=\"moss\" x1=\"0%\" x2=\"100%\" y1=\"0%\" y2=\"65%\"><stop stop-color=\"#c0c58a\"/><stop offset=\".38\" stop-color=\"#748d59\"/><stop offset=\"1\" stop-color=\"#31463a\"/></linearGradient></defs><path d=\"M-11 -8Q0 -14 11 -7L17 7 18 20 2 25 -15 19 -17 8Z\" fill=\"url(#bark)\" stroke=\"#17221f\" stroke-width=\"2.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M-9 1Q4 -2 10 10\" fill=\"none\" stroke=\"#b19a66\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></svg>",
      "parts/toe_l.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-100 -115 210 240\"><defs><linearGradient id=\"bark\" x1=\"0%\" x2=\"100%\" y1=\"0%\" y2=\"65%\"><stop stop-color=\"#c6a66c\"/><stop offset=\".4\" stop-color=\"#8e7049\"/><stop offset=\"1\" stop-color=\"#414335\"/></linearGradient><linearGradient id=\"moss\" x1=\"0%\" x2=\"100%\" y1=\"0%\" y2=\"65%\"><stop stop-color=\"#c0c58a\"/><stop offset=\".38\" stop-color=\"#748d59\"/><stop offset=\"1\" stop-color=\"#31463a\"/></linearGradient></defs><path d=\"M-14 -5Q0 -10 16 -3L23 7 14 14 6 9 0 15 -9 10 -17 10Z\" fill=\"#90764c\" stroke=\"#17221f\" stroke-width=\"2.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M-7 0L-4 10M4 -1L8 9M13 0L16 7\" fill=\"none\" stroke=\"#423c2b\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></svg>",
      "parts/pelvis.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-100 -115 210 240\"><defs><linearGradient id=\"bark\" x1=\"0%\" x2=\"100%\" y1=\"0%\" y2=\"65%\"><stop stop-color=\"#c6a66c\"/><stop offset=\".4\" stop-color=\"#8e7049\"/><stop offset=\"1\" stop-color=\"#414335\"/></linearGradient><linearGradient id=\"moss\" x1=\"0%\" x2=\"100%\" y1=\"0%\" y2=\"65%\"><stop stop-color=\"#c0c58a\"/><stop offset=\".38\" stop-color=\"#748d59\"/><stop offset=\"1\" stop-color=\"#31463a\"/></linearGradient></defs><path d=\"M-41 -20Q-20 -33 1 -27Q23 -31 41 -15L35 17 18 37 3 24 -17 38 -37 17Z\" fill=\"url(#moss)\" stroke=\"#17221f\" stroke-width=\"2.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M-39 -9L-11 -20 22 -17 36 -2 18 10 -5 5 -27 17Z\" fill=\"url(#bark)\" stroke=\"#17221f\" stroke-width=\"2.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M-29 -5L-5 -13 22 -7\" fill=\"none\" stroke=\"#c5ab72\" stroke-width=\"2.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></svg>",
      "parts/spine_lower.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-100 -115 210 240\"><defs><linearGradient id=\"bark\" x1=\"0%\" x2=\"100%\" y1=\"0%\" y2=\"65%\"><stop stop-color=\"#c6a66c\"/><stop offset=\".4\" stop-color=\"#8e7049\"/><stop offset=\"1\" stop-color=\"#414335\"/></linearGradient><linearGradient id=\"moss\" x1=\"0%\" x2=\"100%\" y1=\"0%\" y2=\"65%\"><stop stop-color=\"#c0c58a\"/><stop offset=\".38\" stop-color=\"#748d59\"/><stop offset=\"1\" stop-color=\"#31463a\"/></linearGradient></defs><path d=\"M-29 13Q-45 -5 -36 -32L-32 -68Q-8 -86 30 -71L41 -43 36 -3 24 15 -6 7Z\" fill=\"url(#bark)\" stroke=\"#17221f\" stroke-width=\"2.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M-31 -53Q-17 -67 -3 -56L-8 -25 -22 -13 -35 -29Z\" fill=\"url(#moss)\" stroke=\"#354b34\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M12 -64Q5 -40 17 -18L9 5M-1 -54L5 -32\" fill=\"none\" stroke=\"#3d4630\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></svg>",
      "parts/chest.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-100 -115 210 240\"><defs><linearGradient id=\"bark\" x1=\"0%\" x2=\"100%\" y1=\"0%\" y2=\"65%\"><stop stop-color=\"#c6a66c\"/><stop offset=\".4\" stop-color=\"#8e7049\"/><stop offset=\"1\" stop-color=\"#414335\"/></linearGradient><linearGradient id=\"moss\" x1=\"0%\" x2=\"100%\" y1=\"0%\" y2=\"65%\"><stop stop-color=\"#c0c58a\"/><stop offset=\".38\" stop-color=\"#748d59\"/><stop offset=\"1\" stop-color=\"#31463a\"/></linearGradient></defs><path d=\"M-47 -6L-49 -34 -37 -57 -18 -74 13 -75 40 -62 53 -35 41 -6 19 15 -15 9Z\" fill=\"url(#moss)\" stroke=\"#17221f\" stroke-width=\"2.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M-32 -52L-10 -65 12 -56 28 -33 12 -12 -10 -21Z\" fill=\"url(#bark)\" stroke=\"#17221f\" stroke-width=\"2.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M-11 -58L-3 -65 13 -50 22 -34 3 -35Z\" fill=\"#c09b66\" stroke=\"#544c36\" stroke-width=\"1.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M-8 -33L4 -44 15 -32 8 -18 -4 -21Z\" fill=\"#294c42\" stroke=\"#17221f\" stroke-width=\"2.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M0 -34L5 -39 11 -32 4 -25Z\" fill=\"#91e1ac\" stroke=\"#c1e8b5\" stroke-width=\"1.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M-42 -26Q-24 -36 -17 -25M21 -14Q37 -25 40 -43\" fill=\"none\" stroke=\"#b3c084\" stroke-width=\"2.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><g transform=\"translate(-32 -50) rotate(-145) scale(0.85)\"><path d=\"M0 0Q7 -16 30 -13Q27 3 16 7Z\" fill=\"#77995b\" stroke=\"#17221f\" stroke-width=\"1.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M2 0L25 -9\" fill=\"none\" stroke=\"#b6c888\" stroke-width=\"1.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></g><g transform=\"translate(36 -46) rotate(-50) scale(0.7)\"><path d=\"M0 0Q7 -16 30 -13Q27 3 16 7Z\" fill=\"#77995b\" stroke=\"#17221f\" stroke-width=\"1.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M2 0L25 -9\" fill=\"none\" stroke=\"#b6c888\" stroke-width=\"1.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></g></svg>",
      "parts/neck.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-100 -115 210 240\"><defs><linearGradient id=\"bark\" x1=\"0%\" x2=\"100%\" y1=\"0%\" y2=\"65%\"><stop stop-color=\"#c6a66c\"/><stop offset=\".4\" stop-color=\"#8e7049\"/><stop offset=\"1\" stop-color=\"#414335\"/></linearGradient><linearGradient id=\"moss\" x1=\"0%\" x2=\"100%\" y1=\"0%\" y2=\"65%\"><stop stop-color=\"#c0c58a\"/><stop offset=\".38\" stop-color=\"#748d59\"/><stop offset=\"1\" stop-color=\"#31463a\"/></linearGradient></defs><g transform=\"rotate(-172.87)\"><path d=\"M-10.4 -8 Q-16 4 -13.28 7.74 L-10.4 18.87 Q-13 31.19 0 32.19 Q13 31.19 11.049999999999999 18.87 L12.48 7.74 Q16 0 9.28 -8Z\" fill=\"url(#bark)\" stroke=\"#17221f\" stroke-width=\"2.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M-8.48 1 Q-13.28 7.26 -4.29 16.45 L-5.2 21.19 L1.3 19.11 L3.2 6.29 L1.6 0Z\" fill=\"#b79b62\" stroke=\"none\" stroke-width=\"0\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M6.88 7Q3.2 7.5 5.98 14.03L2.86 21.77\" fill=\"none\" stroke=\"#394331\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M-7.52 5.32l10.4 8M-5.8500000000000005 15.48l11.700000000000001 6\" fill=\"none\" stroke=\"#495137\" stroke-width=\"1.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></g></svg>",
      "parts/head.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-100 -115 210 240\"><defs><linearGradient id=\"bark\" x1=\"0%\" x2=\"100%\" y1=\"0%\" y2=\"65%\"><stop stop-color=\"#c6a66c\"/><stop offset=\".4\" stop-color=\"#8e7049\"/><stop offset=\"1\" stop-color=\"#414335\"/></linearGradient><linearGradient id=\"moss\" x1=\"0%\" x2=\"100%\" y1=\"0%\" y2=\"65%\"><stop stop-color=\"#c0c58a\"/><stop offset=\".38\" stop-color=\"#748d59\"/><stop offset=\"1\" stop-color=\"#31463a\"/></linearGradient></defs><path d=\"M-40 8Q-48 -13 -38 -38L-22 -57 4 -63 32 -47 48 -21 43 10 27 35 0 41 -27 29Z\" fill=\"url(#bark)\" stroke=\"#17221f\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M-38 -29L-29 -47 -9 -57 15 -53 32 -34 17 -30 3 -42 -17 -34Z\" fill=\"#b8965e\" stroke=\"#574b35\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M-31 -9L-13 -21 2 -14 18 -22 41 -10 31 6 14 8 5 20 -10 13 -27 12Z\" fill=\"#2b3830\" stroke=\"#17221f\" stroke-width=\"2.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M-23 -9L-10 -12 -3 -5 -13 0 -22 -2Z\" fill=\"#8de9af\" stroke=\"#b9efb9\" stroke-width=\"1.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M13 -10L31 -13 34 -4 20 1Z\" fill=\"#8de9af\" stroke=\"#b9efb9\" stroke-width=\"1.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M11 -2L27 6 32 18 22 20 10 13Z\" fill=\"#8b754c\" stroke=\"#433e30\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M-12 19Q3 26 21 20\" fill=\"none\" stroke=\"#29352d\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M-25 -41L-20 -26 -28 -19M6 -52L2 -39 8 -31M34 -28L29 -20M-19 23L-11 31\" fill=\"none\" stroke=\"#4b4934\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M-38 -31L-61 -58 -57 -35 -44 -16Z\" fill=\"url(#moss)\" stroke=\"#17221f\" stroke-width=\"2.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M18 -51L28 -83 43 -74 40 -50 34 -39Z\" fill=\"url(#moss)\" stroke=\"#17221f\" stroke-width=\"2.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><g transform=\"translate(-19 -54) rotate(-125) scale(1.1)\"><path d=\"M0 0Q7 -16 30 -13Q27 3 16 7Z\" fill=\"#77995b\" stroke=\"#17221f\" stroke-width=\"1.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M2 0L25 -9\" fill=\"none\" stroke=\"#b6c888\" stroke-width=\"1.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></g><g transform=\"translate(7 -61) rotate(-82) scale(0.85)\"><path d=\"M0 0Q7 -16 30 -13Q27 3 16 7Z\" fill=\"#77995b\" stroke=\"#17221f\" stroke-width=\"1.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M2 0L25 -9\" fill=\"none\" stroke=\"#b6c888\" stroke-width=\"1.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></g><g transform=\"translate(30 -73) rotate(-42) scale(0.8)\"><path d=\"M0 0Q7 -16 30 -13Q27 3 16 7Z\" fill=\"#77995b\" stroke=\"#17221f\" stroke-width=\"1.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M2 0L25 -9\" fill=\"none\" stroke=\"#b6c888\" stroke-width=\"1.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></g><g transform=\"translate(-46 -38) rotate(145) scale(0.65)\"><path d=\"M0 0Q7 -16 30 -13Q27 3 16 7Z\" fill=\"#77995b\" stroke=\"#17221f\" stroke-width=\"1.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M2 0L25 -9\" fill=\"none\" stroke=\"#b6c888\" stroke-width=\"1.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></g></svg>",
      "parts/shoulder_l.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-100 -115 210 240\"><defs><linearGradient id=\"bark\" x1=\"0%\" x2=\"100%\" y1=\"0%\" y2=\"65%\"><stop stop-color=\"#c6a66c\"/><stop offset=\".4\" stop-color=\"#8e7049\"/><stop offset=\"1\" stop-color=\"#414335\"/></linearGradient><linearGradient id=\"moss\" x1=\"0%\" x2=\"100%\" y1=\"0%\" y2=\"65%\"><stop stop-color=\"#c0c58a\"/><stop offset=\".38\" stop-color=\"#748d59\"/><stop offset=\"1\" stop-color=\"#31463a\"/></linearGradient></defs><path d=\"M-23 -5Q-20 -23 1 -23Q20 -22 25 -3L14 19 -4 15 -22 11Z\" fill=\"url(#moss)\" stroke=\"#17221f\" stroke-width=\"2.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M-18 -9L-9 -25 9 -19 15 -8 -2 -2Z\" fill=\"#a1b673\" stroke=\"#40573a\" stroke-width=\"1.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><g transform=\"translate(-6 -17) rotate(-155) scale(0.68)\"><path d=\"M0 0Q7 -16 30 -13Q27 3 16 7Z\" fill=\"#77995b\" stroke=\"#17221f\" stroke-width=\"1.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M2 0L25 -9\" fill=\"none\" stroke=\"#b6c888\" stroke-width=\"1.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></g></svg>",
      "parts/upper_arm_l.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-100 -115 210 240\"><defs><linearGradient id=\"bark\" x1=\"0%\" x2=\"100%\" y1=\"0%\" y2=\"65%\"><stop stop-color=\"#c6a66c\"/><stop offset=\".4\" stop-color=\"#8e7049\"/><stop offset=\"1\" stop-color=\"#414335\"/></linearGradient><linearGradient id=\"moss\" x1=\"0%\" x2=\"100%\" y1=\"0%\" y2=\"65%\"><stop stop-color=\"#c0c58a\"/><stop offset=\".38\" stop-color=\"#748d59\"/><stop offset=\"1\" stop-color=\"#31463a\"/></linearGradient></defs><g transform=\"rotate(24.04)\"><path d=\"M-11.700000000000001 -8 Q-18 4 -14.94 22.78 L-9.600000000000001 55.52 Q-12 78.18 0 79.18 Q12 78.18 10.2 55.52 L14.040000000000001 22.78 Q18 0 10.44 -8Z\" fill=\"url(#bark)\" stroke=\"#17221f\" stroke-width=\"2.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M-9.540000000000001 1 Q-14.94 21.35 -3.96 48.4 L-4.800000000000001 68.18 L1.2000000000000002 56.23 L3.6 18.51 L1.8 0Z\" fill=\"#b79b62\" stroke=\"none\" stroke-width=\"0\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M7.74 7Q3.6 22.06 5.5200000000000005 41.28L2.64 64.06\" fill=\"none\" stroke=\"#394331\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M-8.459999999999999 15.66l11.700000000000001 8M-5.4 45.55l10.8 6\" fill=\"none\" stroke=\"#495137\" stroke-width=\"1.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M-13.5 1Q0 -11 10.799999999999999 3L8.1 13.52 0 9.25 -6.3 18.51Z\" fill=\"url(#moss)\" stroke=\"#384b35\" stroke-width=\"1.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></g></svg>",
      "parts/forearm_l.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-100 -115 210 240\"><defs><linearGradient id=\"bark\" x1=\"0%\" x2=\"100%\" y1=\"0%\" y2=\"65%\"><stop stop-color=\"#c6a66c\"/><stop offset=\".4\" stop-color=\"#8e7049\"/><stop offset=\"1\" stop-color=\"#414335\"/></linearGradient><linearGradient id=\"moss\" x1=\"0%\" x2=\"100%\" y1=\"0%\" y2=\"65%\"><stop stop-color=\"#c0c58a\"/><stop offset=\".38\" stop-color=\"#748d59\"/><stop offset=\"1\" stop-color=\"#31463a\"/></linearGradient></defs><g transform=\"rotate(23.5)\"><path d=\"M-9.75 -8 Q-15 4 -12.45 16.05 L-8 39.12 Q-10 57.16 0 58.16 Q10 57.16 8.5 39.12 L11.700000000000001 16.05 Q15 0 8.7 -8Z\" fill=\"url(#bark)\" stroke=\"#17221f\" stroke-width=\"2.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M-7.95 1 Q-12.45 15.05 -3.3000000000000003 34.11 L-4 47.16 L1 39.63 L3 13.04 L1.5 0Z\" fill=\"#b79b62\" stroke=\"none\" stroke-width=\"0\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M6.45 7Q3 15.55 4.6000000000000005 29.09L2.2 45.14\" fill=\"none\" stroke=\"#394331\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M-7.05 11.04l9.75 8M-4.5 32.1l9 6\" fill=\"none\" stroke=\"#495137\" stroke-width=\"1.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></g></svg>",
      "parts/wrist_l.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-100 -115 210 240\"><defs><linearGradient id=\"bark\" x1=\"0%\" x2=\"100%\" y1=\"0%\" y2=\"65%\"><stop stop-color=\"#c6a66c\"/><stop offset=\".4\" stop-color=\"#8e7049\"/><stop offset=\"1\" stop-color=\"#414335\"/></linearGradient><linearGradient id=\"moss\" x1=\"0%\" x2=\"100%\" y1=\"0%\" y2=\"65%\"><stop stop-color=\"#c0c58a\"/><stop offset=\".38\" stop-color=\"#748d59\"/><stop offset=\"1\" stop-color=\"#31463a\"/></linearGradient></defs><g transform=\"rotate(6.34)\"><path d=\"M-6.5 -8 Q-10 4 -8.299999999999999 5.8 L-7.2 14.13 Q-9 25.11 0 26.11 Q9 25.11 7.6499999999999995 14.13 L7.800000000000001 5.8 Q10 0 5.8 -8Z\" fill=\"url(#bark)\" stroke=\"#17221f\" stroke-width=\"2.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M-5.300000000000001 1 Q-8.299999999999999 5.43 -2.97 12.32 L-3.6 15.11 L0.9 14.31 L2 4.71 L1 0Z\" fill=\"#b79b62\" stroke=\"none\" stroke-width=\"0\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M4.3 7Q2 5.61 4.140000000000001 10.5L1.98 16.3\" fill=\"none\" stroke=\"#394331\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M-4.699999999999999 3.98l6.5 8M-4.05 11.59l8.1 6\" fill=\"none\" stroke=\"#495137\" stroke-width=\"1.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></g></svg>",
      "parts/hand_l.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-100 -115 210 240\"><defs><linearGradient id=\"bark\" x1=\"0%\" x2=\"100%\" y1=\"0%\" y2=\"65%\"><stop stop-color=\"#c6a66c\"/><stop offset=\".4\" stop-color=\"#8e7049\"/><stop offset=\"1\" stop-color=\"#414335\"/></linearGradient><linearGradient id=\"moss\" x1=\"0%\" x2=\"100%\" y1=\"0%\" y2=\"65%\"><stop stop-color=\"#c0c58a\"/><stop offset=\".38\" stop-color=\"#748d59\"/><stop offset=\"1\" stop-color=\"#31463a\"/></linearGradient></defs><path d=\"M-10 -7Q0 -12 10 -5L14 8 12 17 5 16 2 23 -5 19 -9 23 -14 15 -17 4Z\" fill=\"url(#bark)\" stroke=\"#17221f\" stroke-width=\"2.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M-10 8L-8 17M-2 8L-1 18M6 7L8 15\" fill=\"none\" stroke=\"#3e4030\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></svg>"
    }
  }
];
