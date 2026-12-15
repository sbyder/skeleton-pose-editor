// Approved Rig and Motion snapshots synchronized from the RPG asset server.
window.EDITOR_ASSET_CATALOG = {
  "schema": "rpg-asset-editor-catalog-v1",
  "source": "RPG asset server",
  "syncedAt": "2026-12-15",
  "rigs": [
    {
      "serverAsset": {
        "id": "humanoid_biped_3q_right",
        "version": "2.0.0",
        "state": "approved",
        "kind": "rig",
        "name": "通用双足人形 / 右前3/4（腕关节版）"
      },
      "data": {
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
      }
    },
    {
      "serverAsset": {
        "id": "quadruped_side",
        "version": "1.0.0",
        "state": "approved",
        "kind": "rig",
        "name": "通用四足兽形 / 侧视"
      },
      "data": {
        "assetType": "rig_template",
        "id": "quadruped_side",
        "schemaVersion": "1.0.0",
        "version": "1.0.0",
        "name": "通用四足兽形 / 侧视",
        "view": {
          "id": "side"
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
              "x": -50,
              "y": -130
            },
            "lengthPx": 37,
            "defaultRotationDeg": 0,
            "rotationLimitsDeg": [
              -25,
              25
            ]
          },
          {
            "id": "spine_mid",
            "parentId": "pelvis",
            "role": "spine_mid",
            "bindOffset": {
              "x": 56,
              "y": -23
            },
            "lengthPx": 70,
            "defaultRotationDeg": 0,
            "rotationLimitsDeg": [
              -25,
              25
            ]
          },
          {
            "id": "chest",
            "parentId": "spine_mid",
            "role": "chest",
            "bindOffset": {
              "x": 70,
              "y": -1
            },
            "lengthPx": 52,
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
              "x": 39,
              "y": -25
            },
            "lengthPx": 39,
            "defaultRotationDeg": 0,
            "rotationLimitsDeg": [
              -40,
              40
            ]
          },
          {
            "id": "head",
            "parentId": "neck",
            "role": "head",
            "bindOffset": {
              "x": 35,
              "y": -14
            },
            "lengthPx": 38,
            "defaultRotationDeg": 0,
            "rotationLimitsDeg": [
              -45,
              45
            ]
          },
          {
            "id": "muzzle",
            "parentId": "head",
            "role": "muzzle",
            "bindOffset": {
              "x": 37,
              "y": 10
            },
            "lengthPx": 20,
            "defaultRotationDeg": 0,
            "rotationLimitsDeg": [
              -10,
              10
            ]
          },
          {
            "id": "fore_upper_l",
            "parentId": "chest",
            "role": "fore_upper_left",
            "bindOffset": {
              "x": -11,
              "y": 35
            },
            "lengthPx": 48,
            "defaultRotationDeg": 0,
            "rotationLimitsDeg": [
              -65,
              85
            ]
          },
          {
            "id": "fore_lower_l",
            "parentId": "fore_upper_l",
            "role": "fore_lower_left",
            "bindOffset": {
              "x": -6,
              "y": 51
            },
            "lengthPx": 55,
            "defaultRotationDeg": 0,
            "rotationLimitsDeg": [
              -15,
              110
            ]
          },
          {
            "id": "fore_paw_l",
            "parentId": "fore_lower_l",
            "role": "fore_paw_left",
            "bindOffset": {
              "x": 8,
              "y": 46
            },
            "lengthPx": 25,
            "defaultRotationDeg": 0,
            "rotationLimitsDeg": [
              -40,
              40
            ]
          },
          {
            "id": "fore_upper_r",
            "parentId": "chest",
            "role": "fore_upper_right",
            "bindOffset": {
              "x": 13,
              "y": 38
            },
            "lengthPx": 48,
            "defaultRotationDeg": 0,
            "rotationLimitsDeg": [
              -65,
              85
            ]
          },
          {
            "id": "fore_lower_r",
            "parentId": "fore_upper_r",
            "role": "fore_lower_right",
            "bindOffset": {
              "x": -2,
              "y": 54
            },
            "lengthPx": 55,
            "defaultRotationDeg": 0,
            "rotationLimitsDeg": [
              -15,
              110
            ]
          },
          {
            "id": "fore_paw_r",
            "parentId": "fore_lower_r",
            "role": "fore_paw_right",
            "bindOffset": {
              "x": 9,
              "y": 45
            },
            "lengthPx": 25,
            "defaultRotationDeg": 0,
            "rotationLimitsDeg": [
              -40,
              40
            ]
          },
          {
            "id": "hind_upper_l",
            "parentId": "pelvis",
            "role": "hind_upper_left",
            "bindOffset": {
              "x": -27,
              "y": 20
            },
            "lengthPx": 52,
            "defaultRotationDeg": 0,
            "rotationLimitsDeg": [
              -75,
              85
            ]
          },
          {
            "id": "hind_lower_l",
            "parentId": "hind_upper_l",
            "role": "hind_lower_left",
            "bindOffset": {
              "x": -6,
              "y": 56
            },
            "lengthPx": 48,
            "defaultRotationDeg": 0,
            "rotationLimitsDeg": [
              -15,
              125
            ]
          },
          {
            "id": "hind_paw_l",
            "parentId": "hind_lower_l",
            "role": "hind_paw_left",
            "bindOffset": {
              "x": 11,
              "y": 47
            },
            "lengthPx": 23,
            "defaultRotationDeg": 0,
            "rotationLimitsDeg": [
              -40,
              40
            ]
          },
          {
            "id": "hind_upper_r",
            "parentId": "pelvis",
            "role": "hind_upper_right",
            "bindOffset": {
              "x": 15,
              "y": 25
            },
            "lengthPx": 52,
            "defaultRotationDeg": 0,
            "rotationLimitsDeg": [
              -75,
              85
            ]
          },
          {
            "id": "hind_lower_r",
            "parentId": "hind_upper_r",
            "role": "hind_lower_right",
            "bindOffset": {
              "x": 1,
              "y": 56
            },
            "lengthPx": 48,
            "defaultRotationDeg": 0,
            "rotationLimitsDeg": [
              -15,
              125
            ]
          },
          {
            "id": "hind_paw_r",
            "parentId": "hind_lower_r",
            "role": "hind_paw_right",
            "bindOffset": {
              "x": 10,
              "y": 47
            },
            "lengthPx": 23,
            "defaultRotationDeg": 0,
            "rotationLimitsDeg": [
              -40,
              40
            ]
          },
          {
            "id": "tail_base",
            "parentId": "pelvis",
            "role": "tail_base",
            "bindOffset": {
              "x": -40,
              "y": -17
            },
            "lengthPx": 44,
            "defaultRotationDeg": 0,
            "rotationLimitsDeg": [
              -75,
              75
            ]
          },
          {
            "id": "tail_mid",
            "parentId": "tail_base",
            "role": "tail_mid",
            "bindOffset": {
              "x": -43,
              "y": 12
            },
            "lengthPx": 44,
            "defaultRotationDeg": 0,
            "rotationLimitsDeg": [
              -75,
              75
            ]
          },
          {
            "id": "tail_tip",
            "parentId": "tail_mid",
            "role": "tail_tip",
            "bindOffset": {
              "x": -45,
              "y": 7
            },
            "lengthPx": 30,
            "defaultRotationDeg": 0,
            "rotationLimitsDeg": [
              -75,
              75
            ]
          }
        ]
      }
    },
    {
      "serverAsset": {
        "id": "avian_winged_3q",
        "version": "1.0.0",
        "state": "approved",
        "kind": "rig",
        "name": "通用双翼鸟形 / 3/4"
      },
      "data": {
        "assetType": "rig_template",
        "id": "avian_winged_3q",
        "schemaVersion": "1.0.0",
        "version": "1.0.0",
        "name": "通用双翼鸟形 / 3/4",
        "view": {
          "id": "three_quarter"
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
              "y": -108
            },
            "lengthPx": 33,
            "defaultRotationDeg": 0,
            "rotationLimitsDeg": [
              -25,
              25
            ]
          },
          {
            "id": "torso",
            "parentId": "pelvis",
            "role": "torso",
            "bindOffset": {
              "x": 0,
              "y": -41
            },
            "lengthPx": 70,
            "defaultRotationDeg": 0,
            "rotationLimitsDeg": [
              -35,
              35
            ]
          },
          {
            "id": "neck_base",
            "parentId": "torso",
            "role": "neck_base",
            "bindOffset": {
              "x": 12,
              "y": -60
            },
            "lengthPx": 30,
            "defaultRotationDeg": 0,
            "rotationLimitsDeg": [
              -45,
              45
            ]
          },
          {
            "id": "neck_mid",
            "parentId": "neck_base",
            "role": "neck_mid",
            "bindOffset": {
              "x": 10,
              "y": -29
            },
            "lengthPx": 30,
            "defaultRotationDeg": 0,
            "rotationLimitsDeg": [
              -50,
              50
            ]
          },
          {
            "id": "head",
            "parentId": "neck_mid",
            "role": "head",
            "bindOffset": {
              "x": 8,
              "y": -31
            },
            "lengthPx": 32,
            "defaultRotationDeg": 0,
            "rotationLimitsDeg": [
              -50,
              50
            ]
          },
          {
            "id": "beak",
            "parentId": "head",
            "role": "beak",
            "bindOffset": {
              "x": 28,
              "y": -3
            },
            "lengthPx": 23,
            "defaultRotationDeg": 0,
            "rotationLimitsDeg": [
              -15,
              15
            ]
          },
          {
            "id": "wing_upper_l",
            "parentId": "torso",
            "role": "wing_upper_left",
            "bindOffset": {
              "x": -31,
              "y": -39
            },
            "lengthPx": 70,
            "defaultRotationDeg": 0,
            "rotationLimitsDeg": [
              -110,
              130
            ]
          },
          {
            "id": "wing_lower_l",
            "parentId": "wing_upper_l",
            "role": "wing_lower_left",
            "bindOffset": {
              "x": -63,
              "y": 12
            },
            "lengthPx": 76,
            "defaultRotationDeg": 0,
            "rotationLimitsDeg": [
              -5,
              145
            ]
          },
          {
            "id": "wing_tip_l",
            "parentId": "wing_lower_l",
            "role": "wing_tip_left",
            "bindOffset": {
              "x": -68,
              "y": 2
            },
            "lengthPx": 65,
            "defaultRotationDeg": 0,
            "rotationLimitsDeg": [
              -10,
              100
            ]
          },
          {
            "id": "wing_upper_r",
            "parentId": "torso",
            "role": "wing_upper_right",
            "bindOffset": {
              "x": 31,
              "y": -39
            },
            "lengthPx": 70,
            "defaultRotationDeg": 0,
            "rotationLimitsDeg": [
              -110,
              130
            ]
          },
          {
            "id": "wing_lower_r",
            "parentId": "wing_upper_r",
            "role": "wing_lower_right",
            "bindOffset": {
              "x": 65,
              "y": 12
            },
            "lengthPx": 76,
            "defaultRotationDeg": 0,
            "rotationLimitsDeg": [
              -5,
              145
            ]
          },
          {
            "id": "wing_tip_r",
            "parentId": "wing_lower_r",
            "role": "wing_tip_right",
            "bindOffset": {
              "x": 67,
              "y": 2
            },
            "lengthPx": 65,
            "defaultRotationDeg": 0,
            "rotationLimitsDeg": [
              -10,
              100
            ]
          },
          {
            "id": "thigh_l",
            "parentId": "pelvis",
            "role": "thigh_left",
            "bindOffset": {
              "x": -17,
              "y": 8
            },
            "lengthPx": 49,
            "defaultRotationDeg": 0,
            "rotationLimitsDeg": [
              -80,
              80
            ]
          },
          {
            "id": "shin_l",
            "parentId": "thigh_l",
            "role": "shin_left",
            "bindOffset": {
              "x": -12,
              "y": 45
            },
            "lengthPx": 43,
            "defaultRotationDeg": 0,
            "rotationLimitsDeg": [
              -15,
              130
            ]
          },
          {
            "id": "foot_l",
            "parentId": "shin_l",
            "role": "foot_left",
            "bindOffset": {
              "x": -2,
              "y": 39
            },
            "lengthPx": 25,
            "defaultRotationDeg": 0,
            "rotationLimitsDeg": [
              -50,
              50
            ]
          },
          {
            "id": "thigh_r",
            "parentId": "pelvis",
            "role": "thigh_right",
            "bindOffset": {
              "x": 17,
              "y": 8
            },
            "lengthPx": 49,
            "defaultRotationDeg": 0,
            "rotationLimitsDeg": [
              -80,
              80
            ]
          },
          {
            "id": "shin_r",
            "parentId": "thigh_r",
            "role": "shin_right",
            "bindOffset": {
              "x": 12,
              "y": 45
            },
            "lengthPx": 43,
            "defaultRotationDeg": 0,
            "rotationLimitsDeg": [
              -15,
              130
            ]
          },
          {
            "id": "foot_r",
            "parentId": "shin_r",
            "role": "foot_right",
            "bindOffset": {
              "x": 2,
              "y": 39
            },
            "lengthPx": 25,
            "defaultRotationDeg": 0,
            "rotationLimitsDeg": [
              -50,
              50
            ]
          },
          {
            "id": "tail_base",
            "parentId": "pelvis",
            "role": "tail_base",
            "bindOffset": {
              "x": -6,
              "y": 17
            },
            "lengthPx": 38,
            "defaultRotationDeg": 0,
            "rotationLimitsDeg": [
              -50,
              50
            ]
          },
          {
            "id": "tail_tip",
            "parentId": "tail_base",
            "role": "tail_tip",
            "bindOffset": {
              "x": -4,
              "y": 32
            },
            "lengthPx": 55,
            "defaultRotationDeg": 0,
            "rotationLimitsDeg": [
              -50,
              50
            ]
          }
        ]
      }
    },
    {
      "serverAsset": {
        "id": "serpentine_side",
        "version": "1.0.0",
        "state": "approved",
        "kind": "rig",
        "name": "通用蛇形 / 侧视"
      },
      "data": {
        "assetType": "rig_template",
        "id": "serpentine_side",
        "schemaVersion": "1.0.0",
        "version": "1.0.0",
        "name": "通用蛇形 / 侧视",
        "view": {
          "id": "side"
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
            "id": "body_mid",
            "parentId": "root",
            "role": "body_mid",
            "bindOffset": {
              "x": 0,
              "y": -66
            },
            "lengthPx": 58,
            "defaultRotationDeg": 0,
            "rotationLimitsDeg": [
              -45,
              45
            ]
          },
          {
            "id": "body_front_1",
            "parentId": "body_mid",
            "role": "body_front",
            "bindOffset": {
              "x": 55,
              "y": -12
            },
            "lengthPx": 58,
            "defaultRotationDeg": 0,
            "rotationLimitsDeg": [
              -45,
              45
            ]
          },
          {
            "id": "body_front_2",
            "parentId": "body_front_1",
            "role": "body_front",
            "bindOffset": {
              "x": 58,
              "y": -16
            },
            "lengthPx": 55,
            "defaultRotationDeg": 0,
            "rotationLimitsDeg": [
              -45,
              45
            ]
          },
          {
            "id": "neck",
            "parentId": "body_front_2",
            "role": "neck",
            "bindOffset": {
              "x": 46,
              "y": -25
            },
            "lengthPx": 42,
            "defaultRotationDeg": 0,
            "rotationLimitsDeg": [
              -60,
              60
            ]
          },
          {
            "id": "head",
            "parentId": "neck",
            "role": "head",
            "bindOffset": {
              "x": 30,
              "y": -29
            },
            "lengthPx": 34,
            "defaultRotationDeg": 0,
            "rotationLimitsDeg": [
              -55,
              55
            ]
          },
          {
            "id": "jaw",
            "parentId": "head",
            "role": "jaw",
            "bindOffset": {
              "x": 22,
              "y": 12
            },
            "lengthPx": 23,
            "defaultRotationDeg": 0,
            "rotationLimitsDeg": [
              -10,
              45
            ]
          },
          {
            "id": "tail_1",
            "parentId": "body_mid",
            "role": "tail",
            "bindOffset": {
              "x": -52,
              "y": 14
            },
            "lengthPx": 55,
            "defaultRotationDeg": 0,
            "rotationLimitsDeg": [
              -50,
              50
            ]
          },
          {
            "id": "tail_2",
            "parentId": "tail_1",
            "role": "tail",
            "bindOffset": {
              "x": -55,
              "y": 21
            },
            "lengthPx": 52,
            "defaultRotationDeg": 0,
            "rotationLimitsDeg": [
              -55,
              55
            ]
          },
          {
            "id": "tail_3",
            "parentId": "tail_2",
            "role": "tail",
            "bindOffset": {
              "x": -50,
              "y": 17
            },
            "lengthPx": 47,
            "defaultRotationDeg": 0,
            "rotationLimitsDeg": [
              -60,
              60
            ]
          },
          {
            "id": "tail_4",
            "parentId": "tail_3",
            "role": "tail",
            "bindOffset": {
              "x": -45,
              "y": 6
            },
            "lengthPx": 43,
            "defaultRotationDeg": 0,
            "rotationLimitsDeg": [
              -65,
              65
            ]
          },
          {
            "id": "tail_tip",
            "parentId": "tail_4",
            "role": "tail_tip",
            "bindOffset": {
              "x": -43,
              "y": -3
            },
            "lengthPx": 29,
            "defaultRotationDeg": 0,
            "rotationLimitsDeg": [
              -75,
              75
            ]
          }
        ]
      }
    }
  ],
  "motions": [
    {
      "serverAsset": {
        "id": "human_combat_idle_v1",
        "version": 2,
        "state": "approved",
        "kind": "motion",
        "name": "战斗待机",
        "rig_id": "humanoid_biped_3q_right",
        "rig_version": 2,
        "target_type": "rig",
        "target_id": "humanoid_biped_3q_right",
        "character_id": null
      },
      "data": {
        "assetType": "motion_clip",
        "schemaVersion": "1.0.0",
        "id": "human_combat_idle_v1",
        "name": "战斗待机",
        "target": {
          "type": "rig",
          "id": "humanoid_biped_3q_right"
        },
        "rig": {
          "id": "humanoid_biped_3q_right",
          "version": 2
        },
        "durationMs": 1600,
        "loop": true,
        "layer": "primary",
        "blendMode": "override",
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
                "timeMs": 400,
                "value": 0
              },
              {
                "timeMs": 800,
                "value": 0
              },
              {
                "timeMs": 1200,
                "value": 0
              },
              {
                "timeMs": 1600,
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
                "timeMs": 400,
                "value": 0.3
              },
              {
                "timeMs": 800,
                "value": 0.6
              },
              {
                "timeMs": 1200,
                "value": 0.2
              },
              {
                "timeMs": 1600,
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
                "timeMs": 400,
                "value": 1.6
              },
              {
                "timeMs": 800,
                "value": 1.9
              },
              {
                "timeMs": 1200,
                "value": 1.5
              },
              {
                "timeMs": 1600,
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
                "timeMs": 400,
                "value": -2.4
              },
              {
                "timeMs": 800,
                "value": -2.7
              },
              {
                "timeMs": 1200,
                "value": -2.3
              },
              {
                "timeMs": 1600,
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
                "timeMs": 400,
                "value": 26.8
              },
              {
                "timeMs": 800,
                "value": 24.7
              },
              {
                "timeMs": 1200,
                "value": 25.3
              },
              {
                "timeMs": 1600,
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
                "timeMs": 400,
                "value": -27.5
              },
              {
                "timeMs": 800,
                "value": -28
              },
              {
                "timeMs": 1200,
                "value": -27.4
              },
              {
                "timeMs": 1600,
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
                "timeMs": 400,
                "value": 6.4
              },
              {
                "timeMs": 800,
                "value": 6.8
              },
              {
                "timeMs": 1200,
                "value": 6.2
              },
              {
                "timeMs": 1600,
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
                "value": -16.74
              },
              {
                "timeMs": 400,
                "value": -18.1
              },
              {
                "timeMs": 800,
                "value": -17.5
              },
              {
                "timeMs": 1200,
                "value": -15.8
              },
              {
                "timeMs": 1600,
                "value": -16.74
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
                "value": -43
              },
              {
                "timeMs": 400,
                "value": -43.5
              },
              {
                "timeMs": 800,
                "value": -44
              },
              {
                "timeMs": 1200,
                "value": -43.4
              },
              {
                "timeMs": 1600,
                "value": -43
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
                "value": 4
              },
              {
                "timeMs": 400,
                "value": 4.4
              },
              {
                "timeMs": 800,
                "value": 4.8
              },
              {
                "timeMs": 1200,
                "value": 4.3
              },
              {
                "timeMs": 1600,
                "value": 4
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
                "timeMs": 400,
                "value": 8
              },
              {
                "timeMs": 800,
                "value": 8
              },
              {
                "timeMs": 1200,
                "value": 8
              },
              {
                "timeMs": 1600,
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
                "timeMs": 400,
                "value": -9
              },
              {
                "timeMs": 800,
                "value": -9
              },
              {
                "timeMs": 1200,
                "value": -9
              },
              {
                "timeMs": 1600,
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
                "timeMs": 400,
                "value": 34
              },
              {
                "timeMs": 800,
                "value": 35
              },
              {
                "timeMs": 1200,
                "value": 33.5
              },
              {
                "timeMs": 1600,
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
                "timeMs": 400,
                "value": -34
              },
              {
                "timeMs": 800,
                "value": -35
              },
              {
                "timeMs": 1200,
                "value": -33.5
              },
              {
                "timeMs": 1600,
                "value": -35
              }
            ]
          }
        ],
        "events": []
      }
    },
    {
      "serverAsset": {
        "id": "human_walk_cycle_v1",
        "version": 2,
        "state": "approved",
        "kind": "motion",
        "name": "步行",
        "rig_id": "humanoid_biped_3q_right",
        "rig_version": 2,
        "target_type": "rig",
        "target_id": "humanoid_biped_3q_right",
        "character_id": null
      },
      "data": {
        "assetType": "motion_clip",
        "schemaVersion": "1.0.0",
        "id": "human_walk_cycle_v1",
        "name": "步行",
        "target": {
          "type": "rig",
          "id": "humanoid_biped_3q_right"
        },
        "rig": {
          "id": "humanoid_biped_3q_right",
          "version": 2
        },
        "durationMs": 800,
        "loop": true,
        "layer": "primary",
        "blendMode": "override",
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
                "value": -20
              },
              {
                "timeMs": 200,
                "value": 0
              },
              {
                "timeMs": 400,
                "value": 18
              },
              {
                "timeMs": 600,
                "value": 0
              },
              {
                "timeMs": 800,
                "value": -20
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
                "value": -25
              },
              {
                "timeMs": 200,
                "value": -20
              },
              {
                "timeMs": 400,
                "value": -20
              },
              {
                "timeMs": 600,
                "value": -20
              },
              {
                "timeMs": 800,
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
                "value": 3
              },
              {
                "timeMs": 400,
                "value": 6
              },
              {
                "timeMs": 600,
                "value": 3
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
        "events": []
      }
    }
  ]
};
