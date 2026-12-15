// Exact canonical rig snapshot from the RPG asset server (humanoid_biped_3q_right v2.0.0).
window.EDITOR_RIG = {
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
};
