// Editor-local goblin weapons and weapon-specific motions; not uploaded to the RPG asset server.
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
  },
  {
    "format": "rpg-character-bundle-v1",
    "serverAsset": {
      "id": "hunched_goblin_bentback",
      "version": 1,
      "state": "pending_review",
      "name": "佝偻哥布林 · 破牙",
      "character_id": "31f428ce-ab85-4589-ae29-43a33550a426",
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
      "id": "hunched_goblin_bentback",
      "name": "佝偻哥布林 · 破牙",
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
            "y": 335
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
            "y": 311
          },
          "rotationDeg": 0
        },
        "chest": {
          "restOffset": [
            0,
            -64
          ],
          "referencePivot": {
            "x": 313.782,
            "y": 262.937
          },
          "rotationDeg": 0
        },
        "neck": {
          "restOffset": [
            0,
            -60
          ],
          "referencePivot": {
            "x": 346.42,
            "y": 252.04
          },
          "rotationDeg": 0
        },
        "head": {
          "restOffset": [
            3,
            -24
          ],
          "referencePivot": {
            "x": 371.545,
            "y": 259.022
          },
          "rotationDeg": 0
        },
        "shoulder_l": {
          "restOffset": [
            -36,
            -47
          ],
          "referencePivot": {
            "x": 289.663,
            "y": 255.302
          },
          "rotationDeg": 0
        },
        "upper_arm_l": {
          "restOffset": [
            -17,
            9
          ],
          "referencePivot": {
            "x": 278.639,
            "y": 257.847
          },
          "rotationDeg": 0
        },
        "forearm_l": {
          "restOffset": [
            -29,
            65
          ],
          "referencePivot": {
            "x": 239.793,
            "y": 350.015
          },
          "rotationDeg": 0
        },
        "wrist_l": {
          "restOffset": [
            -20,
            46
          ],
          "referencePivot": {
            "x": 205.878,
            "y": 404.29
          },
          "rotationDeg": 0
        },
        "hand_l": {
          "restOffset": [
            -2,
            18
          ],
          "referencePivot": {
            "x": 195.28,
            "y": 421.251
          },
          "rotationDeg": 0
        },
        "shoulder_r": {
          "restOffset": [
            37,
            -48
          ],
          "referencePivot": {
            "x": 357.746,
            "y": 260.269
          },
          "rotationDeg": 0
        },
        "upper_arm_r": {
          "restOffset": [
            17,
            9
          ],
          "referencePivot": {
            "x": 364.861,
            "y": 276.682
          },
          "rotationDeg": 0
        },
        "forearm_r": {
          "restOffset": [
            29,
            65
          ],
          "referencePivot": {
            "x": 330.34,
            "y": 348.014
          },
          "rotationDeg": 0
        },
        "wrist_r": {
          "restOffset": [
            20,
            46
          ],
          "referencePivot": {
            "x": 314.057,
            "y": 404.254
          },
          "rotationDeg": 0
        },
        "hand_r": {
          "restOffset": [
            2,
            18
          ],
          "referencePivot": {
            "x": 306.836,
            "y": 422.932
          },
          "rotationDeg": 0
        },
        "thigh_l": {
          "restOffset": [
            -23,
            8
          ],
          "referencePivot": {
            "x": 279,
            "y": 340
          },
          "rotationDeg": 0
        },
        "shin_l": {
          "restOffset": [
            -8,
            102
          ],
          "referencePivot": {
            "x": 278.825,
            "y": 418.313
          },
          "rotationDeg": 0
        },
        "foot_l": {
          "restOffset": [
            -1,
            101
          ],
          "referencePivot": {
            "x": 272.955,
            "y": 492.107
          },
          "rotationDeg": 0
        },
        "toe_l": {
          "restOffset": [
            -3,
            20
          ],
          "referencePivot": {
            "x": 269.121,
            "y": 507.928
          },
          "rotationDeg": 0
        },
        "thigh_r": {
          "restOffset": [
            23,
            8
          ],
          "referencePivot": {
            "x": 321,
            "y": 340
          },
          "rotationDeg": 0
        },
        "shin_r": {
          "restOffset": [
            8,
            102
          ],
          "referencePivot": {
            "x": 321.175,
            "y": 418.313
          },
          "rotationDeg": 0
        },
        "foot_r": {
          "restOffset": [
            1,
            101
          ],
          "referencePivot": {
            "x": 327.045,
            "y": 492.107
          },
          "rotationDeg": 0
        },
        "toe_r": {
          "restOffset": [
            3,
            20
          ],
          "referencePivot": {
            "x": 330.879,
            "y": 507.928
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
            "x": -40,
            "y": -14,
            "width": 80,
            "height": 112
          },
          "zIndex": 0,
          "slot": "thigh_r",
          "description": "哥布林 thigh_r",
          "pivotReference": {
            "x": 321,
            "y": 340
          },
          "pathCount": 6
        },
        {
          "id": "shin_r",
          "boneId": "shin_r",
          "asset": "parts/shin_r.svg",
          "coordinateSpace": "bone_local",
          "bounds": {
            "x": -34,
            "y": -10,
            "width": 68,
            "height": 100
          },
          "zIndex": 10,
          "slot": "shin_r",
          "description": "哥布林 shin_r",
          "pivotReference": {
            "x": 321.175,
            "y": 418.313
          },
          "pathCount": 5
        },
        {
          "id": "foot_r",
          "boneId": "foot_r",
          "asset": "parts/foot_r.svg",
          "coordinateSpace": "bone_local",
          "bounds": {
            "x": -34,
            "y": -10,
            "width": 82,
            "height": 54
          },
          "zIndex": 20,
          "slot": "foot_r",
          "description": "哥布林 foot_r",
          "pivotReference": {
            "x": 327.045,
            "y": 492.107
          },
          "pathCount": 4
        },
        {
          "id": "toe_r",
          "boneId": "toe_r",
          "asset": "parts/toe_r.svg",
          "coordinateSpace": "bone_local",
          "bounds": {
            "x": -24,
            "y": -8,
            "width": 62,
            "height": 42
          },
          "zIndex": 30,
          "slot": "toe_r",
          "description": "哥布林 toe_r",
          "pivotReference": {
            "x": 330.879,
            "y": 507.928
          },
          "pathCount": 3
        },
        {
          "id": "shoulder_r",
          "boneId": "shoulder_r",
          "asset": "parts/shoulder_r.svg",
          "coordinateSpace": "bone_local",
          "bounds": {
            "x": -40,
            "y": -42,
            "width": 82,
            "height": 88
          },
          "zIndex": 40,
          "slot": "shoulder_r",
          "description": "哥布林 shoulder_r",
          "pivotReference": {
            "x": 357.746,
            "y": 260.269
          },
          "pathCount": 5
        },
        {
          "id": "upper_arm_r",
          "boneId": "upper_arm_r",
          "asset": "parts/upper_arm_r.svg",
          "coordinateSpace": "bone_local",
          "bounds": {
            "x": -30,
            "y": -10,
            "width": 60,
            "height": 94
          },
          "zIndex": 50,
          "slot": "upper_arm_r",
          "description": "哥布林 upper_arm_r",
          "pivotReference": {
            "x": 364.861,
            "y": 276.682
          },
          "pathCount": 5
        },
        {
          "id": "forearm_r",
          "boneId": "forearm_r",
          "asset": "parts/forearm_r.svg",
          "coordinateSpace": "bone_local",
          "bounds": {
            "x": -34,
            "y": -10,
            "width": 68,
            "height": 116
          },
          "zIndex": 60,
          "slot": "forearm_r",
          "description": "哥布林 forearm_r",
          "pivotReference": {
            "x": 330.34,
            "y": 348.014
          },
          "pathCount": 5
        },
        {
          "id": "wrist_r",
          "boneId": "wrist_r",
          "asset": "parts/wrist_r.svg",
          "coordinateSpace": "bone_local",
          "bounds": {
            "x": -22,
            "y": -8,
            "width": 44,
            "height": 42
          },
          "zIndex": 70,
          "slot": "wrist_r",
          "description": "哥布林 wrist_r",
          "pivotReference": {
            "x": 314.057,
            "y": 404.254
          },
          "pathCount": 3
        },
        {
          "id": "hand_r",
          "boneId": "hand_r",
          "asset": "parts/hand_r.svg",
          "coordinateSpace": "bone_local",
          "bounds": {
            "x": -34,
            "y": -22,
            "width": 72,
            "height": 92
          },
          "zIndex": 80,
          "slot": "hand_r",
          "description": "哥布林 hand_r",
          "pivotReference": {
            "x": 306.836,
            "y": 422.932
          },
          "pathCount": 5
        },
        {
          "id": "thigh_l",
          "boneId": "thigh_l",
          "asset": "parts/thigh_l.svg",
          "coordinateSpace": "bone_local",
          "bounds": {
            "x": -40,
            "y": -14,
            "width": 80,
            "height": 112
          },
          "zIndex": 90,
          "slot": "thigh_l",
          "description": "哥布林 thigh_l",
          "pivotReference": {
            "x": 279,
            "y": 340
          },
          "pathCount": 6
        },
        {
          "id": "shin_l",
          "boneId": "shin_l",
          "asset": "parts/shin_l.svg",
          "coordinateSpace": "bone_local",
          "bounds": {
            "x": -34,
            "y": -10,
            "width": 68,
            "height": 100
          },
          "zIndex": 100,
          "slot": "shin_l",
          "description": "哥布林 shin_l",
          "pivotReference": {
            "x": 278.825,
            "y": 418.313
          },
          "pathCount": 5
        },
        {
          "id": "foot_l",
          "boneId": "foot_l",
          "asset": "parts/foot_l.svg",
          "coordinateSpace": "bone_local",
          "bounds": {
            "x": -34,
            "y": -10,
            "width": 82,
            "height": 54
          },
          "zIndex": 110,
          "slot": "foot_l",
          "description": "哥布林 foot_l",
          "pivotReference": {
            "x": 272.955,
            "y": 492.107
          },
          "pathCount": 4
        },
        {
          "id": "toe_l",
          "boneId": "toe_l",
          "asset": "parts/toe_l.svg",
          "coordinateSpace": "bone_local",
          "bounds": {
            "x": -24,
            "y": -8,
            "width": 62,
            "height": 42
          },
          "zIndex": 120,
          "slot": "toe_l",
          "description": "哥布林 toe_l",
          "pivotReference": {
            "x": 269.121,
            "y": 507.928
          },
          "pathCount": 3
        },
        {
          "id": "pelvis",
          "boneId": "pelvis",
          "asset": "parts/pelvis.svg",
          "coordinateSpace": "bone_local",
          "bounds": {
            "x": -70,
            "y": -42,
            "width": 140,
            "height": 112
          },
          "zIndex": 130,
          "slot": "pelvis",
          "description": "哥布林 pelvis",
          "pivotReference": {
            "x": 300,
            "y": 335
          },
          "pathCount": 5
        },
        {
          "id": "spine_lower",
          "boneId": "spine_lower",
          "asset": "parts/spine_lower.svg",
          "coordinateSpace": "bone_local",
          "bounds": {
            "x": -62,
            "y": -112,
            "width": 124,
            "height": 132
          },
          "zIndex": 140,
          "slot": "spine_lower",
          "description": "哥布林 spine_lower",
          "pivotReference": {
            "x": 300,
            "y": 311
          },
          "pathCount": 5
        },
        {
          "id": "chest",
          "boneId": "chest",
          "asset": "parts/chest.svg",
          "coordinateSpace": "bone_local",
          "bounds": {
            "x": -82,
            "y": -116,
            "width": 164,
            "height": 158
          },
          "zIndex": 150,
          "slot": "chest",
          "description": "哥布林 chest",
          "pivotReference": {
            "x": 313.782,
            "y": 262.937
          },
          "pathCount": 9
        },
        {
          "id": "neck",
          "boneId": "neck",
          "asset": "parts/neck.svg",
          "coordinateSpace": "bone_local",
          "bounds": {
            "x": -38,
            "y": -58,
            "width": 76,
            "height": 80
          },
          "zIndex": 160,
          "slot": "neck",
          "description": "哥布林 neck",
          "pivotReference": {
            "x": 346.42,
            "y": 252.04
          },
          "pathCount": 3
        },
        {
          "id": "head",
          "boneId": "head",
          "asset": "parts/head.svg",
          "coordinateSpace": "bone_local",
          "bounds": {
            "x": -100,
            "y": -105,
            "width": 200,
            "height": 178
          },
          "zIndex": 170,
          "slot": "head",
          "description": "哥布林 head",
          "pivotReference": {
            "x": 371.545,
            "y": 259.022
          },
          "pathCount": 18
        },
        {
          "id": "shoulder_l",
          "boneId": "shoulder_l",
          "asset": "parts/shoulder_l.svg",
          "coordinateSpace": "bone_local",
          "bounds": {
            "x": -40,
            "y": -42,
            "width": 82,
            "height": 88
          },
          "zIndex": 180,
          "slot": "shoulder_l",
          "description": "哥布林 shoulder_l",
          "pivotReference": {
            "x": 289.663,
            "y": 255.302
          },
          "pathCount": 4
        },
        {
          "id": "upper_arm_l",
          "boneId": "upper_arm_l",
          "asset": "parts/upper_arm_l.svg",
          "coordinateSpace": "bone_local",
          "bounds": {
            "x": -30,
            "y": -10,
            "width": 60,
            "height": 94
          },
          "zIndex": 190,
          "slot": "upper_arm_l",
          "description": "哥布林 upper_arm_l",
          "pivotReference": {
            "x": 278.639,
            "y": 257.847
          },
          "pathCount": 5
        },
        {
          "id": "forearm_l",
          "boneId": "forearm_l",
          "asset": "parts/forearm_l.svg",
          "coordinateSpace": "bone_local",
          "bounds": {
            "x": -34,
            "y": -24,
            "width": 68,
            "height": 130
          },
          "zIndex": 200,
          "slot": "forearm_l",
          "description": "哥布林 forearm_l",
          "pivotReference": {
            "x": 239.793,
            "y": 350.015
          },
          "pathCount": 5
        },
        {
          "id": "wrist_l",
          "boneId": "wrist_l",
          "asset": "parts/wrist_l.svg",
          "coordinateSpace": "bone_local",
          "bounds": {
            "x": -22,
            "y": -8,
            "width": 44,
            "height": 42
          },
          "zIndex": 210,
          "slot": "wrist_l",
          "description": "哥布林 wrist_l",
          "pivotReference": {
            "x": 205.878,
            "y": 404.29
          },
          "pathCount": 3
        },
        {
          "id": "hand_l",
          "boneId": "hand_l",
          "asset": "parts/hand_l.svg",
          "coordinateSpace": "bone_local",
          "bounds": {
            "x": -34,
            "y": -22,
            "width": 72,
            "height": 92
          },
          "zIndex": 220,
          "slot": "hand_l",
          "description": "哥布林 hand_l",
          "pivotReference": {
            "x": 195.28,
            "y": 421.251
          },
          "pathCount": 5
        },
        {
          "id": "weapon_dagger",
          "boneId": "hand_r",
          "asset": "weapons/goblin_dagger.svg",
          "coordinateSpace": "bone_local",
          "bounds": {
            "x": -38,
            "y": -72,
            "width": 170,
            "height": 150
          },
          "zIndex": 230,
          "slot": "weapon",
          "weaponId": "goblin_dagger",
          "description": "轻巧的缺口铁刃，贴身快速刺击。"
        },
        {
          "id": "weapon_club",
          "boneId": "hand_r",
          "asset": "weapons/goblin_club.svg",
          "coordinateSpace": "bone_local",
          "bounds": {
            "x": -38,
            "y": -120,
            "width": 180,
            "height": 190
          },
          "zIndex": 231,
          "slot": "weapon",
          "weaponId": "goblin_club",
          "description": "沉重粗糙的木棒，蓄力后向下猛砸。"
        },
        {
          "id": "weapon_spear",
          "boneId": "hand_r",
          "asset": "weapons/goblin_spear.svg",
          "coordinateSpace": "bone_local",
          "bounds": {
            "x": -40,
            "y": -125,
            "width": 270,
            "height": 200
          },
          "zIndex": 232,
          "slot": "weapon",
          "weaponId": "goblin_spear",
          "description": "用麻绳缠住裂杆的短矛，向前直刺。"
        },
        {
          "id": "weapon_axe",
          "boneId": "hand_r",
          "asset": "weapons/goblin_axe.svg",
          "coordinateSpace": "bone_local",
          "bounds": {
            "x": -40,
            "y": -110,
            "width": 190,
            "height": 190
          },
          "zIndex": 233,
          "slot": "weapon",
          "weaponId": "goblin_axe",
          "description": "斧刃豁口明显，擅长侧身劈砍。"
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
        "hand_l",
        "weapon_dagger",
        "weapon_club",
        "weapon_spear",
        "weapon_axe"
      ],
      "appearance": {
        "style": "手绘感粗粝哥布林",
        "palette": [
          "#1e2920",
          "#879b53",
          "#61783f",
          "#a87648",
          "#765034",
          "#eee0b4",
          "#e6c46d"
        ],
        "notes": "右前3/4视角；橄榄绿皮肤、巨大前倾脑袋、长尖耳与獠牙、隆起驼背、长臂短腿、破旧皮甲和爪状手。厚墨色轮廓、粗粝色块与局部暖色高光。"
      },
      "boneOverrides": {
        "pelvis": {
          "offsetY": 35
        },
        "spine_lower": {
          "offsetY": 10,
          "rotationDeg": 16
        },
        "chest": {
          "offsetY": 14,
          "rotationDeg": 20
        },
        "neck": {
          "offsetX": 20,
          "offsetY": 32,
          "rotationDeg": 12
        },
        "head": {
          "offsetX": 19,
          "offsetY": 10,
          "rotationDeg": -42
        },
        "shoulder_l": {
          "offsetX": 12,
          "offsetY": 55,
          "rotationDeg": -4
        },
        "upper_arm_l": {
          "offsetX": 9,
          "offsetY": -1,
          "rotationDeg": -8
        },
        "forearm_l": {
          "offsetX": 31,
          "offsetY": 17,
          "rotationDeg": 8
        },
        "wrist_l": {
          "offsetX": 20,
          "offsetY": 18
        },
        "hand_l": {
          "offsetX": 2,
          "offsetY": 2
        },
        "shoulder_r": {
          "offsetX": -3,
          "offsetY": 20,
          "rotationDeg": 4
        },
        "upper_arm_r": {
          "offsetX": -1,
          "offsetY": -1,
          "rotationDeg": -4
        },
        "forearm_r": {
          "offsetX": -15,
          "offsetY": 13,
          "rotationDeg": -12
        },
        "wrist_r": {
          "offsetX": -12,
          "offsetY": 12
        },
        "hand_r": {
          "offsetX": -1,
          "offsetY": 2
        },
        "thigh_l": {
          "offsetX": 2,
          "offsetY": -3,
          "rotationDeg": -5
        },
        "shin_l": {
          "offsetX": 1,
          "offsetY": -24,
          "rotationDeg": 8
        },
        "foot_l": {
          "offsetX": -1,
          "offsetY": -27
        },
        "toe_l": {
          "offsetY": -4
        },
        "thigh_r": {
          "offsetX": -2,
          "offsetY": -3,
          "rotationDeg": 5
        },
        "shin_r": {
          "offsetX": -1,
          "offsetY": -24,
          "rotationDeg": -8
        },
        "foot_r": {
          "offsetX": 1,
          "offsetY": -27
        },
        "toe_r": {
          "offsetY": -4
        }
      },
      "weapons": [
        {
          "id": "goblin_dagger",
          "name": "缺口短刃",
          "type": "dagger",
          "asset": "weapons/goblin_dagger.svg",
          "attachBoneId": "hand_r",
          "offset": {
            "x": -2,
            "y": 1,
            "rotationDeg": 0,
            "scaleX": 1,
            "scaleY": 1
          },
          "description": "轻巧的缺口铁刃，贴身快速刺击。",
          "bounds": {
            "x": -38,
            "y": -72,
            "width": 170,
            "height": 150
          },
          "grip": {
            "mode": "perpendicular_to_attachment_edge",
            "attachmentEdge": [
              "wrist_r",
              "hand_r"
            ],
            "point": {
              "x": 12,
              "y": 19
            },
            "handAnchor": {
              "x": 0,
              "y": 8
            },
            "axisStart": {
              "x": 20,
              "y": -13
            },
            "axisEnd": {
              "x": 112,
              "y": -61
            }
          }
        },
        {
          "id": "goblin_club",
          "name": "榆木棒",
          "type": "club",
          "asset": "weapons/goblin_club.svg",
          "attachBoneId": "hand_r",
          "offset": {
            "x": -3,
            "y": 2,
            "rotationDeg": 0,
            "scaleX": 1,
            "scaleY": 1
          },
          "description": "沉重粗糙的木棒，蓄力后向下猛砸。",
          "bounds": {
            "x": -38,
            "y": -120,
            "width": 180,
            "height": 190
          },
          "grip": {
            "mode": "perpendicular_to_attachment_edge",
            "attachmentEdge": [
              "wrist_r",
              "hand_r"
            ],
            "point": {
              "x": 30,
              "y": 8
            },
            "handAnchor": {
              "x": 0,
              "y": 8
            },
            "axisStart": {
              "x": 5,
              "y": 59
            },
            "axisEnd": {
              "x": 88,
              "y": -72
            }
          }
        },
        {
          "id": "goblin_spear",
          "name": "裂杆短矛",
          "type": "spear",
          "asset": "weapons/goblin_spear.svg",
          "attachBoneId": "hand_r",
          "offset": {
            "x": -5,
            "y": 1,
            "rotationDeg": 0,
            "scaleX": 0.92,
            "scaleY": 0.92
          },
          "description": "用麻绳缠住裂杆的短矛，向前直刺。",
          "bounds": {
            "x": -40,
            "y": -125,
            "width": 270,
            "height": 200
          },
          "grip": {
            "mode": "perpendicular_to_attachment_edge",
            "attachmentEdge": [
              "wrist_r",
              "hand_r"
            ],
            "point": {
              "x": 24,
              "y": 30
            },
            "handAnchor": {
              "x": 0,
              "y": 8
            },
            "axisStart": {
              "x": -7,
              "y": 61
            },
            "axisEnd": {
              "x": 221,
              "y": -101
            }
          }
        },
        {
          "id": "goblin_axe",
          "name": "豁口手斧",
          "type": "axe",
          "asset": "weapons/goblin_axe.svg",
          "attachBoneId": "hand_r",
          "offset": {
            "x": -2,
            "y": 1,
            "rotationDeg": 0,
            "scaleX": 1,
            "scaleY": 1
          },
          "description": "斧刃豁口明显，擅长侧身劈砍。",
          "bounds": {
            "x": -40,
            "y": -110,
            "width": 190,
            "height": 190
          },
          "grip": {
            "mode": "perpendicular_to_attachment_edge",
            "attachmentEdge": [
              "wrist_r",
              "hand_r"
            ],
            "point": {
              "x": 35,
              "y": 12
            },
            "handAnchor": {
              "x": 0,
              "y": 8
            },
            "axisStart": {
              "x": 5,
              "y": 59
            },
            "axisEnd": {
              "x": 100,
              "y": -55
            }
          }
        }
      ]
    },
    "files": {
      "parts/thigh_r.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-40 -14 80 112\"><defs>\n<linearGradient id=\"skin\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"80%\"><stop offset=\"0\" stop-color=\"#b6bf76\"/><stop offset=\".35\" stop-color=\"#879b53\"/><stop offset=\".72\" stop-color=\"#61783f\"/><stop offset=\"1\" stop-color=\"#394c32\"/></linearGradient>\n<linearGradient id=\"skinDark\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#82934e\"/><stop offset=\"1\" stop-color=\"#34462f\"/></linearGradient>\n<linearGradient id=\"leather\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#a87648\"/><stop offset=\".5\" stop-color=\"#765034\"/><stop offset=\"1\" stop-color=\"#493727\"/></linearGradient>\n<linearGradient id=\"cloth\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#9c794a\"/><stop offset=\".55\" stop-color=\"#66503a\"/><stop offset=\"1\" stop-color=\"#3d392d\"/></linearGradient>\n<linearGradient id=\"bone\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#eee0b4\"/><stop offset=\"1\" stop-color=\"#a9986b\"/></linearGradient>\n</defs>\n<path d=\"M-20 -7Q-31 7 -25 30L-17 69Q-19 91 -5 98Q11 104 21 88L24 57Q31 24 17 -5Q0 -16 -20 -7Z\" fill=\"url(#skinDark)\" stroke=\"#1e2920\" stroke-width=\"3.5\" stroke-linejoin=\"round\"/>\n<path d=\"M-15 4Q-23 24 -12 48L-5 76Q3 84 12 72L15 43Q20 17 8 0Z\" fill=\"#8a9a50\" opacity=\".9\"/>\n<path d=\"M-23 28Q-7 17 20 30L17 45Q-2 53 -18 44Z\" fill=\"url(#leather)\" stroke=\"#1e2920\" stroke-width=\"2.5\"/>\n<path d=\"M-16 31L10 41M-10 25L15 35\" stroke=\"#c39a60\" stroke-width=\"2\" opacity=\".8\"/>\n<path d=\"M-10 60Q-1 67 12 59M-8 76L5 83\" fill=\"none\" stroke=\"#405535\" stroke-width=\"2.4\" stroke-linecap=\"round\"/>\n<path d=\"M-25 12L-18 17M19 9L24 15\" stroke=\"#c0bd79\" stroke-width=\"2\" stroke-linecap=\"round\"/></svg>",
      "parts/thigh_l.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-40 -14 80 112\"><defs>\n<linearGradient id=\"skin\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"80%\"><stop offset=\"0\" stop-color=\"#b6bf76\"/><stop offset=\".35\" stop-color=\"#879b53\"/><stop offset=\".72\" stop-color=\"#61783f\"/><stop offset=\"1\" stop-color=\"#394c32\"/></linearGradient>\n<linearGradient id=\"skinDark\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#82934e\"/><stop offset=\"1\" stop-color=\"#34462f\"/></linearGradient>\n<linearGradient id=\"leather\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#a87648\"/><stop offset=\".5\" stop-color=\"#765034\"/><stop offset=\"1\" stop-color=\"#493727\"/></linearGradient>\n<linearGradient id=\"cloth\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#9c794a\"/><stop offset=\".55\" stop-color=\"#66503a\"/><stop offset=\"1\" stop-color=\"#3d392d\"/></linearGradient>\n<linearGradient id=\"bone\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#eee0b4\"/><stop offset=\"1\" stop-color=\"#a9986b\"/></linearGradient>\n</defs>\n<path d=\"M-20 -7Q-31 7 -25 30L-17 69Q-19 91 -5 98Q11 104 21 88L24 57Q31 24 17 -5Q0 -16 -20 -7Z\" fill=\"url(#skin)\" stroke=\"#1e2920\" stroke-width=\"3.5\" stroke-linejoin=\"round\"/>\n<path d=\"M-15 4Q-23 24 -12 48L-5 76Q3 84 12 72L15 43Q20 17 8 0Z\" fill=\"#a1ad61\" opacity=\".9\"/>\n<path d=\"M-23 28Q-7 17 20 30L17 45Q-2 53 -18 44Z\" fill=\"url(#leather)\" stroke=\"#1e2920\" stroke-width=\"2.5\"/>\n<path d=\"M-16 31L10 41M-10 25L15 35\" stroke=\"#c39a60\" stroke-width=\"2\" opacity=\".8\"/>\n<path d=\"M-10 60Q-1 67 12 59M-8 76L5 83\" fill=\"none\" stroke=\"#405535\" stroke-width=\"2.4\" stroke-linecap=\"round\"/>\n<path d=\"M-25 12L-18 17M19 9L24 15\" stroke=\"#c0bd79\" stroke-width=\"2\" stroke-linecap=\"round\"/></svg>",
      "parts/shin_r.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-34 -10 68 100\"><defs>\n<linearGradient id=\"skin\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"80%\"><stop offset=\"0\" stop-color=\"#b6bf76\"/><stop offset=\".35\" stop-color=\"#879b53\"/><stop offset=\".72\" stop-color=\"#61783f\"/><stop offset=\"1\" stop-color=\"#394c32\"/></linearGradient>\n<linearGradient id=\"skinDark\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#82934e\"/><stop offset=\"1\" stop-color=\"#34462f\"/></linearGradient>\n<linearGradient id=\"leather\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#a87648\"/><stop offset=\".5\" stop-color=\"#765034\"/><stop offset=\"1\" stop-color=\"#493727\"/></linearGradient>\n<linearGradient id=\"cloth\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#9c794a\"/><stop offset=\".55\" stop-color=\"#66503a\"/><stop offset=\"1\" stop-color=\"#3d392d\"/></linearGradient>\n<linearGradient id=\"bone\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#eee0b4\"/><stop offset=\"1\" stop-color=\"#a9986b\"/></linearGradient>\n</defs>\n<path d=\"M-15 -6Q-26 5 -20 26L-14 65Q-20 83 -8 91Q6 98 17 82L18 54Q24 18 12 -5Q-1 -13 -15 -6Z\" fill=\"url(#skinDark)\" stroke=\"#1e2920\" stroke-width=\"3.2\" stroke-linejoin=\"round\"/>\n<path d=\"M-9 5Q-16 27 -6 51L-4 77Q5 81 10 65L13 36Q16 13 5 2Z\" fill=\"#8f9e54\"/>\n<path d=\"M-18 30Q-2 22 18 32L16 43Q-2 49 -16 42Z\" fill=\"url(#cloth)\" stroke=\"#1e2920\" stroke-width=\"2.2\"/>\n<path d=\"M-13 34L12 41M-15 40L8 46\" stroke=\"#d0b17a\" stroke-width=\"2\"/>\n<path d=\"M-5 56L5 61M-6 68L5 73\" stroke=\"#405333\" stroke-width=\"2\" stroke-linecap=\"round\"/></svg>",
      "parts/shin_l.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-34 -10 68 100\"><defs>\n<linearGradient id=\"skin\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"80%\"><stop offset=\"0\" stop-color=\"#b6bf76\"/><stop offset=\".35\" stop-color=\"#879b53\"/><stop offset=\".72\" stop-color=\"#61783f\"/><stop offset=\"1\" stop-color=\"#394c32\"/></linearGradient>\n<linearGradient id=\"skinDark\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#82934e\"/><stop offset=\"1\" stop-color=\"#34462f\"/></linearGradient>\n<linearGradient id=\"leather\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#a87648\"/><stop offset=\".5\" stop-color=\"#765034\"/><stop offset=\"1\" stop-color=\"#493727\"/></linearGradient>\n<linearGradient id=\"cloth\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#9c794a\"/><stop offset=\".55\" stop-color=\"#66503a\"/><stop offset=\"1\" stop-color=\"#3d392d\"/></linearGradient>\n<linearGradient id=\"bone\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#eee0b4\"/><stop offset=\"1\" stop-color=\"#a9986b\"/></linearGradient>\n</defs>\n<path d=\"M-15 -6Q-26 5 -20 26L-14 65Q-20 83 -8 91Q6 98 17 82L18 54Q24 18 12 -5Q-1 -13 -15 -6Z\" fill=\"url(#skin)\" stroke=\"#1e2920\" stroke-width=\"3.2\" stroke-linejoin=\"round\"/>\n<path d=\"M-9 5Q-16 27 -6 51L-4 77Q5 81 10 65L13 36Q16 13 5 2Z\" fill=\"#a5b265\"/>\n<path d=\"M-18 30Q-2 22 18 32L16 43Q-2 49 -16 42Z\" fill=\"url(#cloth)\" stroke=\"#1e2920\" stroke-width=\"2.2\"/>\n<path d=\"M-13 34L12 41M-15 40L8 46\" stroke=\"#d0b17a\" stroke-width=\"2\"/>\n<path d=\"M-5 56L5 61M-6 68L5 73\" stroke=\"#405333\" stroke-width=\"2\" stroke-linecap=\"round\"/></svg>",
      "parts/foot_r.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-34 -10 82 54\"><defs>\n<linearGradient id=\"skin\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"80%\"><stop offset=\"0\" stop-color=\"#b6bf76\"/><stop offset=\".35\" stop-color=\"#879b53\"/><stop offset=\".72\" stop-color=\"#61783f\"/><stop offset=\"1\" stop-color=\"#394c32\"/></linearGradient>\n<linearGradient id=\"skinDark\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#82934e\"/><stop offset=\"1\" stop-color=\"#34462f\"/></linearGradient>\n<linearGradient id=\"leather\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#a87648\"/><stop offset=\".5\" stop-color=\"#765034\"/><stop offset=\"1\" stop-color=\"#493727\"/></linearGradient>\n<linearGradient id=\"cloth\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#9c794a\"/><stop offset=\".55\" stop-color=\"#66503a\"/><stop offset=\"1\" stop-color=\"#3d392d\"/></linearGradient>\n<linearGradient id=\"bone\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#eee0b4\"/><stop offset=\"1\" stop-color=\"#a9986b\"/></linearGradient>\n</defs>\n<path d=\"M-13 -6Q2 -13 14 -3L23 12Q35 16 42 25Q46 36 33 41L-11 36Q-27 30 -24 16Z\" fill=\"url(#skinDark)\" stroke=\"#1e2920\" stroke-width=\"3.3\" stroke-linejoin=\"round\"/>\n<path d=\"M-9 2Q8 -5 18 9L33 26Q16 31 -8 22Z\" fill=\"#8b9b51\"/>\n<path d=\"M18 17Q32 16 42 27L36 34L18 31Z\" fill=\"url(#leather)\" stroke=\"#1e2920\" stroke-width=\"2\"/>\n<path d=\"M-10 28Q6 35 30 31\" fill=\"none\" stroke=\"#c1b477\" stroke-width=\"2.2\"/></svg>",
      "parts/foot_l.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-34 -10 82 54\"><defs>\n<linearGradient id=\"skin\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"80%\"><stop offset=\"0\" stop-color=\"#b6bf76\"/><stop offset=\".35\" stop-color=\"#879b53\"/><stop offset=\".72\" stop-color=\"#61783f\"/><stop offset=\"1\" stop-color=\"#394c32\"/></linearGradient>\n<linearGradient id=\"skinDark\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#82934e\"/><stop offset=\"1\" stop-color=\"#34462f\"/></linearGradient>\n<linearGradient id=\"leather\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#a87648\"/><stop offset=\".5\" stop-color=\"#765034\"/><stop offset=\"1\" stop-color=\"#493727\"/></linearGradient>\n<linearGradient id=\"cloth\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#9c794a\"/><stop offset=\".55\" stop-color=\"#66503a\"/><stop offset=\"1\" stop-color=\"#3d392d\"/></linearGradient>\n<linearGradient id=\"bone\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#eee0b4\"/><stop offset=\"1\" stop-color=\"#a9986b\"/></linearGradient>\n</defs>\n<path d=\"M-13 -6Q2 -13 14 -3L23 12Q35 16 42 25Q46 36 33 41L-11 36Q-27 30 -24 16Z\" fill=\"url(#skin)\" stroke=\"#1e2920\" stroke-width=\"3.3\" stroke-linejoin=\"round\"/>\n<path d=\"M-9 2Q8 -5 18 9L33 26Q16 31 -8 22Z\" fill=\"#a4b264\"/>\n<path d=\"M18 17Q32 16 42 27L36 34L18 31Z\" fill=\"url(#leather)\" stroke=\"#1e2920\" stroke-width=\"2\"/>\n<path d=\"M-10 28Q6 35 30 31\" fill=\"none\" stroke=\"#c1b477\" stroke-width=\"2.2\"/></svg>",
      "parts/toe_r.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-24 -8 62 42\"><defs>\n<linearGradient id=\"skin\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"80%\"><stop offset=\"0\" stop-color=\"#b6bf76\"/><stop offset=\".35\" stop-color=\"#879b53\"/><stop offset=\".72\" stop-color=\"#61783f\"/><stop offset=\"1\" stop-color=\"#394c32\"/></linearGradient>\n<linearGradient id=\"skinDark\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#82934e\"/><stop offset=\"1\" stop-color=\"#34462f\"/></linearGradient>\n<linearGradient id=\"leather\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#a87648\"/><stop offset=\".5\" stop-color=\"#765034\"/><stop offset=\"1\" stop-color=\"#493727\"/></linearGradient>\n<linearGradient id=\"cloth\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#9c794a\"/><stop offset=\".55\" stop-color=\"#66503a\"/><stop offset=\"1\" stop-color=\"#3d392d\"/></linearGradient>\n<linearGradient id=\"bone\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#eee0b4\"/><stop offset=\"1\" stop-color=\"#a9986b\"/></linearGradient>\n</defs>\n<path d=\"M-13 1Q-3 -8 10 -1L25 8Q31 14 25 22L13 27L-8 20Z\" fill=\"url(#skinDark)\" stroke=\"#1e2920\" stroke-width=\"3\" stroke-linejoin=\"round\"/>\n<path d=\"M8 10L25 13L30 19L23 23L13 19Z\" fill=\"url(#bone)\" stroke=\"#564d34\" stroke-width=\"1.8\"/>\n<path d=\"M-6 13L1 19M3 9L9 17\" stroke=\"#425335\" stroke-width=\"2\"/></svg>",
      "parts/toe_l.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-24 -8 62 42\"><defs>\n<linearGradient id=\"skin\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"80%\"><stop offset=\"0\" stop-color=\"#b6bf76\"/><stop offset=\".35\" stop-color=\"#879b53\"/><stop offset=\".72\" stop-color=\"#61783f\"/><stop offset=\"1\" stop-color=\"#394c32\"/></linearGradient>\n<linearGradient id=\"skinDark\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#82934e\"/><stop offset=\"1\" stop-color=\"#34462f\"/></linearGradient>\n<linearGradient id=\"leather\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#a87648\"/><stop offset=\".5\" stop-color=\"#765034\"/><stop offset=\"1\" stop-color=\"#493727\"/></linearGradient>\n<linearGradient id=\"cloth\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#9c794a\"/><stop offset=\".55\" stop-color=\"#66503a\"/><stop offset=\"1\" stop-color=\"#3d392d\"/></linearGradient>\n<linearGradient id=\"bone\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#eee0b4\"/><stop offset=\"1\" stop-color=\"#a9986b\"/></linearGradient>\n</defs>\n<path d=\"M-13 1Q-3 -8 10 -1L25 8Q31 14 25 22L13 27L-8 20Z\" fill=\"url(#skin)\" stroke=\"#1e2920\" stroke-width=\"3\" stroke-linejoin=\"round\"/>\n<path d=\"M8 10L25 13L30 19L23 23L13 19Z\" fill=\"url(#bone)\" stroke=\"#564d34\" stroke-width=\"1.8\"/>\n<path d=\"M-6 13L1 19M3 9L9 17\" stroke=\"#425335\" stroke-width=\"2\"/></svg>",
      "parts/pelvis.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-70 -42 140 112\"><defs>\n<linearGradient id=\"skin\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"80%\"><stop offset=\"0\" stop-color=\"#b6bf76\"/><stop offset=\".35\" stop-color=\"#879b53\"/><stop offset=\".72\" stop-color=\"#61783f\"/><stop offset=\"1\" stop-color=\"#394c32\"/></linearGradient>\n<linearGradient id=\"skinDark\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#82934e\"/><stop offset=\"1\" stop-color=\"#34462f\"/></linearGradient>\n<linearGradient id=\"leather\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#a87648\"/><stop offset=\".5\" stop-color=\"#765034\"/><stop offset=\"1\" stop-color=\"#493727\"/></linearGradient>\n<linearGradient id=\"cloth\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#9c794a\"/><stop offset=\".55\" stop-color=\"#66503a\"/><stop offset=\"1\" stop-color=\"#3d392d\"/></linearGradient>\n<linearGradient id=\"bone\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#eee0b4\"/><stop offset=\"1\" stop-color=\"#a9986b\"/></linearGradient>\n</defs>\n<path d=\"M-48 -22Q-27 -40 -3 -31Q22 -40 47 -19L42 14Q28 43 5 52L-22 43Q-47 27 -49 3Z\" fill=\"url(#skinDark)\" stroke=\"#1e2920\" stroke-width=\"3.5\" stroke-linejoin=\"round\"/>\n<path d=\"M-47 -10Q-15 -25 40 -8L35 8Q7 20 -35 10Z\" fill=\"url(#leather)\" stroke=\"#1e2920\" stroke-width=\"3\"/>\n<path d=\"M-44 4L-38 38L-19 30L-10 58L6 38L24 57L39 28L38 2Q7 16 -44 4Z\" fill=\"url(#cloth)\" stroke=\"#1e2920\" stroke-width=\"3\" stroke-linejoin=\"round\"/>\n<path d=\"M-37 16L-26 39L-18 29L-11 47L-3 28L8 44L17 26L29 37L37 17\" fill=\"none\" stroke=\"#bd9a64\" stroke-width=\"2.4\"/>\n<path d=\"M-13 -15L-7 8L4 7L11 -14Z\" fill=\"#d0b17a\" stroke=\"#4a3b2b\" stroke-width=\"2\"/>\n<circle cx=\"0\" cy=\"-3\" r=\"5\" fill=\"#d8c68f\" stroke=\"#3d3024\" stroke-width=\"2\"/></svg>",
      "parts/spine_lower.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-62 -112 124 132\"><defs>\n<linearGradient id=\"skin\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"80%\"><stop offset=\"0\" stop-color=\"#b6bf76\"/><stop offset=\".35\" stop-color=\"#879b53\"/><stop offset=\".72\" stop-color=\"#61783f\"/><stop offset=\"1\" stop-color=\"#394c32\"/></linearGradient>\n<linearGradient id=\"skinDark\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#82934e\"/><stop offset=\"1\" stop-color=\"#34462f\"/></linearGradient>\n<linearGradient id=\"leather\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#a87648\"/><stop offset=\".5\" stop-color=\"#765034\"/><stop offset=\"1\" stop-color=\"#493727\"/></linearGradient>\n<linearGradient id=\"cloth\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#9c794a\"/><stop offset=\".55\" stop-color=\"#66503a\"/><stop offset=\"1\" stop-color=\"#3d392d\"/></linearGradient>\n<linearGradient id=\"bone\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#eee0b4\"/><stop offset=\"1\" stop-color=\"#a9986b\"/></linearGradient>\n</defs>\n<path d=\"M-28 14Q-48 -2 -45 -30Q-39 -67 -10 -90Q14 -105 42 -78L49 -41Q40 -8 22 17Q-4 34 -28 14Z\" fill=\"url(#skinDark)\" stroke=\"#1e2920\" stroke-width=\"3.5\" stroke-linejoin=\"round\"/>\n<path d=\"M-36 -49Q-21 -81 8 -88Q31 -88 42 -64Q17 -66 5 -43Q-12 -27 -31 -17Z\" fill=\"#9eaa5d\" stroke=\"#405437\" stroke-width=\"2.4\"/>\n<path d=\"M-26 -6Q-8 -28 14 -18L28 3L8 23L-18 17Z\" fill=\"url(#leather)\" stroke=\"#1e2920\" stroke-width=\"2.8\"/>\n<path d=\"M-16 -5L9 -15M-10 6L17 -3M-3 16L22 7\" stroke=\"#c59a60\" stroke-width=\"2.2\"/>\n<path d=\"M-39 -54Q-53 -69 -45 -88Q-29 -101 -10 -93\" fill=\"none\" stroke=\"#c2c47a\" stroke-width=\"3\" stroke-linecap=\"round\"/></svg>",
      "parts/chest.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-82 -116 164 158\"><defs>\n<linearGradient id=\"skin\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"80%\"><stop offset=\"0\" stop-color=\"#b6bf76\"/><stop offset=\".35\" stop-color=\"#879b53\"/><stop offset=\".72\" stop-color=\"#61783f\"/><stop offset=\"1\" stop-color=\"#394c32\"/></linearGradient>\n<linearGradient id=\"skinDark\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#82934e\"/><stop offset=\"1\" stop-color=\"#34462f\"/></linearGradient>\n<linearGradient id=\"leather\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#a87648\"/><stop offset=\".5\" stop-color=\"#765034\"/><stop offset=\"1\" stop-color=\"#493727\"/></linearGradient>\n<linearGradient id=\"cloth\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#9c794a\"/><stop offset=\".55\" stop-color=\"#66503a\"/><stop offset=\"1\" stop-color=\"#3d392d\"/></linearGradient>\n<linearGradient id=\"bone\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#eee0b4\"/><stop offset=\"1\" stop-color=\"#a9986b\"/></linearGradient>\n</defs>\n<path d=\"M-48 -87Q-30 -111 1 -105Q36 -103 53 -75L58 -38Q54 -8 37 20Q12 43 -22 24Q-55 9 -58 -27Z\" fill=\"url(#skin)\" stroke=\"#1e2920\" stroke-width=\"4\" stroke-linejoin=\"round\"/>\n<path d=\"M-46 -78Q-29 -91 -9 -83Q-22 -61 -15 -42Q-4 -17 13 -4L-11 25Q-43 6 -52 -25Z\" fill=\"url(#skinDark)\" stroke=\"#405236\" stroke-width=\"2.5\"/>\n<path d=\"M-28 -68Q-9 -82 13 -74L41 -48L34 -15Q11 1 -9 -12L-29 -35Z\" fill=\"url(#leather)\" stroke=\"#1e2920\" stroke-width=\"3.2\" stroke-linejoin=\"round\"/>\n<path d=\"M-19 -68L16 -33L33 -18\" fill=\"none\" stroke=\"#d0a36b\" stroke-width=\"5\" stroke-linecap=\"round\"/>\n<path d=\"M-2 -48L12 -35L1 -23L-13 -36Z\" fill=\"#d6b67d\" stroke=\"#473727\" stroke-width=\"2.4\"/>\n<path d=\"M-47 -17Q-18 -2 4 -10Q27 -19 48 -4L37 24Q6 43 -22 22Q-40 8 -47 -17Z\" fill=\"#738b49\" opacity=\".9\"/>\n<path d=\"M-35 0Q-8 18 20 8\" fill=\"none\" stroke=\"#354a31\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n<path d=\"M-41 -52L-32 -44M34 -61L45 -44M-29 12L-17 21\" stroke=\"#c2c47a\" stroke-width=\"2.4\" stroke-linecap=\"round\"/>\n<path d=\"M20 22L28 31L35 22\" fill=\"none\" stroke=\"#4c5b35\" stroke-width=\"2.4\"/></svg>",
      "parts/neck.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-38 -58 76 80\"><defs>\n<linearGradient id=\"skin\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"80%\"><stop offset=\"0\" stop-color=\"#b6bf76\"/><stop offset=\".35\" stop-color=\"#879b53\"/><stop offset=\".72\" stop-color=\"#61783f\"/><stop offset=\"1\" stop-color=\"#394c32\"/></linearGradient>\n<linearGradient id=\"skinDark\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#82934e\"/><stop offset=\"1\" stop-color=\"#34462f\"/></linearGradient>\n<linearGradient id=\"leather\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#a87648\"/><stop offset=\".5\" stop-color=\"#765034\"/><stop offset=\"1\" stop-color=\"#493727\"/></linearGradient>\n<linearGradient id=\"cloth\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#9c794a\"/><stop offset=\".55\" stop-color=\"#66503a\"/><stop offset=\"1\" stop-color=\"#3d392d\"/></linearGradient>\n<linearGradient id=\"bone\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#eee0b4\"/><stop offset=\"1\" stop-color=\"#a9986b\"/></linearGradient>\n</defs>\n<path d=\"M-20 -36Q-11 -50 8 -42L23 -26L18 11Q9 29 -8 22L-23 7Z\" fill=\"url(#skinDark)\" stroke=\"#1e2920\" stroke-width=\"3.3\" stroke-linejoin=\"round\"/>\n<path d=\"M-15 -27Q-1 -36 11 -23L7 2L-10 9Z\" fill=\"#a2ad62\"/>\n<path d=\"M-20 -5Q-2 5 18 -1M-18 6Q-2 17 13 10\" fill=\"none\" stroke=\"#455737\" stroke-width=\"2.5\" stroke-linecap=\"round\"/></svg>",
      "parts/head.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-100 -105 200 178\"><defs>\n<linearGradient id=\"skin\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"80%\"><stop offset=\"0\" stop-color=\"#b6bf76\"/><stop offset=\".35\" stop-color=\"#879b53\"/><stop offset=\".72\" stop-color=\"#61783f\"/><stop offset=\"1\" stop-color=\"#394c32\"/></linearGradient>\n<linearGradient id=\"skinDark\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#82934e\"/><stop offset=\"1\" stop-color=\"#34462f\"/></linearGradient>\n<linearGradient id=\"leather\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#a87648\"/><stop offset=\".5\" stop-color=\"#765034\"/><stop offset=\"1\" stop-color=\"#493727\"/></linearGradient>\n<linearGradient id=\"cloth\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#9c794a\"/><stop offset=\".55\" stop-color=\"#66503a\"/><stop offset=\"1\" stop-color=\"#3d392d\"/></linearGradient>\n<linearGradient id=\"bone\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#eee0b4\"/><stop offset=\"1\" stop-color=\"#a9986b\"/></linearGradient>\n</defs>\n<path d=\"M-47 -48Q-73 -66 -94 -80Q-86 -48 -66 -20L-47 -16Z\" fill=\"url(#skinDark)\" stroke=\"#1e2920\" stroke-width=\"3.5\" stroke-linejoin=\"round\"/>\n<path d=\"M-77 -67L-62 -33L-54 -31Z\" fill=\"#b0b66d\"/>\n<path d=\"M40 -53Q62 -78 88 -93Q84 -56 61 -24L42 -19Z\" fill=\"url(#skin)\" stroke=\"#1e2920\" stroke-width=\"3.5\" stroke-linejoin=\"round\"/>\n<path d=\"M70 -73L58 -38L51 -34Z\" fill=\"#b9bd73\"/>\n<path d=\"M-54 -49Q-49 -83 -18 -91Q16 -100 44 -75Q68 -53 65 -17L58 19Q44 53 11 58Q-23 58 -47 34Q-65 9 -61 -20Z\" fill=\"url(#skin)\" stroke=\"#1e2920\" stroke-width=\"4.2\" stroke-linejoin=\"round\"/>\n<path d=\"M-48 -56Q-27 -87 5 -87Q29 -87 48 -63L33 -48Q4 -59 -18 -39L-43 -30Z\" fill=\"#aab56b\" stroke=\"#4c603a\" stroke-width=\"2.5\"/>\n<path d=\"M-39 -35Q-20 -51 0 -36L-3 -23Q-22 -31 -39 -21Z\" fill=\"#39452d\" stroke=\"#1e2920\" stroke-width=\"2.4\"/>\n<path d=\"M5 -35Q27 -47 47 -27L42 -14Q24 -28 7 -20Z\" fill=\"#39452d\" stroke=\"#1e2920\" stroke-width=\"2.4\"/>\n<path d=\"M-32 -27Q-18 -34 -8 -24L-14 -15Q-26 -15 -32 -27Z\" fill=\"#e6c46d\" stroke=\"#263326\" stroke-width=\"2\"/>\n<ellipse cx=\"-18\" cy=\"-23\" rx=\"3.2\" ry=\"6\" fill=\"#20291f\"/>\n<path d=\"M13 -24Q27 -33 39 -22L34 -13Q22 -15 13 -24Z\" fill=\"#d8b55e\" stroke=\"#263326\" stroke-width=\"2\"/>\n<ellipse cx=\"27\" cy=\"-22\" rx=\"2.7\" ry=\"5.6\" fill=\"#20291f\"/>\n<path d=\"M-1 -22Q13 -32 25 -20L33 -2Q46 8 42 19Q29 28 9 16L1 4Z\" fill=\"url(#skinDark)\" stroke=\"#1e2920\" stroke-width=\"3\" stroke-linejoin=\"round\"/>\n<path d=\"M11 -15Q19 -21 25 -12L29 2L18 7L9 -2Z\" fill=\"#b6bd73\" opacity=\".8\"/>\n<ellipse cx=\"34\" cy=\"14\" rx=\"4\" ry=\"2.5\" fill=\"#283327\"/>\n<path d=\"M-31 17Q-5 31 22 24Q36 20 43 25Q18 45 -12 39Q-28 33 -31 17Z\" fill=\"#283126\" stroke=\"#1e2920\" stroke-width=\"2.5\"/>\n<path d=\"M-21 22L-18 42Q-8 37 -11 22Z\" fill=\"url(#bone)\" stroke=\"#5b5138\" stroke-width=\"1.6\"/>\n<path d=\"M18 25L25 43Q33 37 29 23Z\" fill=\"url(#bone)\" stroke=\"#5b5138\" stroke-width=\"1.6\"/>\n<path d=\"M-7 47Q5 52 16 45\" fill=\"none\" stroke=\"#435236\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path d=\"M-49 -5L-39 2L-47 11M-40 4L-31 10M-2 4L-9 10\" fill=\"none\" stroke=\"#4a5a34\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<circle cx=\"-39\" cy=\"20\" r=\"3.2\" fill=\"#c1bd77\"/><circle cx=\"48\" cy=\"-2\" r=\"2.5\" fill=\"#d0c27a\"/>\n<path d=\"M-2 -68L8 -59M-7 -63L0 -54\" stroke=\"#566a3c\" stroke-width=\"2.2\" stroke-linecap=\"round\"/></svg>",
      "parts/shoulder_r.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-40 -42 82 88\"><defs>\n<linearGradient id=\"skin\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"80%\"><stop offset=\"0\" stop-color=\"#b6bf76\"/><stop offset=\".35\" stop-color=\"#879b53\"/><stop offset=\".72\" stop-color=\"#61783f\"/><stop offset=\"1\" stop-color=\"#394c32\"/></linearGradient>\n<linearGradient id=\"skinDark\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#82934e\"/><stop offset=\"1\" stop-color=\"#34462f\"/></linearGradient>\n<linearGradient id=\"leather\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#a87648\"/><stop offset=\".5\" stop-color=\"#765034\"/><stop offset=\"1\" stop-color=\"#493727\"/></linearGradient>\n<linearGradient id=\"cloth\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#9c794a\"/><stop offset=\".55\" stop-color=\"#66503a\"/><stop offset=\"1\" stop-color=\"#3d392d\"/></linearGradient>\n<linearGradient id=\"bone\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#eee0b4\"/><stop offset=\"1\" stop-color=\"#a9986b\"/></linearGradient>\n</defs>\n<path d=\"M-25 -15Q-20 -37 3 -34Q29 -32 34 -8L23 22Q5 33 -20 17Z\" fill=\"url(#leather)\" stroke=\"#1e2920\" stroke-width=\"3.2\" stroke-linejoin=\"round\"/>\n<path d=\"M-23 -14Q-9 -28 14 -22L25 -6L7 7L-17 5Z\" fill=\"#b07c4a\" stroke=\"#513c2a\" stroke-width=\"2\"/>\n<path d=\"M-20 7L-29 26L-12 21L-5 32L8 19L24 26L19 8Z\" fill=\"url(#cloth)\" stroke=\"#1e2920\" stroke-width=\"2.6\"/>\n<path d=\"M-15 -8L15 9M-18 0L12 17\" stroke=\"#d0a36b\" stroke-width=\"2.2\"/>\n<path d=\"M-7 -32L-2 -44L5 -32M18 -29L28 -40L25 -23\" fill=\"#758a48\" stroke=\"#1e2920\" stroke-width=\"2.5\"/></svg>",
      "parts/shoulder_l.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-40 -42 82 88\"><defs>\n<linearGradient id=\"skin\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"80%\"><stop offset=\"0\" stop-color=\"#b6bf76\"/><stop offset=\".35\" stop-color=\"#879b53\"/><stop offset=\".72\" stop-color=\"#61783f\"/><stop offset=\"1\" stop-color=\"#394c32\"/></linearGradient>\n<linearGradient id=\"skinDark\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#82934e\"/><stop offset=\"1\" stop-color=\"#34462f\"/></linearGradient>\n<linearGradient id=\"leather\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#a87648\"/><stop offset=\".5\" stop-color=\"#765034\"/><stop offset=\"1\" stop-color=\"#493727\"/></linearGradient>\n<linearGradient id=\"cloth\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#9c794a\"/><stop offset=\".55\" stop-color=\"#66503a\"/><stop offset=\"1\" stop-color=\"#3d392d\"/></linearGradient>\n<linearGradient id=\"bone\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#eee0b4\"/><stop offset=\"1\" stop-color=\"#a9986b\"/></linearGradient>\n</defs>\n<path d=\"M-25 -15Q-20 -37 3 -34Q29 -32 34 -8L23 22Q5 33 -20 17Z\" fill=\"url(#skin)\" stroke=\"#1e2920\" stroke-width=\"3.2\" stroke-linejoin=\"round\"/>\n<path d=\"M-21 -13Q-7 -26 12 -21L24 -5L8 10L-16 5Z\" fill=\"#a9b568\" stroke=\"#455936\" stroke-width=\"2\"/>\n<path d=\"M-14 -22Q-2 -32 12 -21\" fill=\"none\" stroke=\"#d0d28a\" stroke-width=\"2.5\"/>\n<path d=\"M-20 8L-28 26L-12 21L-5 32L8 19L24 26L19 8Z\" fill=\"url(#skinDark)\" stroke=\"#1e2920\" stroke-width=\"2.6\"/></svg>",
      "parts/upper_arm_r.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-30 -10 60 94\"><defs>\n<linearGradient id=\"skin\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"80%\"><stop offset=\"0\" stop-color=\"#b6bf76\"/><stop offset=\".35\" stop-color=\"#879b53\"/><stop offset=\".72\" stop-color=\"#61783f\"/><stop offset=\"1\" stop-color=\"#394c32\"/></linearGradient>\n<linearGradient id=\"skinDark\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#82934e\"/><stop offset=\"1\" stop-color=\"#34462f\"/></linearGradient>\n<linearGradient id=\"leather\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#a87648\"/><stop offset=\".5\" stop-color=\"#765034\"/><stop offset=\"1\" stop-color=\"#493727\"/></linearGradient>\n<linearGradient id=\"cloth\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#9c794a\"/><stop offset=\".55\" stop-color=\"#66503a\"/><stop offset=\"1\" stop-color=\"#3d392d\"/></linearGradient>\n<linearGradient id=\"bone\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#eee0b4\"/><stop offset=\"1\" stop-color=\"#a9986b\"/></linearGradient>\n</defs>\n<path d=\"M-14 -7Q-25 3 -20 23L-13 52Q-17 74 -4 81Q10 84 18 68L17 43Q25 14 11 -7Q-2 -15 -14 -7Z\" fill=\"url(#skin)\" stroke=\"#1e2920\" stroke-width=\"3.3\" stroke-linejoin=\"round\"/>\n<path d=\"M-10 4Q-15 23 -6 45L-2 67Q5 71 11 55L13 31Q16 10 5 0Z\" fill=\"#a6b568\" opacity=\".8\"/>\n<path d=\"M-20 20Q-3 12 19 22L17 32Q-3 39 -17 31Z\" fill=\"url(#leather)\" stroke=\"#1e2920\" stroke-width=\"2.2\"/>\n<path d=\"M-15 23L14 31M-12 29L12 37\" stroke=\"#d3b37c\" stroke-width=\"2\"/>\n<path d=\"M-8 49L5 55M-7 61L4 66\" stroke=\"#4c5e38\" stroke-width=\"2\" stroke-linecap=\"round\"/></svg>",
      "parts/upper_arm_l.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-30 -10 60 94\"><defs>\n<linearGradient id=\"skin\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"80%\"><stop offset=\"0\" stop-color=\"#b6bf76\"/><stop offset=\".35\" stop-color=\"#879b53\"/><stop offset=\".72\" stop-color=\"#61783f\"/><stop offset=\"1\" stop-color=\"#394c32\"/></linearGradient>\n<linearGradient id=\"skinDark\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#82934e\"/><stop offset=\"1\" stop-color=\"#34462f\"/></linearGradient>\n<linearGradient id=\"leather\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#a87648\"/><stop offset=\".5\" stop-color=\"#765034\"/><stop offset=\"1\" stop-color=\"#493727\"/></linearGradient>\n<linearGradient id=\"cloth\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#9c794a\"/><stop offset=\".55\" stop-color=\"#66503a\"/><stop offset=\"1\" stop-color=\"#3d392d\"/></linearGradient>\n<linearGradient id=\"bone\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#eee0b4\"/><stop offset=\"1\" stop-color=\"#a9986b\"/></linearGradient>\n</defs>\n<path d=\"M-14 -7Q-25 3 -20 23L-13 52Q-17 74 -4 81Q10 84 18 68L17 43Q25 14 11 -7Q-2 -15 -14 -7Z\" fill=\"url(#skinDark)\" stroke=\"#1e2920\" stroke-width=\"3.3\" stroke-linejoin=\"round\"/>\n<path d=\"M-10 4Q-15 23 -6 45L-2 67Q5 71 11 55L13 31Q16 10 5 0Z\" fill=\"#81934d\" opacity=\".8\"/>\n<path d=\"M-20 20Q-3 12 19 22L17 32Q-3 39 -17 31Z\" fill=\"url(#cloth)\" stroke=\"#1e2920\" stroke-width=\"2.2\"/>\n<path d=\"M-15 23L14 31M-12 29L12 37\" stroke=\"#d3b37c\" stroke-width=\"2\"/>\n<path d=\"M-8 49L5 55M-7 61L4 66\" stroke=\"#4c5e38\" stroke-width=\"2\" stroke-linecap=\"round\"/></svg>",
      "parts/forearm_r.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-34 -10 68 116\"><defs>\n<linearGradient id=\"skin\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"80%\"><stop offset=\"0\" stop-color=\"#b6bf76\"/><stop offset=\".35\" stop-color=\"#879b53\"/><stop offset=\".72\" stop-color=\"#61783f\"/><stop offset=\"1\" stop-color=\"#394c32\"/></linearGradient>\n<linearGradient id=\"skinDark\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#82934e\"/><stop offset=\"1\" stop-color=\"#34462f\"/></linearGradient>\n<linearGradient id=\"leather\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#a87648\"/><stop offset=\".5\" stop-color=\"#765034\"/><stop offset=\"1\" stop-color=\"#493727\"/></linearGradient>\n<linearGradient id=\"cloth\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#9c794a\"/><stop offset=\".55\" stop-color=\"#66503a\"/><stop offset=\"1\" stop-color=\"#3d392d\"/></linearGradient>\n<linearGradient id=\"bone\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#eee0b4\"/><stop offset=\"1\" stop-color=\"#a9986b\"/></linearGradient>\n</defs>\n<path d=\"M-13 -7Q-24 4 -18 26L-11 67Q-17 88 -5 99Q8 104 18 87L16 58Q24 20 9 -7Q-2 -14 -13 -7Z\" fill=\"url(#skin)\" stroke=\"#1e2920\" stroke-width=\"3.2\" stroke-linejoin=\"round\"/>\n<path d=\"M-8 4Q-14 27 -4 58L-2 84Q6 88 11 68L12 42Q16 12 4 1Z\" fill=\"#a8b66a\" opacity=\".8\"/>\n<path d=\"M-18 31Q-1 22 19 34L16 46Q-3 53 -15 43Z\" fill=\"url(#leather)\" stroke=\"#1e2920\" stroke-width=\"2.2\"/>\n<path d=\"M-13 34L13 43M-11 41L10 49\" stroke=\"#d0b17a\" stroke-width=\"2\"/>\n<path d=\"M-8 66L6 72M-6 80L4 86\" stroke=\"#485c36\" stroke-width=\"2\" stroke-linecap=\"round\"/></svg>",
      "parts/forearm_l.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-34 -24 68 130\"><defs>\n<linearGradient id=\"skin\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"80%\"><stop offset=\"0\" stop-color=\"#b6bf76\"/><stop offset=\".35\" stop-color=\"#879b53\"/><stop offset=\".72\" stop-color=\"#61783f\"/><stop offset=\"1\" stop-color=\"#394c32\"/></linearGradient>\n<linearGradient id=\"skinDark\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#82934e\"/><stop offset=\"1\" stop-color=\"#34462f\"/></linearGradient>\n<linearGradient id=\"leather\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#a87648\"/><stop offset=\".5\" stop-color=\"#765034\"/><stop offset=\"1\" stop-color=\"#493727\"/></linearGradient>\n<linearGradient id=\"cloth\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#9c794a\"/><stop offset=\".55\" stop-color=\"#66503a\"/><stop offset=\"1\" stop-color=\"#3d392d\"/></linearGradient>\n<linearGradient id=\"bone\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#eee0b4\"/><stop offset=\"1\" stop-color=\"#a9986b\"/></linearGradient>\n</defs>\n<path d=\"M-13 -14Q-24 -3 -18 26L-11 67Q-17 88 -5 99Q8 104 18 87L16 58Q24 13 9 -14Q-2 -21 -13 -14Z\" fill=\"url(#skinDark)\" stroke=\"#1e2920\" stroke-width=\"3.2\" stroke-linejoin=\"round\"/>\n<path d=\"M-8 4Q-14 27 -4 58L-2 84Q6 88 11 68L12 42Q16 12 4 1Z\" fill=\"#8b9c54\" opacity=\".8\"/>\n<path d=\"M-18 31Q-1 22 19 34L16 46Q-3 53 -15 43Z\" fill=\"url(#cloth)\" stroke=\"#1e2920\" stroke-width=\"2.2\"/>\n<path d=\"M-13 34L13 43M-11 41L10 49\" stroke=\"#d0b17a\" stroke-width=\"2\"/>\n<path d=\"M-8 66L6 72M-6 80L4 86\" stroke=\"#485c36\" stroke-width=\"2\" stroke-linecap=\"round\"/></svg>",
      "parts/wrist_r.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-22 -8 44 42\"><defs>\n<linearGradient id=\"skin\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"80%\"><stop offset=\"0\" stop-color=\"#b6bf76\"/><stop offset=\".35\" stop-color=\"#879b53\"/><stop offset=\".72\" stop-color=\"#61783f\"/><stop offset=\"1\" stop-color=\"#394c32\"/></linearGradient>\n<linearGradient id=\"skinDark\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#82934e\"/><stop offset=\"1\" stop-color=\"#34462f\"/></linearGradient>\n<linearGradient id=\"leather\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#a87648\"/><stop offset=\".5\" stop-color=\"#765034\"/><stop offset=\"1\" stop-color=\"#493727\"/></linearGradient>\n<linearGradient id=\"cloth\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#9c794a\"/><stop offset=\".55\" stop-color=\"#66503a\"/><stop offset=\"1\" stop-color=\"#3d392d\"/></linearGradient>\n<linearGradient id=\"bone\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#eee0b4\"/><stop offset=\"1\" stop-color=\"#a9986b\"/></linearGradient>\n</defs>\n<path d=\"M-12 -5Q0 -12 12 -4L14 15Q9 27 0 28Q-12 24 -14 13Z\" fill=\"url(#skin)\" stroke=\"#1e2920\" stroke-width=\"3\"/>\n<path d=\"M-14 5L14 11L11 18L-11 15Z\" fill=\"url(#leather)\" stroke=\"#1e2920\" stroke-width=\"2\"/>\n<path d=\"M-10 7L11 13\" stroke=\"#d6b47a\" stroke-width=\"2\"/></svg>",
      "parts/wrist_l.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-22 -8 44 42\"><defs>\n<linearGradient id=\"skin\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"80%\"><stop offset=\"0\" stop-color=\"#b6bf76\"/><stop offset=\".35\" stop-color=\"#879b53\"/><stop offset=\".72\" stop-color=\"#61783f\"/><stop offset=\"1\" stop-color=\"#394c32\"/></linearGradient>\n<linearGradient id=\"skinDark\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#82934e\"/><stop offset=\"1\" stop-color=\"#34462f\"/></linearGradient>\n<linearGradient id=\"leather\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#a87648\"/><stop offset=\".5\" stop-color=\"#765034\"/><stop offset=\"1\" stop-color=\"#493727\"/></linearGradient>\n<linearGradient id=\"cloth\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#9c794a\"/><stop offset=\".55\" stop-color=\"#66503a\"/><stop offset=\"1\" stop-color=\"#3d392d\"/></linearGradient>\n<linearGradient id=\"bone\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#eee0b4\"/><stop offset=\"1\" stop-color=\"#a9986b\"/></linearGradient>\n</defs>\n<path d=\"M-12 -5Q0 -12 12 -4L14 15Q9 27 0 28Q-12 24 -14 13Z\" fill=\"url(#skinDark)\" stroke=\"#1e2920\" stroke-width=\"3\"/>\n<path d=\"M-14 5L14 11L11 18L-11 15Z\" fill=\"url(#cloth)\" stroke=\"#1e2920\" stroke-width=\"2\"/>\n<path d=\"M-10 7L11 13\" stroke=\"#c9a66c\" stroke-width=\"2\"/></svg>",
      "parts/hand_r.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-34 -22 72 92\"><defs>\n<linearGradient id=\"skin\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"80%\"><stop offset=\"0\" stop-color=\"#b6bf76\"/><stop offset=\".35\" stop-color=\"#879b53\"/><stop offset=\".72\" stop-color=\"#61783f\"/><stop offset=\"1\" stop-color=\"#394c32\"/></linearGradient>\n<linearGradient id=\"skinDark\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#82934e\"/><stop offset=\"1\" stop-color=\"#34462f\"/></linearGradient>\n<linearGradient id=\"leather\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#a87648\"/><stop offset=\".5\" stop-color=\"#765034\"/><stop offset=\"1\" stop-color=\"#493727\"/></linearGradient>\n<linearGradient id=\"cloth\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#9c794a\"/><stop offset=\".55\" stop-color=\"#66503a\"/><stop offset=\"1\" stop-color=\"#3d392d\"/></linearGradient>\n<linearGradient id=\"bone\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#eee0b4\"/><stop offset=\"1\" stop-color=\"#a9986b\"/></linearGradient>\n</defs>\n<path d=\"M-17 -7Q-5 -17 9 -9L20 4L17 20L9 28L-9 25L-20 12Z\" fill=\"url(#skin)\" stroke=\"#1e2920\" stroke-width=\"3.2\" stroke-linejoin=\"round\"/>\n<path d=\"M-11 2Q0 -7 10 2L9 16L-7 17Z\" fill=\"#a7b466\" opacity=\".8\"/>\n<path d=\"M-16 4L-27 17Q-29 25 -21 28L-10 20M13 4L24 13Q31 22 23 26L12 19\" fill=\"url(#skin)\" stroke=\"#1e2920\" stroke-width=\"2.8\" stroke-linejoin=\"round\"/>\n<path d=\"M-10 20L-13 52Q-9 62 -3 51L1 24M0 23L1 57Q7 65 10 54L8 22M10 19L15 49Q22 56 22 43L17 15\" fill=\"url(#skin)\" stroke=\"#1e2920\" stroke-width=\"2.6\" stroke-linejoin=\"round\"/>\n<path d=\"M-13 50L-8 43L-4 53L-9 60Z M2 56L6 47L11 57L6 66Z M17 45L20 37L25 46L20 53Z\" fill=\"url(#bone)\" stroke=\"#554a32\" stroke-width=\"1.4\"/></svg>",
      "parts/hand_l.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-34 -22 72 92\"><defs>\n<linearGradient id=\"skin\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"80%\"><stop offset=\"0\" stop-color=\"#b6bf76\"/><stop offset=\".35\" stop-color=\"#879b53\"/><stop offset=\".72\" stop-color=\"#61783f\"/><stop offset=\"1\" stop-color=\"#394c32\"/></linearGradient>\n<linearGradient id=\"skinDark\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#82934e\"/><stop offset=\"1\" stop-color=\"#34462f\"/></linearGradient>\n<linearGradient id=\"leather\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#a87648\"/><stop offset=\".5\" stop-color=\"#765034\"/><stop offset=\"1\" stop-color=\"#493727\"/></linearGradient>\n<linearGradient id=\"cloth\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#9c794a\"/><stop offset=\".55\" stop-color=\"#66503a\"/><stop offset=\"1\" stop-color=\"#3d392d\"/></linearGradient>\n<linearGradient id=\"bone\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#eee0b4\"/><stop offset=\"1\" stop-color=\"#a9986b\"/></linearGradient>\n</defs>\n<path d=\"M-17 -7Q-5 -17 9 -9L20 4L17 20L9 28L-9 25L-20 12Z\" fill=\"url(#skinDark)\" stroke=\"#1e2920\" stroke-width=\"3.2\" stroke-linejoin=\"round\"/>\n<path d=\"M-11 2Q0 -7 10 2L9 16L-7 17Z\" fill=\"#8b9c54\" opacity=\".8\"/>\n<path d=\"M-16 4L-27 17Q-29 25 -21 28L-10 20M13 4L24 13Q31 22 23 26L12 19\" fill=\"url(#skinDark)\" stroke=\"#1e2920\" stroke-width=\"2.8\" stroke-linejoin=\"round\"/>\n<path d=\"M-10 20L-13 52Q-9 62 -3 51L1 24M0 23L1 57Q7 65 10 54L8 22M10 19L15 49Q22 56 22 43L17 15\" fill=\"url(#skinDark)\" stroke=\"#1e2920\" stroke-width=\"2.6\" stroke-linejoin=\"round\"/>\n<path d=\"M-13 50L-8 43L-4 53L-9 60Z M2 56L6 47L11 57L6 66Z M17 45L20 37L25 46L20 53Z\" fill=\"url(#bone)\" stroke=\"#554a32\" stroke-width=\"1.4\"/></svg>",
      "weapons/goblin_dagger.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-38 -72 170 150\">\n<defs><linearGradient id=\"iron\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#d7ded0\"/><stop offset=\".45\" stop-color=\"#87938b\"/><stop offset=\"1\" stop-color=\"#414d49\"/></linearGradient><linearGradient id=\"wood\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#a77a49\"/><stop offset=\"1\" stop-color=\"#493627\"/></linearGradient></defs>\n<path d=\"M5 52L19 -14\" fill=\"none\" stroke=\"#1e2920\" stroke-width=\"19\" stroke-linecap=\"round\"/><path d=\"M5 52L19 -14\" fill=\"none\" stroke=\"url(#wood)\" stroke-width=\"13\" stroke-linecap=\"round\"/>\n<path d=\"M2 35L18 38M5 22L21 25M8 9L24 12\" stroke=\"#d0a06a\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n<path d=\"M5 -17Q18 -23 32 -15L28 -5Q15 -1 2 -7Z\" fill=\"#b8874e\" stroke=\"#1e2920\" stroke-width=\"4\"/>\n<path d=\"M20 -13L112 -61L86 -4L27 1Z\" fill=\"url(#iron)\" stroke=\"#1e2920\" stroke-width=\"4\" stroke-linejoin=\"round\"/>\n<path d=\"M28 -9L101 -53L48 -9Z\" fill=\"#eef0dc\" opacity=\".78\"/><path d=\"M42 -5L86 -4\" stroke=\"#3f4b46\" stroke-width=\"2\"/>\n<path d=\"M9 -13L20 -23L29 -12\" fill=\"none\" stroke=\"#d8b46f\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n</svg>",
      "weapons/goblin_club.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-38 -120 180 190\">\n<defs><linearGradient id=\"wood\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#b98a52\"/><stop offset=\".5\" stop-color=\"#805533\"/><stop offset=\"1\" stop-color=\"#493526\"/></linearGradient></defs>\n<path d=\"M5 59L56 -43\" stroke=\"#1e2920\" stroke-width=\"21\" stroke-linecap=\"round\"/><path d=\"M5 59L56 -43\" stroke=\"url(#wood)\" stroke-width=\"14\" stroke-linecap=\"round\"/>\n<path d=\"M12 40L25 44M22 19L36 24M33 -3L47 2\" stroke=\"#d3a36b\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n<path d=\"M36 -39Q31 -59 47 -73L66 -108Q81 -119 97 -104L119 -86Q125 -70 108 -52L91 -24Q70 -16 53 -25Z\" fill=\"url(#wood)\" stroke=\"#1e2920\" stroke-width=\"5\" stroke-linejoin=\"round\"/>\n<path d=\"M46 -64L90 -91L112 -77L73 -48Z\" fill=\"#c0925b\" opacity=\".7\"/>\n<path d=\"M47 -77L34 -89L51 -86M70 -103L66 -119L81 -108M105 -83L123 -94L114 -72\" fill=\"#d2d0a1\" stroke=\"#1e2920\" stroke-width=\"4\" stroke-linejoin=\"round\"/>\n<path d=\"M58 -35L76 -44L93 -27L77 -13L58 -19Z\" fill=\"#61432e\" stroke=\"#1e2920\" stroke-width=\"3\"/>\n<path d=\"M58 -81L82 -69M69 -91L96 -78\" stroke=\"#e0b678\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n</svg>",
      "weapons/goblin_spear.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-40 -125 270 200\">\n<defs><linearGradient id=\"shaft\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop stop-color=\"#b88a53\"/><stop offset=\".55\" stop-color=\"#79512f\"/><stop offset=\"1\" stop-color=\"#493627\"/></linearGradient><linearGradient id=\"spearMetal\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#e0e4d2\"/><stop offset=\".45\" stop-color=\"#929e92\"/><stop offset=\"1\" stop-color=\"#48544d\"/></linearGradient></defs>\n<path d=\"M-7 61L191 -65\" stroke=\"#1e2920\" stroke-width=\"14\" stroke-linecap=\"round\"/><path d=\"M-7 61L191 -65\" stroke=\"url(#shaft)\" stroke-width=\"8\" stroke-linecap=\"round\"/>\n<path d=\"M15 46L31 43M49 25L63 22M82 4L96 1M115 -17L129 -20M148 -38L162 -41\" stroke=\"#d6aa70\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path d=\"M179 -58L221 -101Q232 -105 226 -89L207 -49L187 -40Z\" fill=\"url(#spearMetal)\" stroke=\"#1e2920\" stroke-width=\"4\" stroke-linejoin=\"round\"/>\n<path d=\"M185 -57L219 -92L201 -53Z\" fill=\"#f0f0dc\" opacity=\".8\"/>\n<path d=\"M176 -52L188 -73L198 -58L190 -39Z\" fill=\"#8b9b8b\" stroke=\"#1e2920\" stroke-width=\"3\"/>\n<path d=\"M-1 49L9 34M8 56L19 40\" stroke=\"#c39a61\" stroke-width=\"5\" stroke-linecap=\"round\"/>\n</svg>",
      "weapons/goblin_axe.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-40 -110 190 190\">\n<defs><linearGradient id=\"wood\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#b88a51\"/><stop offset=\"1\" stop-color=\"#4d3828\"/></linearGradient><linearGradient id=\"steel\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#e0e4d4\"/><stop offset=\".55\" stop-color=\"#8d9a8e\"/><stop offset=\"1\" stop-color=\"#404d47\"/></linearGradient></defs>\n<path d=\"M5 59L70 -43\" stroke=\"#1e2920\" stroke-width=\"19\" stroke-linecap=\"round\"/><path d=\"M5 59L70 -43\" stroke=\"url(#wood)\" stroke-width=\"12\" stroke-linecap=\"round\"/>\n<path d=\"M15 40L29 43M29 18L43 22M43 -5L57 -1\" stroke=\"#d7aa6d\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n<path d=\"M59 -52Q72 -78 101 -91L128 -85Q139 -72 125 -49L105 -15Q87 -6 68 -23L54 -37Z\" fill=\"url(#steel)\" stroke=\"#1e2920\" stroke-width=\"5\" stroke-linejoin=\"round\"/>\n<path d=\"M100 -89Q130 -90 141 -71Q143 -52 121 -28L111 -24L120 -57L106 -73Z\" fill=\"#e5e9d8\" stroke=\"#1e2920\" stroke-width=\"3\"/>\n<path d=\"M61 -47L76 -63L91 -50L78 -34Z\" fill=\"#9b7446\" stroke=\"#1e2920\" stroke-width=\"3\"/>\n<path d=\"M67 -43L85 -35M74 -52L92 -44\" stroke=\"#d4ad74\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n<path d=\"M117 -47L127 -55L123 -42\" fill=\"none\" stroke=\"#3c4942\" stroke-width=\"3\"/>\n</svg>"
    },
    "weaponMotions": [
      {
        "assetType": "motion_clip",
        "schemaVersion": "1.0.0",
        "id": "goblin_dagger_idle_v1",
        "name": "缺口短刃 · 持械待机",
        "target": {
          "type": "character",
          "id": "hunched_goblin_bentback"
        },
        "rig": {
          "id": "humanoid_biped_3q_right",
          "version": 2
        },
        "durationMs": 1400,
        "loop": true,
        "layer": "primary",
        "blendMode": "override",
        "weaponId": "goblin_dagger",
        "weaponType": "dagger",
        "motionRole": "idle",
        "renderOrder": {
          "rightArm": {
            "upperArm": "rear",
            "forearmWeapon": "rear"
          }
        },
        "tracks": [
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
                "timeMs": 350,
                "value": 0
              },
              {
                "timeMs": 700,
                "value": 0
              },
              {
                "timeMs": 1050,
                "value": 0
              },
              {
                "timeMs": 1400,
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
                "timeMs": 350,
                "value": 0.3
              },
              {
                "timeMs": 700,
                "value": 0.6
              },
              {
                "timeMs": 1050,
                "value": 0.2
              },
              {
                "timeMs": 1400,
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
                "value": 1
              },
              {
                "timeMs": 350,
                "value": 1.6
              },
              {
                "timeMs": 700,
                "value": 1.9
              },
              {
                "timeMs": 1050,
                "value": 1.5
              },
              {
                "timeMs": 1400,
                "value": 1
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
                "value": -2
              },
              {
                "timeMs": 350,
                "value": -2.4
              },
              {
                "timeMs": 700,
                "value": -2.7
              },
              {
                "timeMs": 1050,
                "value": -2.3
              },
              {
                "timeMs": 1400,
                "value": -2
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
                "value": -8
              },
              {
                "timeMs": 350,
                "value": -10
              },
              {
                "timeMs": 700,
                "value": -8
              },
              {
                "timeMs": 1050,
                "value": -6
              },
              {
                "timeMs": 1400,
                "value": -8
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
                "value": -27
              },
              {
                "timeMs": 350,
                "value": -27.5
              },
              {
                "timeMs": 700,
                "value": -28
              },
              {
                "timeMs": 1050,
                "value": -27.4
              },
              {
                "timeMs": 1400,
                "value": -27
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
                "value": 6
              },
              {
                "timeMs": 350,
                "value": 6.4
              },
              {
                "timeMs": 700,
                "value": 6.8
              },
              {
                "timeMs": 1050,
                "value": 6.2
              },
              {
                "timeMs": 1400,
                "value": 6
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
                "value": -16
              },
              {
                "timeMs": 350,
                "value": -19
              },
              {
                "timeMs": 700,
                "value": -16
              },
              {
                "timeMs": 1050,
                "value": -13
              },
              {
                "timeMs": 1400,
                "value": -16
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
                "value": -42
              },
              {
                "timeMs": 350,
                "value": -47
              },
              {
                "timeMs": 700,
                "value": -44
              },
              {
                "timeMs": 1050,
                "value": -40
              },
              {
                "timeMs": 1400,
                "value": -42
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
                "value": 8
              },
              {
                "timeMs": 350,
                "value": 12
              },
              {
                "timeMs": 700,
                "value": 8
              },
              {
                "timeMs": 1050,
                "value": 4
              },
              {
                "timeMs": 1400,
                "value": 8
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
                "value": 8
              },
              {
                "timeMs": 350,
                "value": 8
              },
              {
                "timeMs": 700,
                "value": 8
              },
              {
                "timeMs": 1050,
                "value": 8
              },
              {
                "timeMs": 1400,
                "value": 8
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
                "value": -9
              },
              {
                "timeMs": 350,
                "value": -9
              },
              {
                "timeMs": 700,
                "value": -9
              },
              {
                "timeMs": 1050,
                "value": -9
              },
              {
                "timeMs": 1400,
                "value": -9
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
                "value": 35
              },
              {
                "timeMs": 350,
                "value": 34
              },
              {
                "timeMs": 700,
                "value": 35
              },
              {
                "timeMs": 1050,
                "value": 33.5
              },
              {
                "timeMs": 1400,
                "value": 35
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
                "value": -35
              },
              {
                "timeMs": 350,
                "value": -34
              },
              {
                "timeMs": 700,
                "value": -35
              },
              {
                "timeMs": 1050,
                "value": -33.5
              },
              {
                "timeMs": 1400,
                "value": -35
              }
            ]
          }
        ],
        "events": [],
        "_meta": {
          "state": "local_preview",
          "scope": "character",
          "source": "weapon_motion_set",
          "rigId": "humanoid_biped_3q_right",
          "characterId": "hunched_goblin_bentback"
        }
      },
      {
        "assetType": "motion_clip",
        "schemaVersion": "1.0.0",
        "id": "goblin_dagger_walk_v1",
        "name": "缺口短刃 · 持械步行",
        "target": {
          "type": "character",
          "id": "hunched_goblin_bentback"
        },
        "rig": {
          "id": "humanoid_biped_3q_right",
          "version": 2
        },
        "durationMs": 800,
        "loop": true,
        "layer": "primary",
        "blendMode": "override",
        "weaponId": "goblin_dagger",
        "weaponType": "dagger",
        "motionRole": "walk",
        "renderOrder": {
          "rightArm": {
            "upperArm": "rear",
            "forearmWeapon": "rear"
          }
        },
        "tracks": [
          {
            "boneId": "pelvis",
            "channel": "rotationDeg",
            "interpolation": "easeInOut",
            "keyframes": [
              {
                "timeMs": 0,
                "value": -2
              },
              {
                "timeMs": 200,
                "value": 1
              },
              {
                "timeMs": 400,
                "value": 2
              },
              {
                "timeMs": 600,
                "value": -1
              },
              {
                "timeMs": 800,
                "value": -2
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
                "value": 1
              },
              {
                "timeMs": 200,
                "value": -1
              },
              {
                "timeMs": 400,
                "value": -2
              },
              {
                "timeMs": 600,
                "value": 1
              },
              {
                "timeMs": 800,
                "value": 1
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
                "value": 18
              },
              {
                "timeMs": 200,
                "value": 0
              },
              {
                "timeMs": 400,
                "value": -20
              },
              {
                "timeMs": 600,
                "value": 0
              },
              {
                "timeMs": 800,
                "value": 18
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
                "value": -24
              },
              {
                "timeMs": 200,
                "value": -28
              },
              {
                "timeMs": 400,
                "value": -16
              },
              {
                "timeMs": 600,
                "value": -10
              },
              {
                "timeMs": 800,
                "value": -24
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
                "value": -20
              },
              {
                "timeMs": 200,
                "value": -17
              },
              {
                "timeMs": 400,
                "value": -20
              },
              {
                "timeMs": 600,
                "value": -24
              },
              {
                "timeMs": 800,
                "value": -20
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
                "value": -40
              },
              {
                "timeMs": 200,
                "value": -45
              },
              {
                "timeMs": 400,
                "value": -48
              },
              {
                "timeMs": 600,
                "value": -43
              },
              {
                "timeMs": 800,
                "value": -40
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
                "value": 5
              },
              {
                "timeMs": 200,
                "value": 2
              },
              {
                "timeMs": 400,
                "value": 5
              },
              {
                "timeMs": 600,
                "value": 8
              },
              {
                "timeMs": 800,
                "value": 5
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
                "value": 6
              },
              {
                "timeMs": 200,
                "value": 10
              },
              {
                "timeMs": 400,
                "value": 14
              },
              {
                "timeMs": 600,
                "value": 10
              },
              {
                "timeMs": 800,
                "value": 6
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
                "value": -27
              },
              {
                "timeMs": 200,
                "value": 0
              },
              {
                "timeMs": 400,
                "value": 28
              },
              {
                "timeMs": 600,
                "value": 0
              },
              {
                "timeMs": 800,
                "value": -27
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
                "value": 28
              },
              {
                "timeMs": 200,
                "value": 0
              },
              {
                "timeMs": 400,
                "value": -27
              },
              {
                "timeMs": 600,
                "value": 0
              },
              {
                "timeMs": 800,
                "value": 28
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
                "value": 24
              },
              {
                "timeMs": 200,
                "value": 12
              },
              {
                "timeMs": 400,
                "value": 5
              },
              {
                "timeMs": 600,
                "value": 38
              },
              {
                "timeMs": 800,
                "value": 24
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
                "value": 5
              },
              {
                "timeMs": 200,
                "value": 38
              },
              {
                "timeMs": 400,
                "value": 24
              },
              {
                "timeMs": 600,
                "value": 12
              },
              {
                "timeMs": 800,
                "value": 5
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
                "value": -12
              },
              {
                "timeMs": 200,
                "value": 0
              },
              {
                "timeMs": 400,
                "value": 11
              },
              {
                "timeMs": 600,
                "value": -7
              },
              {
                "timeMs": 800,
                "value": -12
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
                "value": 10
              },
              {
                "timeMs": 200,
                "value": -6
              },
              {
                "timeMs": 400,
                "value": -12
              },
              {
                "timeMs": 600,
                "value": 0
              },
              {
                "timeMs": 800,
                "value": 10
              }
            ]
          }
        ],
        "events": [],
        "_meta": {
          "state": "local_preview",
          "scope": "character",
          "source": "weapon_motion_set",
          "rigId": "humanoid_biped_3q_right",
          "characterId": "hunched_goblin_bentback"
        }
      },
      {
        "assetType": "motion_clip",
        "schemaVersion": "1.0.0",
        "id": "goblin_dagger_run_v1",
        "name": "缺口短刃 · 持械奔跑",
        "target": {
          "type": "character",
          "id": "hunched_goblin_bentback"
        },
        "rig": {
          "id": "humanoid_biped_3q_right",
          "version": 2
        },
        "durationMs": 580,
        "loop": true,
        "layer": "primary",
        "blendMode": "override",
        "weaponId": "goblin_dagger",
        "weaponType": "dagger",
        "motionRole": "run",
        "renderOrder": {
          "rightArm": {
            "upperArm": "rear",
            "forearmWeapon": "rear"
          }
        },
        "tracks": [
          {
            "boneId": "pelvis",
            "channel": "rotationDeg",
            "interpolation": "easeInOut",
            "keyframes": [
              {
                "timeMs": 0,
                "value": -5
              },
              {
                "timeMs": 145,
                "value": -3
              },
              {
                "timeMs": 290,
                "value": 1
              },
              {
                "timeMs": 435,
                "value": -3
              },
              {
                "timeMs": 580,
                "value": -5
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
                "value": -8
              },
              {
                "timeMs": 145,
                "value": -7
              },
              {
                "timeMs": 290,
                "value": -9
              },
              {
                "timeMs": 435,
                "value": -7
              },
              {
                "timeMs": 580,
                "value": -8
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
                "value": -10
              },
              {
                "timeMs": 145,
                "value": -8
              },
              {
                "timeMs": 290,
                "value": -10
              },
              {
                "timeMs": 435,
                "value": -8
              },
              {
                "timeMs": 580,
                "value": -10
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
                "value": 40
              },
              {
                "timeMs": 145,
                "value": 0
              },
              {
                "timeMs": 290,
                "value": -43
              },
              {
                "timeMs": 435,
                "value": 0
              },
              {
                "timeMs": 580,
                "value": 40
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
                "value": -30
              },
              {
                "timeMs": 145,
                "value": -38
              },
              {
                "timeMs": 290,
                "value": -15
              },
              {
                "timeMs": 435,
                "value": 2
              },
              {
                "timeMs": 580,
                "value": -30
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
                "value": -60
              },
              {
                "timeMs": 145,
                "value": -60
              },
              {
                "timeMs": 290,
                "value": -64
              },
              {
                "timeMs": 435,
                "value": -62
              },
              {
                "timeMs": 580,
                "value": -60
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
                "value": -48
              },
              {
                "timeMs": 145,
                "value": -58
              },
              {
                "timeMs": 290,
                "value": -52
              },
              {
                "timeMs": 435,
                "value": -44
              },
              {
                "timeMs": 580,
                "value": -48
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
                "value": 10
              },
              {
                "timeMs": 145,
                "value": 5
              },
              {
                "timeMs": 290,
                "value": 12
              },
              {
                "timeMs": 435,
                "value": 8
              },
              {
                "timeMs": 580,
                "value": 10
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
                "value": 8
              },
              {
                "timeMs": 145,
                "value": 12
              },
              {
                "timeMs": 290,
                "value": 18
              },
              {
                "timeMs": 435,
                "value": 12
              },
              {
                "timeMs": 580,
                "value": 8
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
                "value": -48
              },
              {
                "timeMs": 145,
                "value": 0
              },
              {
                "timeMs": 290,
                "value": 48
              },
              {
                "timeMs": 435,
                "value": 0
              },
              {
                "timeMs": 580,
                "value": -48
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
                "value": 48
              },
              {
                "timeMs": 145,
                "value": 0
              },
              {
                "timeMs": 290,
                "value": -48
              },
              {
                "timeMs": 435,
                "value": 0
              },
              {
                "timeMs": 580,
                "value": 48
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
                "value": 68
              },
              {
                "timeMs": 145,
                "value": 38
              },
              {
                "timeMs": 290,
                "value": 10
              },
              {
                "timeMs": 435,
                "value": 82
              },
              {
                "timeMs": 580,
                "value": 68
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
                "value": 10
              },
              {
                "timeMs": 145,
                "value": 82
              },
              {
                "timeMs": 290,
                "value": 68
              },
              {
                "timeMs": 435,
                "value": 38
              },
              {
                "timeMs": 580,
                "value": 10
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
                "value": -18
              },
              {
                "timeMs": 145,
                "value": 5
              },
              {
                "timeMs": 290,
                "value": 25
              },
              {
                "timeMs": 435,
                "value": -10
              },
              {
                "timeMs": 580,
                "value": -18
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
                "value": 25
              },
              {
                "timeMs": 145,
                "value": -10
              },
              {
                "timeMs": 290,
                "value": -18
              },
              {
                "timeMs": 435,
                "value": 5
              },
              {
                "timeMs": 580,
                "value": 25
              }
            ]
          }
        ],
        "events": [],
        "_meta": {
          "state": "local_preview",
          "scope": "character",
          "source": "weapon_motion_set",
          "rigId": "humanoid_biped_3q_right",
          "characterId": "hunched_goblin_bentback"
        }
      },
      {
        "assetType": "motion_clip",
        "schemaVersion": "1.0.0",
        "id": "goblin_dagger_attack_v1",
        "name": "缺口短刃 · 贴身快刺",
        "target": {
          "type": "character",
          "id": "hunched_goblin_bentback"
        },
        "rig": {
          "id": "humanoid_biped_3q_right",
          "version": 2
        },
        "durationMs": 640,
        "loop": false,
        "layer": "primary",
        "blendMode": "override",
        "weaponId": "goblin_dagger",
        "weaponType": "dagger",
        "motionRole": "attack",
        "renderOrder": {
          "rightArm": {
            "upperArm": "rear",
            "forearmWeapon": "rear"
          }
        },
        "tracks": [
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
                "timeMs": 128,
                "value": -2
              },
              {
                "timeMs": 256,
                "value": -3
              },
              {
                "timeMs": 384,
                "value": -1
              },
              {
                "timeMs": 512,
                "value": 0
              },
              {
                "timeMs": 640,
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
                "timeMs": 128,
                "value": -2
              },
              {
                "timeMs": 256,
                "value": -4
              },
              {
                "timeMs": 384,
                "value": -2
              },
              {
                "timeMs": 512,
                "value": 0
              },
              {
                "timeMs": 640,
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
                "value": 1
              },
              {
                "timeMs": 128,
                "value": -3
              },
              {
                "timeMs": 256,
                "value": -5
              },
              {
                "timeMs": 384,
                "value": -2
              },
              {
                "timeMs": 512,
                "value": 0
              },
              {
                "timeMs": 640,
                "value": 1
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
                "value": -2
              },
              {
                "timeMs": 128,
                "value": -3
              },
              {
                "timeMs": 256,
                "value": -5
              },
              {
                "timeMs": 384,
                "value": -3
              },
              {
                "timeMs": 512,
                "value": -2
              },
              {
                "timeMs": 640,
                "value": -2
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
                "value": -8
              },
              {
                "timeMs": 128,
                "value": 12
              },
              {
                "timeMs": 256,
                "value": 30
              },
              {
                "timeMs": 384,
                "value": -12
              },
              {
                "timeMs": 512,
                "value": -8
              },
              {
                "timeMs": 640,
                "value": -8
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
                "value": -27
              },
              {
                "timeMs": 128,
                "value": -40
              },
              {
                "timeMs": 256,
                "value": -52
              },
              {
                "timeMs": 384,
                "value": -25
              },
              {
                "timeMs": 512,
                "value": -27
              },
              {
                "timeMs": 640,
                "value": -27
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
                "value": 6
              },
              {
                "timeMs": 160,
                "value": 6.4
              },
              {
                "timeMs": 320,
                "value": 6.8
              },
              {
                "timeMs": 480,
                "value": 6.2
              },
              {
                "timeMs": 640,
                "value": 6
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
                "value": -16
              },
              {
                "timeMs": 128,
                "value": -25
              },
              {
                "timeMs": 256,
                "value": -32
              },
              {
                "timeMs": 384,
                "value": -18
              },
              {
                "timeMs": 512,
                "value": -18
              },
              {
                "timeMs": 640,
                "value": -16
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
                "value": -42
              },
              {
                "timeMs": 128,
                "value": -45
              },
              {
                "timeMs": 256,
                "value": -40
              },
              {
                "timeMs": 384,
                "value": -48
              },
              {
                "timeMs": 512,
                "value": -44
              },
              {
                "timeMs": 640,
                "value": -42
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
                "value": 8
              },
              {
                "timeMs": 128,
                "value": 45
              },
              {
                "timeMs": 256,
                "value": 55
              },
              {
                "timeMs": 384,
                "value": 35
              },
              {
                "timeMs": 512,
                "value": 15
              },
              {
                "timeMs": 640,
                "value": 8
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
                "value": -5
              },
              {
                "timeMs": 128,
                "value": 10
              },
              {
                "timeMs": 256,
                "value": 18
              },
              {
                "timeMs": 384,
                "value": -8
              },
              {
                "timeMs": 512,
                "value": -5
              },
              {
                "timeMs": 640,
                "value": -5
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
                "value": 5
              },
              {
                "timeMs": 128,
                "value": -8
              },
              {
                "timeMs": 256,
                "value": -15
              },
              {
                "timeMs": 384,
                "value": 8
              },
              {
                "timeMs": 512,
                "value": 5
              },
              {
                "timeMs": 640,
                "value": 5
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
                "value": 35
              },
              {
                "timeMs": 128,
                "value": 30
              },
              {
                "timeMs": 256,
                "value": 26
              },
              {
                "timeMs": 384,
                "value": 30
              },
              {
                "timeMs": 512,
                "value": 32
              },
              {
                "timeMs": 640,
                "value": 35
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
                "value": -35
              },
              {
                "timeMs": 160,
                "value": -34
              },
              {
                "timeMs": 320,
                "value": -35
              },
              {
                "timeMs": 480,
                "value": -33.5
              },
              {
                "timeMs": 640,
                "value": -35
              }
            ]
          }
        ],
        "events": [],
        "_meta": {
          "state": "local_preview",
          "scope": "character",
          "source": "weapon_motion_set",
          "rigId": "humanoid_biped_3q_right",
          "characterId": "hunched_goblin_bentback"
        }
      },
      {
        "assetType": "motion_clip",
        "schemaVersion": "1.0.0",
        "id": "goblin_club_idle_v1",
        "name": "榆木棒 · 持械待机",
        "target": {
          "type": "character",
          "id": "hunched_goblin_bentback"
        },
        "rig": {
          "id": "humanoid_biped_3q_right",
          "version": 2
        },
        "durationMs": 1500,
        "loop": true,
        "layer": "primary",
        "blendMode": "override",
        "weaponId": "goblin_club",
        "weaponType": "club",
        "motionRole": "idle",
        "renderOrder": {
          "rightArm": {
            "upperArm": "rear",
            "forearmWeapon": "rear"
          }
        },
        "tracks": [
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
                "timeMs": 375,
                "value": 0
              },
              {
                "timeMs": 750,
                "value": 0
              },
              {
                "timeMs": 1125,
                "value": 0
              },
              {
                "timeMs": 1500,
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
                "timeMs": 375,
                "value": 0.3
              },
              {
                "timeMs": 750,
                "value": 0.6
              },
              {
                "timeMs": 1125,
                "value": 0.2
              },
              {
                "timeMs": 1500,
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
                "value": 1
              },
              {
                "timeMs": 375,
                "value": 1.6
              },
              {
                "timeMs": 750,
                "value": 1.9
              },
              {
                "timeMs": 1125,
                "value": 1.5
              },
              {
                "timeMs": 1500,
                "value": 1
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
                "value": -2
              },
              {
                "timeMs": 375,
                "value": -2.4
              },
              {
                "timeMs": 750,
                "value": -2.7
              },
              {
                "timeMs": 1125,
                "value": -2.3
              },
              {
                "timeMs": 1500,
                "value": -2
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
                "value": 25.76
              },
              {
                "timeMs": 375,
                "value": 26.8
              },
              {
                "timeMs": 750,
                "value": 24.7
              },
              {
                "timeMs": 1125,
                "value": 25.3
              },
              {
                "timeMs": 1500,
                "value": 25.76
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
                "value": -27
              },
              {
                "timeMs": 375,
                "value": -27.5
              },
              {
                "timeMs": 750,
                "value": -28
              },
              {
                "timeMs": 1125,
                "value": -27.4
              },
              {
                "timeMs": 1500,
                "value": -27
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
                "value": 6
              },
              {
                "timeMs": 375,
                "value": 6.4
              },
              {
                "timeMs": 750,
                "value": 6.8
              },
              {
                "timeMs": 1125,
                "value": 6.2
              },
              {
                "timeMs": 1500,
                "value": 6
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
                "value": -36
              },
              {
                "timeMs": 375,
                "value": -34
              },
              {
                "timeMs": 750,
                "value": -36
              },
              {
                "timeMs": 1125,
                "value": -38
              },
              {
                "timeMs": 1500,
                "value": -36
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
                "value": -15
              },
              {
                "timeMs": 375,
                "value": -12
              },
              {
                "timeMs": 750,
                "value": -16
              },
              {
                "timeMs": 1125,
                "value": -18
              },
              {
                "timeMs": 1500,
                "value": -15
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
                "value": -8
              },
              {
                "timeMs": 375,
                "value": -6
              },
              {
                "timeMs": 750,
                "value": -8
              },
              {
                "timeMs": 1125,
                "value": -10
              },
              {
                "timeMs": 1500,
                "value": -8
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
                "value": 8
              },
              {
                "timeMs": 375,
                "value": 8
              },
              {
                "timeMs": 750,
                "value": 8
              },
              {
                "timeMs": 1125,
                "value": 8
              },
              {
                "timeMs": 1500,
                "value": 8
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
                "value": -9
              },
              {
                "timeMs": 375,
                "value": -9
              },
              {
                "timeMs": 750,
                "value": -9
              },
              {
                "timeMs": 1125,
                "value": -9
              },
              {
                "timeMs": 1500,
                "value": -9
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
                "value": 4
              },
              {
                "timeMs": 375,
                "value": 6
              },
              {
                "timeMs": 750,
                "value": 4
              },
              {
                "timeMs": 1125,
                "value": 2
              },
              {
                "timeMs": 1500,
                "value": 4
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
                "value": -35
              },
              {
                "timeMs": 375,
                "value": -34
              },
              {
                "timeMs": 750,
                "value": -35
              },
              {
                "timeMs": 1125,
                "value": -33.5
              },
              {
                "timeMs": 1500,
                "value": -35
              }
            ]
          }
        ],
        "events": [],
        "_meta": {
          "state": "local_preview",
          "scope": "character",
          "source": "weapon_motion_set",
          "rigId": "humanoid_biped_3q_right",
          "characterId": "hunched_goblin_bentback"
        }
      },
      {
        "assetType": "motion_clip",
        "schemaVersion": "1.0.0",
        "id": "goblin_club_walk_v1",
        "name": "榆木棒 · 持械步行",
        "target": {
          "type": "character",
          "id": "hunched_goblin_bentback"
        },
        "rig": {
          "id": "humanoid_biped_3q_right",
          "version": 2
        },
        "durationMs": 850,
        "loop": true,
        "layer": "primary",
        "blendMode": "override",
        "weaponId": "goblin_club",
        "weaponType": "club",
        "motionRole": "walk",
        "renderOrder": {
          "rightArm": {
            "upperArm": "rear",
            "forearmWeapon": "rear"
          }
        },
        "tracks": [
          {
            "boneId": "pelvis",
            "channel": "rotationDeg",
            "interpolation": "easeInOut",
            "keyframes": [
              {
                "timeMs": 0,
                "value": -2
              },
              {
                "timeMs": 213,
                "value": 1
              },
              {
                "timeMs": 425,
                "value": 2
              },
              {
                "timeMs": 638,
                "value": -1
              },
              {
                "timeMs": 850,
                "value": -2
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
                "value": 1
              },
              {
                "timeMs": 213,
                "value": -1
              },
              {
                "timeMs": 425,
                "value": -2
              },
              {
                "timeMs": 638,
                "value": 1
              },
              {
                "timeMs": 850,
                "value": 1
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
                "value": 18
              },
              {
                "timeMs": 213,
                "value": 0
              },
              {
                "timeMs": 425,
                "value": -20
              },
              {
                "timeMs": 638,
                "value": 0
              },
              {
                "timeMs": 850,
                "value": 18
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
                "value": -30
              },
              {
                "timeMs": 213,
                "value": -40
              },
              {
                "timeMs": 425,
                "value": -28
              },
              {
                "timeMs": 638,
                "value": -18
              },
              {
                "timeMs": 850,
                "value": -30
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
                "value": -20
              },
              {
                "timeMs": 213,
                "value": -17
              },
              {
                "timeMs": 425,
                "value": -20
              },
              {
                "timeMs": 638,
                "value": -24
              },
              {
                "timeMs": 850,
                "value": -20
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
                "value": -18
              },
              {
                "timeMs": 213,
                "value": -10
              },
              {
                "timeMs": 425,
                "value": -12
              },
              {
                "timeMs": 638,
                "value": -22
              },
              {
                "timeMs": 850,
                "value": -18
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
                "value": 5
              },
              {
                "timeMs": 213,
                "value": 2
              },
              {
                "timeMs": 425,
                "value": 5
              },
              {
                "timeMs": 638,
                "value": 8
              },
              {
                "timeMs": 850,
                "value": 5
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
                "value": -8
              },
              {
                "timeMs": 213,
                "value": -4
              },
              {
                "timeMs": 425,
                "value": -8
              },
              {
                "timeMs": 638,
                "value": -12
              },
              {
                "timeMs": 850,
                "value": -8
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
                "value": -27
              },
              {
                "timeMs": 213,
                "value": 0
              },
              {
                "timeMs": 425,
                "value": 28
              },
              {
                "timeMs": 638,
                "value": 0
              },
              {
                "timeMs": 850,
                "value": -27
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
                "value": 28
              },
              {
                "timeMs": 213,
                "value": 0
              },
              {
                "timeMs": 425,
                "value": -27
              },
              {
                "timeMs": 638,
                "value": 0
              },
              {
                "timeMs": 850,
                "value": 28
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
                "value": 24
              },
              {
                "timeMs": 213,
                "value": 12
              },
              {
                "timeMs": 425,
                "value": 5
              },
              {
                "timeMs": 638,
                "value": 38
              },
              {
                "timeMs": 850,
                "value": 24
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
                "value": 5
              },
              {
                "timeMs": 213,
                "value": 38
              },
              {
                "timeMs": 425,
                "value": 24
              },
              {
                "timeMs": 638,
                "value": 12
              },
              {
                "timeMs": 850,
                "value": 5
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
                "value": -12
              },
              {
                "timeMs": 213,
                "value": 0
              },
              {
                "timeMs": 425,
                "value": 11
              },
              {
                "timeMs": 638,
                "value": -7
              },
              {
                "timeMs": 850,
                "value": -12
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
                "value": 10
              },
              {
                "timeMs": 213,
                "value": -6
              },
              {
                "timeMs": 425,
                "value": -12
              },
              {
                "timeMs": 638,
                "value": 0
              },
              {
                "timeMs": 850,
                "value": 10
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
                "value": 16
              },
              {
                "timeMs": 213,
                "value": 17
              },
              {
                "timeMs": 425,
                "value": 15
              },
              {
                "timeMs": 638,
                "value": 16
              },
              {
                "timeMs": 850,
                "value": 16
              }
            ]
          }
        ],
        "events": [],
        "_meta": {
          "state": "local_preview",
          "scope": "character",
          "source": "weapon_motion_set",
          "rigId": "humanoid_biped_3q_right",
          "characterId": "hunched_goblin_bentback"
        }
      },
      {
        "assetType": "motion_clip",
        "schemaVersion": "1.0.0",
        "id": "goblin_club_run_v1",
        "name": "榆木棒 · 持械奔跑",
        "target": {
          "type": "character",
          "id": "hunched_goblin_bentback"
        },
        "rig": {
          "id": "humanoid_biped_3q_right",
          "version": 2
        },
        "durationMs": 620,
        "loop": true,
        "layer": "primary",
        "blendMode": "override",
        "weaponId": "goblin_club",
        "weaponType": "club",
        "motionRole": "run",
        "renderOrder": {
          "rightArm": {
            "upperArm": "rear",
            "forearmWeapon": "rear"
          }
        },
        "tracks": [
          {
            "boneId": "pelvis",
            "channel": "rotationDeg",
            "interpolation": "easeInOut",
            "keyframes": [
              {
                "timeMs": 0,
                "value": -5
              },
              {
                "timeMs": 155,
                "value": -3
              },
              {
                "timeMs": 310,
                "value": 1
              },
              {
                "timeMs": 465,
                "value": -3
              },
              {
                "timeMs": 620,
                "value": -5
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
                "value": -8
              },
              {
                "timeMs": 155,
                "value": -7
              },
              {
                "timeMs": 310,
                "value": -9
              },
              {
                "timeMs": 465,
                "value": -7
              },
              {
                "timeMs": 620,
                "value": -8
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
                "value": -10
              },
              {
                "timeMs": 155,
                "value": -8
              },
              {
                "timeMs": 310,
                "value": -12
              },
              {
                "timeMs": 465,
                "value": -8
              },
              {
                "timeMs": 620,
                "value": -10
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
                "value": 40
              },
              {
                "timeMs": 155,
                "value": 0
              },
              {
                "timeMs": 310,
                "value": -43
              },
              {
                "timeMs": 465,
                "value": 0
              },
              {
                "timeMs": 620,
                "value": 40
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
                "value": -50
              },
              {
                "timeMs": 155,
                "value": -35
              },
              {
                "timeMs": 310,
                "value": -10
              },
              {
                "timeMs": 465,
                "value": 0
              },
              {
                "timeMs": 620,
                "value": -50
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
                "value": -60
              },
              {
                "timeMs": 155,
                "value": -60
              },
              {
                "timeMs": 310,
                "value": -64
              },
              {
                "timeMs": 465,
                "value": -62
              },
              {
                "timeMs": 620,
                "value": -60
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
                "value": -25
              },
              {
                "timeMs": 155,
                "value": -15
              },
              {
                "timeMs": 310,
                "value": -10
              },
              {
                "timeMs": 465,
                "value": -20
              },
              {
                "timeMs": 620,
                "value": -25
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
                "value": 10
              },
              {
                "timeMs": 155,
                "value": 5
              },
              {
                "timeMs": 310,
                "value": 12
              },
              {
                "timeMs": 465,
                "value": 8
              },
              {
                "timeMs": 620,
                "value": 10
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
                "value": -15
              },
              {
                "timeMs": 155,
                "value": -8
              },
              {
                "timeMs": 310,
                "value": -5
              },
              {
                "timeMs": 465,
                "value": -10
              },
              {
                "timeMs": 620,
                "value": -15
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
                "value": -48
              },
              {
                "timeMs": 155,
                "value": 0
              },
              {
                "timeMs": 310,
                "value": 48
              },
              {
                "timeMs": 465,
                "value": 0
              },
              {
                "timeMs": 620,
                "value": -48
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
                "value": 48
              },
              {
                "timeMs": 155,
                "value": 0
              },
              {
                "timeMs": 310,
                "value": -48
              },
              {
                "timeMs": 465,
                "value": 0
              },
              {
                "timeMs": 620,
                "value": 48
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
                "value": 68
              },
              {
                "timeMs": 155,
                "value": 38
              },
              {
                "timeMs": 310,
                "value": 10
              },
              {
                "timeMs": 465,
                "value": 82
              },
              {
                "timeMs": 620,
                "value": 68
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
                "value": 10
              },
              {
                "timeMs": 155,
                "value": 82
              },
              {
                "timeMs": 310,
                "value": 68
              },
              {
                "timeMs": 465,
                "value": 38
              },
              {
                "timeMs": 620,
                "value": 10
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
                "value": -18
              },
              {
                "timeMs": 155,
                "value": 5
              },
              {
                "timeMs": 310,
                "value": 25
              },
              {
                "timeMs": 465,
                "value": -10
              },
              {
                "timeMs": 620,
                "value": -18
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
                "value": 25
              },
              {
                "timeMs": 155,
                "value": -10
              },
              {
                "timeMs": 310,
                "value": -18
              },
              {
                "timeMs": 465,
                "value": 5
              },
              {
                "timeMs": 620,
                "value": 25
              }
            ]
          }
        ],
        "events": [],
        "_meta": {
          "state": "local_preview",
          "scope": "character",
          "source": "weapon_motion_set",
          "rigId": "humanoid_biped_3q_right",
          "characterId": "hunched_goblin_bentback"
        }
      },
      {
        "assetType": "motion_clip",
        "schemaVersion": "1.0.0",
        "id": "goblin_club_attack_v1",
        "name": "榆木棒 · 蓄力砸击",
        "target": {
          "type": "character",
          "id": "hunched_goblin_bentback"
        },
        "rig": {
          "id": "humanoid_biped_3q_right",
          "version": 2
        },
        "durationMs": 900,
        "loop": false,
        "layer": "primary",
        "blendMode": "override",
        "weaponId": "goblin_club",
        "weaponType": "club",
        "motionRole": "attack",
        "renderOrder": {
          "rightArm": {
            "upperArm": "rear",
            "forearmWeapon": "rear"
          }
        },
        "tracks": [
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
                "timeMs": 180,
                "value": -5
              },
              {
                "timeMs": 360,
                "value": -14
              },
              {
                "timeMs": 540,
                "value": 12
              },
              {
                "timeMs": 720,
                "value": 8
              },
              {
                "timeMs": 900,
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
                "value": 16
              },
              {
                "timeMs": 180,
                "value": 8
              },
              {
                "timeMs": 360,
                "value": -2
              },
              {
                "timeMs": 540,
                "value": 30
              },
              {
                "timeMs": 720,
                "value": 22
              },
              {
                "timeMs": 900,
                "value": 16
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
                "value": 20
              },
              {
                "timeMs": 180,
                "value": 8
              },
              {
                "timeMs": 360,
                "value": -5
              },
              {
                "timeMs": 540,
                "value": 38
              },
              {
                "timeMs": 720,
                "value": 30
              },
              {
                "timeMs": 900,
                "value": 20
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
                "value": -42
              },
              {
                "timeMs": 180,
                "value": -34
              },
              {
                "timeMs": 360,
                "value": -25
              },
              {
                "timeMs": 540,
                "value": -50
              },
              {
                "timeMs": 720,
                "value": -46
              },
              {
                "timeMs": 900,
                "value": -42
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
                "value": -8
              },
              {
                "timeMs": 180,
                "value": 10
              },
              {
                "timeMs": 360,
                "value": 35
              },
              {
                "timeMs": 540,
                "value": -5
              },
              {
                "timeMs": 720,
                "value": -8
              },
              {
                "timeMs": 900,
                "value": -8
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
                "value": -27
              },
              {
                "timeMs": 180,
                "value": -40
              },
              {
                "timeMs": 360,
                "value": -55
              },
              {
                "timeMs": 540,
                "value": -32
              },
              {
                "timeMs": 720,
                "value": -27
              },
              {
                "timeMs": 900,
                "value": -27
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
                "value": 6
              },
              {
                "timeMs": 225,
                "value": 6.4
              },
              {
                "timeMs": 450,
                "value": 6.8
              },
              {
                "timeMs": 675,
                "value": 6.2
              },
              {
                "timeMs": 900,
                "value": 6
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
                "value": -36
              },
              {
                "timeMs": 180,
                "value": -70
              },
              {
                "timeMs": 360,
                "value": -118
              },
              {
                "timeMs": 540,
                "value": -35
              },
              {
                "timeMs": 720,
                "value": 0
              },
              {
                "timeMs": 900,
                "value": -36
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
                "value": -15
              },
              {
                "timeMs": 180,
                "value": -45
              },
              {
                "timeMs": 360,
                "value": -82
              },
              {
                "timeMs": 540,
                "value": -35
              },
              {
                "timeMs": 720,
                "value": -20
              },
              {
                "timeMs": 900,
                "value": -15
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
                "value": -8
              },
              {
                "timeMs": 180,
                "value": -16
              },
              {
                "timeMs": 360,
                "value": -30
              },
              {
                "timeMs": 540,
                "value": 10
              },
              {
                "timeMs": 720,
                "value": -2
              },
              {
                "timeMs": 900,
                "value": -8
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
                "value": -5
              },
              {
                "timeMs": 180,
                "value": 12
              },
              {
                "timeMs": 360,
                "value": 22
              },
              {
                "timeMs": 540,
                "value": -8
              },
              {
                "timeMs": 720,
                "value": -5
              },
              {
                "timeMs": 900,
                "value": -5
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
                "value": 5
              },
              {
                "timeMs": 180,
                "value": -12
              },
              {
                "timeMs": 360,
                "value": -22
              },
              {
                "timeMs": 540,
                "value": 8
              },
              {
                "timeMs": 720,
                "value": 5
              },
              {
                "timeMs": 900,
                "value": 5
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
                "value": 4
              },
              {
                "timeMs": 180,
                "value": -5
              },
              {
                "timeMs": 360,
                "value": -18
              },
              {
                "timeMs": 540,
                "value": 20
              },
              {
                "timeMs": 720,
                "value": 12
              },
              {
                "timeMs": 900,
                "value": 4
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
                "value": -35
              },
              {
                "timeMs": 225,
                "value": -34
              },
              {
                "timeMs": 450,
                "value": -35
              },
              {
                "timeMs": 675,
                "value": -33.5
              },
              {
                "timeMs": 900,
                "value": -35
              }
            ]
          }
        ],
        "events": [],
        "_meta": {
          "state": "local_preview",
          "scope": "character",
          "source": "weapon_motion_set",
          "rigId": "humanoid_biped_3q_right",
          "characterId": "hunched_goblin_bentback"
        }
      },
      {
        "assetType": "motion_clip",
        "schemaVersion": "1.0.0",
        "id": "goblin_spear_idle_v1",
        "name": "裂杆短矛 · 持械待机",
        "target": {
          "type": "character",
          "id": "hunched_goblin_bentback"
        },
        "rig": {
          "id": "humanoid_biped_3q_right",
          "version": 2
        },
        "durationMs": 1500,
        "loop": true,
        "layer": "primary",
        "blendMode": "override",
        "weaponId": "goblin_spear",
        "weaponType": "spear",
        "motionRole": "idle",
        "renderOrder": {
          "rightArm": {
            "upperArm": "rear",
            "forearmWeapon": "rear"
          }
        },
        "tracks": [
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
                "timeMs": 375,
                "value": 0
              },
              {
                "timeMs": 750,
                "value": 0
              },
              {
                "timeMs": 1125,
                "value": 0
              },
              {
                "timeMs": 1500,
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
                "timeMs": 375,
                "value": 0.3
              },
              {
                "timeMs": 750,
                "value": 0.6
              },
              {
                "timeMs": 1125,
                "value": 0.2
              },
              {
                "timeMs": 1500,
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
                "value": 1
              },
              {
                "timeMs": 375,
                "value": 1.6
              },
              {
                "timeMs": 750,
                "value": 1.9
              },
              {
                "timeMs": 1125,
                "value": 1.5
              },
              {
                "timeMs": 1500,
                "value": 1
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
                "value": -2
              },
              {
                "timeMs": 375,
                "value": -2.4
              },
              {
                "timeMs": 750,
                "value": -2.7
              },
              {
                "timeMs": 1125,
                "value": -2.3
              },
              {
                "timeMs": 1500,
                "value": -2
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
                "value": 26
              },
              {
                "timeMs": 375,
                "value": 28
              },
              {
                "timeMs": 750,
                "value": 26
              },
              {
                "timeMs": 1125,
                "value": 24
              },
              {
                "timeMs": 1500,
                "value": 26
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
                "value": -45
              },
              {
                "timeMs": 375,
                "value": -48
              },
              {
                "timeMs": 750,
                "value": -45
              },
              {
                "timeMs": 1125,
                "value": -42
              },
              {
                "timeMs": 1500,
                "value": -45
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
                "value": 8
              },
              {
                "timeMs": 375,
                "value": 10
              },
              {
                "timeMs": 750,
                "value": 8
              },
              {
                "timeMs": 1125,
                "value": 6
              },
              {
                "timeMs": 1500,
                "value": 8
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
                "value": -60
              },
              {
                "timeMs": 375,
                "value": -58
              },
              {
                "timeMs": 750,
                "value": -60
              },
              {
                "timeMs": 1125,
                "value": -62
              },
              {
                "timeMs": 1500,
                "value": -60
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
                "value": -20
              },
              {
                "timeMs": 375,
                "value": -22
              },
              {
                "timeMs": 750,
                "value": -20
              },
              {
                "timeMs": 1125,
                "value": -18
              },
              {
                "timeMs": 1500,
                "value": -20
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
                "value": -4
              },
              {
                "timeMs": 375,
                "value": -6
              },
              {
                "timeMs": 750,
                "value": -4
              },
              {
                "timeMs": 1125,
                "value": -2
              },
              {
                "timeMs": 1500,
                "value": -4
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
                "value": 8
              },
              {
                "timeMs": 375,
                "value": 8
              },
              {
                "timeMs": 750,
                "value": 8
              },
              {
                "timeMs": 1125,
                "value": 8
              },
              {
                "timeMs": 1500,
                "value": 8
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
                "value": -9
              },
              {
                "timeMs": 375,
                "value": -9
              },
              {
                "timeMs": 750,
                "value": -9
              },
              {
                "timeMs": 1125,
                "value": -9
              },
              {
                "timeMs": 1500,
                "value": -9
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
                "value": 35
              },
              {
                "timeMs": 375,
                "value": 34
              },
              {
                "timeMs": 750,
                "value": 35
              },
              {
                "timeMs": 1125,
                "value": 33.5
              },
              {
                "timeMs": 1500,
                "value": 35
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
                "value": -35
              },
              {
                "timeMs": 375,
                "value": -34
              },
              {
                "timeMs": 750,
                "value": -35
              },
              {
                "timeMs": 1125,
                "value": -33.5
              },
              {
                "timeMs": 1500,
                "value": -35
              }
            ]
          }
        ],
        "events": [],
        "_meta": {
          "state": "local_preview",
          "scope": "character",
          "source": "weapon_motion_set",
          "rigId": "humanoid_biped_3q_right",
          "characterId": "hunched_goblin_bentback"
        }
      },
      {
        "assetType": "motion_clip",
        "schemaVersion": "1.0.0",
        "id": "goblin_spear_walk_v1",
        "name": "裂杆短矛 · 持械步行",
        "target": {
          "type": "character",
          "id": "hunched_goblin_bentback"
        },
        "rig": {
          "id": "humanoid_biped_3q_right",
          "version": 2
        },
        "durationMs": 820,
        "loop": true,
        "layer": "primary",
        "blendMode": "override",
        "weaponId": "goblin_spear",
        "weaponType": "spear",
        "motionRole": "walk",
        "renderOrder": {
          "rightArm": {
            "upperArm": "rear",
            "forearmWeapon": "rear"
          }
        },
        "tracks": [
          {
            "boneId": "pelvis",
            "channel": "rotationDeg",
            "interpolation": "easeInOut",
            "keyframes": [
              {
                "timeMs": 0,
                "value": -2
              },
              {
                "timeMs": 205,
                "value": 1
              },
              {
                "timeMs": 410,
                "value": 2
              },
              {
                "timeMs": 615,
                "value": -1
              },
              {
                "timeMs": 820,
                "value": -2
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
                "value": 1
              },
              {
                "timeMs": 205,
                "value": -1
              },
              {
                "timeMs": 410,
                "value": -2
              },
              {
                "timeMs": 615,
                "value": 1
              },
              {
                "timeMs": 820,
                "value": 1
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
                "value": 26
              },
              {
                "timeMs": 205,
                "value": 20
              },
              {
                "timeMs": 410,
                "value": 26
              },
              {
                "timeMs": 615,
                "value": 32
              },
              {
                "timeMs": 820,
                "value": 26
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
                "value": -58
              },
              {
                "timeMs": 205,
                "value": -55
              },
              {
                "timeMs": 410,
                "value": -60
              },
              {
                "timeMs": 615,
                "value": -64
              },
              {
                "timeMs": 820,
                "value": -58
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
                "value": -45
              },
              {
                "timeMs": 205,
                "value": -40
              },
              {
                "timeMs": 410,
                "value": -45
              },
              {
                "timeMs": 615,
                "value": -50
              },
              {
                "timeMs": 820,
                "value": -45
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
                "value": -22
              },
              {
                "timeMs": 205,
                "value": -20
              },
              {
                "timeMs": 410,
                "value": -18
              },
              {
                "timeMs": 615,
                "value": -20
              },
              {
                "timeMs": 820,
                "value": -22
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
                "value": 5
              },
              {
                "timeMs": 205,
                "value": 2
              },
              {
                "timeMs": 410,
                "value": 5
              },
              {
                "timeMs": 615,
                "value": 8
              },
              {
                "timeMs": 820,
                "value": 5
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
                "value": -4
              },
              {
                "timeMs": 205,
                "value": -5
              },
              {
                "timeMs": 410,
                "value": -6
              },
              {
                "timeMs": 615,
                "value": -5
              },
              {
                "timeMs": 820,
                "value": -4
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
                "value": -27
              },
              {
                "timeMs": 205,
                "value": 0
              },
              {
                "timeMs": 410,
                "value": 28
              },
              {
                "timeMs": 615,
                "value": 0
              },
              {
                "timeMs": 820,
                "value": -27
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
                "value": 28
              },
              {
                "timeMs": 205,
                "value": 0
              },
              {
                "timeMs": 410,
                "value": -27
              },
              {
                "timeMs": 615,
                "value": 0
              },
              {
                "timeMs": 820,
                "value": 28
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
                "value": 24
              },
              {
                "timeMs": 205,
                "value": 12
              },
              {
                "timeMs": 410,
                "value": 5
              },
              {
                "timeMs": 615,
                "value": 38
              },
              {
                "timeMs": 820,
                "value": 24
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
                "value": 5
              },
              {
                "timeMs": 205,
                "value": 38
              },
              {
                "timeMs": 410,
                "value": 24
              },
              {
                "timeMs": 615,
                "value": 12
              },
              {
                "timeMs": 820,
                "value": 5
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
                "value": -12
              },
              {
                "timeMs": 205,
                "value": 0
              },
              {
                "timeMs": 410,
                "value": 11
              },
              {
                "timeMs": 615,
                "value": -7
              },
              {
                "timeMs": 820,
                "value": -12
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
                "value": 10
              },
              {
                "timeMs": 205,
                "value": -6
              },
              {
                "timeMs": 410,
                "value": -12
              },
              {
                "timeMs": 615,
                "value": 0
              },
              {
                "timeMs": 820,
                "value": 10
              }
            ]
          }
        ],
        "events": [],
        "_meta": {
          "state": "local_preview",
          "scope": "character",
          "source": "weapon_motion_set",
          "rigId": "humanoid_biped_3q_right",
          "characterId": "hunched_goblin_bentback"
        }
      },
      {
        "assetType": "motion_clip",
        "schemaVersion": "1.0.0",
        "id": "goblin_spear_run_v1",
        "name": "裂杆短矛 · 持械奔跑",
        "target": {
          "type": "character",
          "id": "hunched_goblin_bentback"
        },
        "rig": {
          "id": "humanoid_biped_3q_right",
          "version": 2
        },
        "durationMs": 600,
        "loop": true,
        "layer": "primary",
        "blendMode": "override",
        "weaponId": "goblin_spear",
        "weaponType": "spear",
        "motionRole": "run",
        "renderOrder": {
          "rightArm": {
            "upperArm": "rear",
            "forearmWeapon": "rear"
          }
        },
        "tracks": [
          {
            "boneId": "pelvis",
            "channel": "rotationDeg",
            "interpolation": "easeInOut",
            "keyframes": [
              {
                "timeMs": 0,
                "value": -5
              },
              {
                "timeMs": 150,
                "value": -3
              },
              {
                "timeMs": 300,
                "value": 1
              },
              {
                "timeMs": 450,
                "value": -3
              },
              {
                "timeMs": 600,
                "value": -5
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
                "value": -8
              },
              {
                "timeMs": 150,
                "value": -7
              },
              {
                "timeMs": 300,
                "value": -9
              },
              {
                "timeMs": 450,
                "value": -7
              },
              {
                "timeMs": 600,
                "value": -8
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
                "value": -10
              },
              {
                "timeMs": 150,
                "value": -8
              },
              {
                "timeMs": 300,
                "value": -10
              },
              {
                "timeMs": 450,
                "value": -8
              },
              {
                "timeMs": 600,
                "value": -10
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
                "value": 40
              },
              {
                "timeMs": 150,
                "value": 20
              },
              {
                "timeMs": 300,
                "value": -10
              },
              {
                "timeMs": 450,
                "value": 0
              },
              {
                "timeMs": 600,
                "value": 40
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
                "value": -68
              },
              {
                "timeMs": 150,
                "value": -50
              },
              {
                "timeMs": 300,
                "value": -38
              },
              {
                "timeMs": 450,
                "value": -48
              },
              {
                "timeMs": 600,
                "value": -68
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
                "value": -50
              },
              {
                "timeMs": 150,
                "value": -42
              },
              {
                "timeMs": 300,
                "value": -38
              },
              {
                "timeMs": 450,
                "value": -45
              },
              {
                "timeMs": 600,
                "value": -50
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
                "value": -35
              },
              {
                "timeMs": 150,
                "value": -25
              },
              {
                "timeMs": 300,
                "value": -20
              },
              {
                "timeMs": 450,
                "value": -30
              },
              {
                "timeMs": 600,
                "value": -35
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
                "value": 10
              },
              {
                "timeMs": 150,
                "value": 5
              },
              {
                "timeMs": 300,
                "value": 12
              },
              {
                "timeMs": 450,
                "value": 8
              },
              {
                "timeMs": 600,
                "value": 10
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
                "value": -10
              },
              {
                "timeMs": 150,
                "value": -5
              },
              {
                "timeMs": 300,
                "value": -2
              },
              {
                "timeMs": 450,
                "value": -5
              },
              {
                "timeMs": 600,
                "value": -10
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
                "value": -48
              },
              {
                "timeMs": 150,
                "value": 0
              },
              {
                "timeMs": 300,
                "value": 48
              },
              {
                "timeMs": 450,
                "value": 0
              },
              {
                "timeMs": 600,
                "value": -48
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
                "value": 48
              },
              {
                "timeMs": 150,
                "value": 0
              },
              {
                "timeMs": 300,
                "value": -48
              },
              {
                "timeMs": 450,
                "value": 0
              },
              {
                "timeMs": 600,
                "value": 48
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
                "value": 68
              },
              {
                "timeMs": 150,
                "value": 38
              },
              {
                "timeMs": 300,
                "value": 10
              },
              {
                "timeMs": 450,
                "value": 82
              },
              {
                "timeMs": 600,
                "value": 68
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
                "value": 10
              },
              {
                "timeMs": 150,
                "value": 82
              },
              {
                "timeMs": 300,
                "value": 68
              },
              {
                "timeMs": 450,
                "value": 38
              },
              {
                "timeMs": 600,
                "value": 10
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
                "value": -18
              },
              {
                "timeMs": 150,
                "value": 5
              },
              {
                "timeMs": 300,
                "value": 25
              },
              {
                "timeMs": 450,
                "value": -10
              },
              {
                "timeMs": 600,
                "value": -18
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
                "value": 25
              },
              {
                "timeMs": 150,
                "value": -10
              },
              {
                "timeMs": 300,
                "value": -18
              },
              {
                "timeMs": 450,
                "value": 5
              },
              {
                "timeMs": 600,
                "value": 25
              }
            ]
          }
        ],
        "events": [],
        "_meta": {
          "state": "local_preview",
          "scope": "character",
          "source": "weapon_motion_set",
          "rigId": "humanoid_biped_3q_right",
          "characterId": "hunched_goblin_bentback"
        }
      },
      {
        "assetType": "motion_clip",
        "schemaVersion": "1.0.0",
        "id": "goblin_spear_attack_v1",
        "name": "裂杆短矛 · 投掷攻击",
        "target": {
          "type": "character",
          "id": "hunched_goblin_bentback"
        },
        "rig": {
          "id": "humanoid_biped_3q_right",
          "version": 2
        },
        "durationMs": 900,
        "loop": false,
        "layer": "primary",
        "blendMode": "override",
        "weaponId": "goblin_spear",
        "weaponType": "spear",
        "motionRole": "attack",
        "renderOrder": {
          "rightArm": {
            "upperArm": "rear",
            "forearmWeapon": "rear"
          }
        },
        "tracks": [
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
                "timeMs": 130,
                "value": -5
              },
              {
                "timeMs": 280,
                "value": -10
              },
              {
                "timeMs": 390,
                "value": 8
              },
              {
                "timeMs": 520,
                "value": 4
              },
              {
                "timeMs": 720,
                "value": 0
              },
              {
                "timeMs": 900,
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
                "value": 8
              },
              {
                "timeMs": 130,
                "value": 2
              },
              {
                "timeMs": 280,
                "value": -10
              },
              {
                "timeMs": 390,
                "value": 18
              },
              {
                "timeMs": 520,
                "value": 12
              },
              {
                "timeMs": 720,
                "value": 8
              },
              {
                "timeMs": 900,
                "value": 8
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
                "value": 8
              },
              {
                "timeMs": 130,
                "value": -8
              },
              {
                "timeMs": 280,
                "value": -22
              },
              {
                "timeMs": 390,
                "value": 28
              },
              {
                "timeMs": 520,
                "value": 18
              },
              {
                "timeMs": 720,
                "value": 8
              },
              {
                "timeMs": 900,
                "value": 8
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
                "value": -8
              },
              {
                "timeMs": 130,
                "value": -4
              },
              {
                "timeMs": 280,
                "value": 8
              },
              {
                "timeMs": 390,
                "value": -12
              },
              {
                "timeMs": 520,
                "value": -8
              },
              {
                "timeMs": 720,
                "value": -8
              },
              {
                "timeMs": 900,
                "value": -8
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
                "value": 26
              },
              {
                "timeMs": 130,
                "value": 38
              },
              {
                "timeMs": 280,
                "value": 52
              },
              {
                "timeMs": 390,
                "value": 28
              },
              {
                "timeMs": 520,
                "value": 18
              },
              {
                "timeMs": 720,
                "value": 26
              },
              {
                "timeMs": 900,
                "value": 26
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
                "value": -45
              },
              {
                "timeMs": 130,
                "value": -52
              },
              {
                "timeMs": 280,
                "value": -62
              },
              {
                "timeMs": 390,
                "value": -48
              },
              {
                "timeMs": 520,
                "value": -40
              },
              {
                "timeMs": 720,
                "value": -45
              },
              {
                "timeMs": 900,
                "value": -45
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
                "value": 6
              },
              {
                "timeMs": 130,
                "value": 8
              },
              {
                "timeMs": 280,
                "value": 12
              },
              {
                "timeMs": 390,
                "value": 4
              },
              {
                "timeMs": 520,
                "value": 2
              },
              {
                "timeMs": 720,
                "value": 6
              },
              {
                "timeMs": 900,
                "value": 6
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
                "value": -60
              },
              {
                "timeMs": 130,
                "value": -88
              },
              {
                "timeMs": 280,
                "value": -105
              },
              {
                "timeMs": 390,
                "value": -18
              },
              {
                "timeMs": 520,
                "value": 18
              },
              {
                "timeMs": 720,
                "value": -48
              },
              {
                "timeMs": 900,
                "value": -60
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
                "value": -20
              },
              {
                "timeMs": 130,
                "value": -55
              },
              {
                "timeMs": 280,
                "value": -82
              },
              {
                "timeMs": 390,
                "value": -28
              },
              {
                "timeMs": 520,
                "value": -8
              },
              {
                "timeMs": 720,
                "value": -18
              },
              {
                "timeMs": 900,
                "value": -20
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
                "value": -4
              },
              {
                "timeMs": 130,
                "value": 8
              },
              {
                "timeMs": 280,
                "value": 18
              },
              {
                "timeMs": 390,
                "value": 28
              },
              {
                "timeMs": 520,
                "value": 14
              },
              {
                "timeMs": 720,
                "value": -2
              },
              {
                "timeMs": 900,
                "value": -4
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
                "value": -5
              },
              {
                "timeMs": 130,
                "value": -16
              },
              {
                "timeMs": 280,
                "value": -24
              },
              {
                "timeMs": 390,
                "value": 10
              },
              {
                "timeMs": 520,
                "value": 6
              },
              {
                "timeMs": 720,
                "value": -3
              },
              {
                "timeMs": 900,
                "value": -5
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
                "value": 5
              },
              {
                "timeMs": 130,
                "value": 14
              },
              {
                "timeMs": 280,
                "value": 22
              },
              {
                "timeMs": 390,
                "value": -12
              },
              {
                "timeMs": 520,
                "value": -8
              },
              {
                "timeMs": 720,
                "value": 4
              },
              {
                "timeMs": 900,
                "value": 5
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
                "value": 4
              },
              {
                "timeMs": 130,
                "value": -16
              },
              {
                "timeMs": 280,
                "value": -30
              },
              {
                "timeMs": 390,
                "value": 26
              },
              {
                "timeMs": 520,
                "value": 18
              },
              {
                "timeMs": 720,
                "value": 4
              },
              {
                "timeMs": 900,
                "value": 4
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
                "value": -35
              },
              {
                "timeMs": 130,
                "value": -30
              },
              {
                "timeMs": 280,
                "value": -24
              },
              {
                "timeMs": 390,
                "value": -38
              },
              {
                "timeMs": 520,
                "value": -38
              },
              {
                "timeMs": 720,
                "value": -35
              },
              {
                "timeMs": 900,
                "value": -35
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
                "timeMs": 130,
                "value": 8
              },
              {
                "timeMs": 280,
                "value": 18
              },
              {
                "timeMs": 390,
                "value": 5
              },
              {
                "timeMs": 520,
                "value": 0
              },
              {
                "timeMs": 720,
                "value": 0
              },
              {
                "timeMs": 900,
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
                "timeMs": 130,
                "value": -8
              },
              {
                "timeMs": 280,
                "value": -14
              },
              {
                "timeMs": 390,
                "value": 12
              },
              {
                "timeMs": 520,
                "value": 6
              },
              {
                "timeMs": 720,
                "value": 0
              },
              {
                "timeMs": 900,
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
                "timeMs": 130,
                "value": -5
              },
              {
                "timeMs": 280,
                "value": -10
              },
              {
                "timeMs": 390,
                "value": 12
              },
              {
                "timeMs": 520,
                "value": 8
              },
              {
                "timeMs": 720,
                "value": 0
              },
              {
                "timeMs": 900,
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
                "timeMs": 130,
                "value": 6
              },
              {
                "timeMs": 280,
                "value": 12
              },
              {
                "timeMs": 390,
                "value": -10
              },
              {
                "timeMs": 520,
                "value": -6
              },
              {
                "timeMs": 720,
                "value": 0
              },
              {
                "timeMs": 900,
                "value": 0
              }
            ]
          }
        ],
        "events": [],
        "_meta": {
          "state": "local_preview",
          "scope": "character",
          "source": "weapon_motion_set",
          "rigId": "humanoid_biped_3q_right",
          "characterId": "hunched_goblin_bentback"
        },
        "weaponGripDirection": "inward"
      },
      {
        "assetType": "motion_clip",
        "schemaVersion": "1.0.0",
        "id": "goblin_axe_idle_v1",
        "name": "豁口手斧 · 持械待机",
        "target": {
          "type": "character",
          "id": "hunched_goblin_bentback"
        },
        "rig": {
          "id": "humanoid_biped_3q_right",
          "version": 2
        },
        "durationMs": 1450,
        "loop": true,
        "layer": "primary",
        "blendMode": "override",
        "weaponId": "goblin_axe",
        "weaponType": "axe",
        "motionRole": "idle",
        "renderOrder": {
          "rightArm": {
            "upperArm": "rear",
            "forearmWeapon": "rear"
          }
        },
        "tracks": [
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
                "timeMs": 363,
                "value": 0
              },
              {
                "timeMs": 725,
                "value": 0
              },
              {
                "timeMs": 1088,
                "value": 0
              },
              {
                "timeMs": 1450,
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
                "timeMs": 363,
                "value": 0.3
              },
              {
                "timeMs": 725,
                "value": 0.6
              },
              {
                "timeMs": 1088,
                "value": 0.2
              },
              {
                "timeMs": 1450,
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
                "value": 1
              },
              {
                "timeMs": 363,
                "value": 1.6
              },
              {
                "timeMs": 725,
                "value": 1.9
              },
              {
                "timeMs": 1088,
                "value": 1.5
              },
              {
                "timeMs": 1450,
                "value": 1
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
                "value": -2
              },
              {
                "timeMs": 363,
                "value": -2.4
              },
              {
                "timeMs": 725,
                "value": -2.7
              },
              {
                "timeMs": 1088,
                "value": -2.3
              },
              {
                "timeMs": 1450,
                "value": -2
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
                "value": 25.76
              },
              {
                "timeMs": 363,
                "value": 26.8
              },
              {
                "timeMs": 725,
                "value": 24.7
              },
              {
                "timeMs": 1088,
                "value": 25.3
              },
              {
                "timeMs": 1450,
                "value": 25.76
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
                "value": -27
              },
              {
                "timeMs": 363,
                "value": -27.5
              },
              {
                "timeMs": 725,
                "value": -28
              },
              {
                "timeMs": 1088,
                "value": -27.4
              },
              {
                "timeMs": 1450,
                "value": -27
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
                "value": 6
              },
              {
                "timeMs": 363,
                "value": 6.4
              },
              {
                "timeMs": 725,
                "value": 6.8
              },
              {
                "timeMs": 1088,
                "value": 6.2
              },
              {
                "timeMs": 1450,
                "value": 6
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
                "value": -28
              },
              {
                "timeMs": 363,
                "value": -25
              },
              {
                "timeMs": 725,
                "value": -28
              },
              {
                "timeMs": 1088,
                "value": -31
              },
              {
                "timeMs": 1450,
                "value": -28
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
                "value": -35
              },
              {
                "timeMs": 363,
                "value": -32
              },
              {
                "timeMs": 725,
                "value": -35
              },
              {
                "timeMs": 1088,
                "value": -38
              },
              {
                "timeMs": 1450,
                "value": -35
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
                "timeMs": 363,
                "value": 3
              },
              {
                "timeMs": 725,
                "value": 0
              },
              {
                "timeMs": 1088,
                "value": -3
              },
              {
                "timeMs": 1450,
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
                "value": 8
              },
              {
                "timeMs": 363,
                "value": 8
              },
              {
                "timeMs": 725,
                "value": 8
              },
              {
                "timeMs": 1088,
                "value": 8
              },
              {
                "timeMs": 1450,
                "value": 8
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
                "value": -9
              },
              {
                "timeMs": 363,
                "value": -9
              },
              {
                "timeMs": 725,
                "value": -9
              },
              {
                "timeMs": 1088,
                "value": -9
              },
              {
                "timeMs": 1450,
                "value": -9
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
                "value": 35
              },
              {
                "timeMs": 363,
                "value": 34
              },
              {
                "timeMs": 725,
                "value": 35
              },
              {
                "timeMs": 1088,
                "value": 33.5
              },
              {
                "timeMs": 1450,
                "value": 35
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
                "value": -35
              },
              {
                "timeMs": 363,
                "value": -34
              },
              {
                "timeMs": 725,
                "value": -35
              },
              {
                "timeMs": 1088,
                "value": -33.5
              },
              {
                "timeMs": 1450,
                "value": -35
              }
            ]
          }
        ],
        "events": [],
        "_meta": {
          "state": "local_preview",
          "scope": "character",
          "source": "weapon_motion_set",
          "rigId": "humanoid_biped_3q_right",
          "characterId": "hunched_goblin_bentback"
        }
      },
      {
        "assetType": "motion_clip",
        "schemaVersion": "1.0.0",
        "id": "goblin_axe_walk_v1",
        "name": "豁口手斧 · 持械步行",
        "target": {
          "type": "character",
          "id": "hunched_goblin_bentback"
        },
        "rig": {
          "id": "humanoid_biped_3q_right",
          "version": 2
        },
        "durationMs": 850,
        "loop": true,
        "layer": "primary",
        "blendMode": "override",
        "weaponId": "goblin_axe",
        "weaponType": "axe",
        "motionRole": "walk",
        "renderOrder": {
          "rightArm": {
            "upperArm": "rear",
            "forearmWeapon": "rear"
          }
        },
        "tracks": [
          {
            "boneId": "pelvis",
            "channel": "rotationDeg",
            "interpolation": "easeInOut",
            "keyframes": [
              {
                "timeMs": 0,
                "value": -2
              },
              {
                "timeMs": 213,
                "value": 1
              },
              {
                "timeMs": 425,
                "value": 2
              },
              {
                "timeMs": 638,
                "value": -1
              },
              {
                "timeMs": 850,
                "value": -2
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
                "value": 1
              },
              {
                "timeMs": 213,
                "value": -1
              },
              {
                "timeMs": 425,
                "value": -2
              },
              {
                "timeMs": 638,
                "value": 1
              },
              {
                "timeMs": 850,
                "value": 1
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
                "value": 18
              },
              {
                "timeMs": 213,
                "value": 0
              },
              {
                "timeMs": 425,
                "value": -20
              },
              {
                "timeMs": 638,
                "value": 0
              },
              {
                "timeMs": 850,
                "value": 18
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
                "value": -28
              },
              {
                "timeMs": 213,
                "value": -20
              },
              {
                "timeMs": 425,
                "value": -34
              },
              {
                "timeMs": 638,
                "value": -40
              },
              {
                "timeMs": 850,
                "value": -28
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
                "value": -20
              },
              {
                "timeMs": 213,
                "value": -17
              },
              {
                "timeMs": 425,
                "value": -20
              },
              {
                "timeMs": 638,
                "value": -24
              },
              {
                "timeMs": 850,
                "value": -20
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
                "value": -35
              },
              {
                "timeMs": 213,
                "value": -32
              },
              {
                "timeMs": 425,
                "value": -30
              },
              {
                "timeMs": 638,
                "value": -38
              },
              {
                "timeMs": 850,
                "value": -35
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
                "value": 5
              },
              {
                "timeMs": 213,
                "value": 2
              },
              {
                "timeMs": 425,
                "value": 5
              },
              {
                "timeMs": 638,
                "value": 8
              },
              {
                "timeMs": 850,
                "value": 5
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
                "timeMs": 213,
                "value": 5
              },
              {
                "timeMs": 425,
                "value": 0
              },
              {
                "timeMs": 638,
                "value": -5
              },
              {
                "timeMs": 850,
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
                "value": -27
              },
              {
                "timeMs": 213,
                "value": 0
              },
              {
                "timeMs": 425,
                "value": 28
              },
              {
                "timeMs": 638,
                "value": 0
              },
              {
                "timeMs": 850,
                "value": -27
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
                "value": 28
              },
              {
                "timeMs": 213,
                "value": 0
              },
              {
                "timeMs": 425,
                "value": -27
              },
              {
                "timeMs": 638,
                "value": 0
              },
              {
                "timeMs": 850,
                "value": 28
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
                "value": 24
              },
              {
                "timeMs": 213,
                "value": 12
              },
              {
                "timeMs": 425,
                "value": 5
              },
              {
                "timeMs": 638,
                "value": 38
              },
              {
                "timeMs": 850,
                "value": 24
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
                "value": 5
              },
              {
                "timeMs": 213,
                "value": 38
              },
              {
                "timeMs": 425,
                "value": 24
              },
              {
                "timeMs": 638,
                "value": 12
              },
              {
                "timeMs": 850,
                "value": 5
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
                "value": -12
              },
              {
                "timeMs": 213,
                "value": 0
              },
              {
                "timeMs": 425,
                "value": 11
              },
              {
                "timeMs": 638,
                "value": -7
              },
              {
                "timeMs": 850,
                "value": -12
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
                "value": 10
              },
              {
                "timeMs": 213,
                "value": -6
              },
              {
                "timeMs": 425,
                "value": -12
              },
              {
                "timeMs": 638,
                "value": 0
              },
              {
                "timeMs": 850,
                "value": 10
              }
            ]
          }
        ],
        "events": [],
        "_meta": {
          "state": "local_preview",
          "scope": "character",
          "source": "weapon_motion_set",
          "rigId": "humanoid_biped_3q_right",
          "characterId": "hunched_goblin_bentback"
        }
      },
      {
        "assetType": "motion_clip",
        "schemaVersion": "1.0.0",
        "id": "goblin_axe_run_v1",
        "name": "豁口手斧 · 持械奔跑",
        "target": {
          "type": "character",
          "id": "hunched_goblin_bentback"
        },
        "rig": {
          "id": "humanoid_biped_3q_right",
          "version": 2
        },
        "durationMs": 620,
        "loop": true,
        "layer": "primary",
        "blendMode": "override",
        "weaponId": "goblin_axe",
        "weaponType": "axe",
        "motionRole": "run",
        "renderOrder": {
          "rightArm": {
            "upperArm": "rear",
            "forearmWeapon": "rear"
          }
        },
        "tracks": [
          {
            "boneId": "pelvis",
            "channel": "rotationDeg",
            "interpolation": "easeInOut",
            "keyframes": [
              {
                "timeMs": 0,
                "value": -5
              },
              {
                "timeMs": 155,
                "value": -3
              },
              {
                "timeMs": 310,
                "value": 1
              },
              {
                "timeMs": 465,
                "value": -3
              },
              {
                "timeMs": 620,
                "value": -5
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
                "value": -8
              },
              {
                "timeMs": 155,
                "value": -7
              },
              {
                "timeMs": 310,
                "value": -9
              },
              {
                "timeMs": 465,
                "value": -7
              },
              {
                "timeMs": 620,
                "value": -8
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
                "value": -10
              },
              {
                "timeMs": 155,
                "value": -8
              },
              {
                "timeMs": 310,
                "value": -10
              },
              {
                "timeMs": 465,
                "value": -8
              },
              {
                "timeMs": 620,
                "value": -10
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
                "value": 40
              },
              {
                "timeMs": 155,
                "value": 0
              },
              {
                "timeMs": 310,
                "value": -43
              },
              {
                "timeMs": 465,
                "value": 0
              },
              {
                "timeMs": 620,
                "value": 40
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
                "value": -45
              },
              {
                "timeMs": 155,
                "value": -20
              },
              {
                "timeMs": 310,
                "value": -5
              },
              {
                "timeMs": 465,
                "value": -20
              },
              {
                "timeMs": 620,
                "value": -45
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
                "value": -60
              },
              {
                "timeMs": 155,
                "value": -60
              },
              {
                "timeMs": 310,
                "value": -64
              },
              {
                "timeMs": 465,
                "value": -62
              },
              {
                "timeMs": 620,
                "value": -60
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
                "value": -45
              },
              {
                "timeMs": 155,
                "value": -30
              },
              {
                "timeMs": 310,
                "value": -25
              },
              {
                "timeMs": 465,
                "value": -35
              },
              {
                "timeMs": 620,
                "value": -45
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
                "value": 10
              },
              {
                "timeMs": 155,
                "value": 5
              },
              {
                "timeMs": 310,
                "value": 12
              },
              {
                "timeMs": 465,
                "value": 8
              },
              {
                "timeMs": 620,
                "value": 10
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
                "value": -8
              },
              {
                "timeMs": 155,
                "value": 0
              },
              {
                "timeMs": 310,
                "value": 5
              },
              {
                "timeMs": 465,
                "value": 0
              },
              {
                "timeMs": 620,
                "value": -8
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
                "value": -48
              },
              {
                "timeMs": 155,
                "value": 0
              },
              {
                "timeMs": 310,
                "value": 48
              },
              {
                "timeMs": 465,
                "value": 0
              },
              {
                "timeMs": 620,
                "value": -48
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
                "value": 48
              },
              {
                "timeMs": 155,
                "value": 0
              },
              {
                "timeMs": 310,
                "value": -48
              },
              {
                "timeMs": 465,
                "value": 0
              },
              {
                "timeMs": 620,
                "value": 48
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
                "value": 68
              },
              {
                "timeMs": 155,
                "value": 38
              },
              {
                "timeMs": 310,
                "value": 10
              },
              {
                "timeMs": 465,
                "value": 82
              },
              {
                "timeMs": 620,
                "value": 68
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
                "value": 10
              },
              {
                "timeMs": 155,
                "value": 82
              },
              {
                "timeMs": 310,
                "value": 68
              },
              {
                "timeMs": 465,
                "value": 38
              },
              {
                "timeMs": 620,
                "value": 10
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
                "value": -18
              },
              {
                "timeMs": 155,
                "value": 5
              },
              {
                "timeMs": 310,
                "value": 25
              },
              {
                "timeMs": 465,
                "value": -10
              },
              {
                "timeMs": 620,
                "value": -18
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
                "value": 25
              },
              {
                "timeMs": 155,
                "value": -10
              },
              {
                "timeMs": 310,
                "value": -18
              },
              {
                "timeMs": 465,
                "value": 5
              },
              {
                "timeMs": 620,
                "value": 25
              }
            ]
          }
        ],
        "events": [],
        "_meta": {
          "state": "local_preview",
          "scope": "character",
          "source": "weapon_motion_set",
          "rigId": "humanoid_biped_3q_right",
          "characterId": "hunched_goblin_bentback"
        }
      },
      {
        "assetType": "motion_clip",
        "schemaVersion": "1.0.0",
        "id": "goblin_axe_attack_v1",
        "name": "豁口手斧 · 侧身劈砍",
        "target": {
          "type": "character",
          "id": "hunched_goblin_bentback"
        },
        "rig": {
          "id": "humanoid_biped_3q_right",
          "version": 2
        },
        "durationMs": 820,
        "loop": false,
        "layer": "primary",
        "blendMode": "override",
        "weaponId": "goblin_axe",
        "weaponType": "axe",
        "motionRole": "attack",
        "renderOrder": {
          "rightArm": {
            "upperArm": "rear",
            "forearmWeapon": "rear"
          }
        },
        "tracks": [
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
                "timeMs": 164,
                "value": -4
              },
              {
                "timeMs": 328,
                "value": -12
              },
              {
                "timeMs": 492,
                "value": 14
              },
              {
                "timeMs": 656,
                "value": 8
              },
              {
                "timeMs": 820,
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
                "value": 16
              },
              {
                "timeMs": 164,
                "value": 8
              },
              {
                "timeMs": 328,
                "value": -2
              },
              {
                "timeMs": 492,
                "value": 30
              },
              {
                "timeMs": 656,
                "value": 20
              },
              {
                "timeMs": 820,
                "value": 16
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
                "value": 20
              },
              {
                "timeMs": 164,
                "value": 10
              },
              {
                "timeMs": 328,
                "value": -6
              },
              {
                "timeMs": 492,
                "value": 40
              },
              {
                "timeMs": 656,
                "value": 28
              },
              {
                "timeMs": 820,
                "value": 20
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
                "value": -42
              },
              {
                "timeMs": 164,
                "value": -35
              },
              {
                "timeMs": 328,
                "value": -28
              },
              {
                "timeMs": 492,
                "value": -50
              },
              {
                "timeMs": 656,
                "value": -45
              },
              {
                "timeMs": 820,
                "value": -42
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
                "value": -8
              },
              {
                "timeMs": 164,
                "value": 12
              },
              {
                "timeMs": 328,
                "value": 34
              },
              {
                "timeMs": 492,
                "value": -8
              },
              {
                "timeMs": 656,
                "value": -8
              },
              {
                "timeMs": 820,
                "value": -8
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
                "value": -27
              },
              {
                "timeMs": 164,
                "value": -40
              },
              {
                "timeMs": 328,
                "value": -58
              },
              {
                "timeMs": 492,
                "value": -30
              },
              {
                "timeMs": 656,
                "value": -27
              },
              {
                "timeMs": 820,
                "value": -27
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
                "value": 6
              },
              {
                "timeMs": 205,
                "value": 6.4
              },
              {
                "timeMs": 410,
                "value": 6.8
              },
              {
                "timeMs": 615,
                "value": 6.2
              },
              {
                "timeMs": 820,
                "value": 6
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
                "value": -28
              },
              {
                "timeMs": 164,
                "value": -65
              },
              {
                "timeMs": 328,
                "value": -112
              },
              {
                "timeMs": 492,
                "value": -10
              },
              {
                "timeMs": 656,
                "value": 20
              },
              {
                "timeMs": 820,
                "value": -28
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
                "value": -35
              },
              {
                "timeMs": 164,
                "value": -55
              },
              {
                "timeMs": 328,
                "value": -78
              },
              {
                "timeMs": 492,
                "value": -20
              },
              {
                "timeMs": 656,
                "value": -30
              },
              {
                "timeMs": 820,
                "value": -35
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
                "timeMs": 164,
                "value": -15
              },
              {
                "timeMs": 328,
                "value": -28
              },
              {
                "timeMs": 492,
                "value": 15
              },
              {
                "timeMs": 656,
                "value": 5
              },
              {
                "timeMs": 820,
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
                "value": -5
              },
              {
                "timeMs": 164,
                "value": 12
              },
              {
                "timeMs": 328,
                "value": 20
              },
              {
                "timeMs": 492,
                "value": -8
              },
              {
                "timeMs": 656,
                "value": -5
              },
              {
                "timeMs": 820,
                "value": -5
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
                "value": 5
              },
              {
                "timeMs": 164,
                "value": -12
              },
              {
                "timeMs": 328,
                "value": -20
              },
              {
                "timeMs": 492,
                "value": 8
              },
              {
                "timeMs": 656,
                "value": 5
              },
              {
                "timeMs": 820,
                "value": 5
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
                "value": 4
              },
              {
                "timeMs": 164,
                "value": -6
              },
              {
                "timeMs": 328,
                "value": -18
              },
              {
                "timeMs": 492,
                "value": 18
              },
              {
                "timeMs": 656,
                "value": 10
              },
              {
                "timeMs": 820,
                "value": 4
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
                "value": -35
              },
              {
                "timeMs": 205,
                "value": -34
              },
              {
                "timeMs": 410,
                "value": -35
              },
              {
                "timeMs": 615,
                "value": -33.5
              },
              {
                "timeMs": 820,
                "value": -35
              }
            ]
          }
        ],
        "events": [],
        "_meta": {
          "state": "local_preview",
          "scope": "character",
          "source": "weapon_motion_set",
          "rigId": "humanoid_biped_3q_right",
          "characterId": "hunched_goblin_bentback"
        }
      }
    ]
  }
];
