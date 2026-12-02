window.DEFAULT_BOQ_DATA = {
  "version": 4,
  "percentages": {
    "vat": 14,
    "insuranceTaxes": 6.6,
    "overheads": 3.4,
    "profit": 10,
    "roundingStep": 5
  },
  "departments": [
    "تكييف وتهوية (HVAC)",
    "مكافحة حريق (Firefighting)",
    "أعمال صحية وسباكة (Plumbing)",
    "غازات طبية وصناعية (Medical & Industrial Gases)",
    "محطات التبريد والمضخات (Chilled Water & Pump Rooms)",
    "أعمال عامة ومساعدة (General & Builder's Works)"
  ],
  "items": [
    {
      "id": "hvac_item_1",
      "department": "تكييف وتهوية (HVAC)",
      "code": "1",
      "description": "Supply and install thermal insulation for duct work according   Galvanized Duct Insulation",
      "unit": "م2",
      "quantity": 1260,
      "isManualRate": false,
      "manualRate": null,
      "materials": [
        {
          "id": "mat_1_1",
          "included": true,
          "name": "Glass wool 1\"",
          "unit": "M2",
          "consumptionRate": 1,
          "wastePct": 5,
          "unitPrice": 125
        },
        {
          "id": "mat_1_2",
          "included": true,
          "name": "Fooster",
          "unit": "LS",
          "consumptionRate": 0.01,
          "wastePct": 5,
          "unitPrice": 2500
        },
        {
          "id": "mat_1_3",
          "included": true,
          "name": "Tape",
          "unit": "LS",
          "consumptionRate": 0.1,
          "wastePct": 5,
          "unitPrice": 20
        },
        {
          "id": "mat_1_4",
          "included": true,
          "name": "alum Tape",
          "unit": "LS",
          "consumptionRate": 0.1,
          "wastePct": 5,
          "unitPrice": 80
        },
        {
          "id": "mat_1_5",
          "included": true,
          "name": "Champer",
          "unit": "LS",
          "consumptionRate": 0.1,
          "wastePct": 5,
          "unitPrice": 50
        },
        {
          "id": "mat_1_6",
          "included": true,
          "name": "Clips",
          "unit": "LS",
          "consumptionRate": 0.1,
          "wastePct": 5,
          "unitPrice": 30
        },
        {
          "id": "mat_1_7",
          "included": true,
          "name": "internal lining",
          "unit": "M2",
          "consumptionRate": 0.3,
          "wastePct": 5,
          "unitPrice": 400
        },
        {
          "id": "mat_1_8",
          "included": true,
          "name": "cladding",
          "unit": "M2",
          "consumptionRate": 0.1,
          "wastePct": 5,
          "unitPrice": 796
        }
      ],
      "laborStages": [
        {
          "id": "lab_1_1",
          "included": true,
          "name": "Installation",
          "unit": "M2",
          "ratePerMainUnit": 1,
          "unitPrice": 125
        }
      ]
    },
    {
      "id": "hvac_item_2",
      "department": "تكييف وتهوية (HVAC)",
      "code": "7.1",
      "description": "Supply, installation connecting, testing and commissioning of galvanized or black steel or stainless steel materials fabricated  Galvanized Duct Work",
      "unit": "كجم",
      "quantity": 8755,
      "isManualRate": false,
      "manualRate": null,
      "materials": [
        {
          "id": "mat_2_1",
          "included": true,
          "name": "GLV Duct",
          "unit": "KG",
          "consumptionRate": 1,
          "wastePct": 10,
          "unitPrice": 75
        },
        {
          "id": "mat_2_2",
          "included": true,
          "name": "threaded rod",
          "unit": "LS",
          "consumptionRate": 1,
          "wastePct": 5,
          "unitPrice": 4
        },
        {
          "id": "mat_2_3",
          "included": true,
          "name": "steel angles",
          "unit": "LS",
          "consumptionRate": 1,
          "wastePct": 5,
          "unitPrice": 4
        },
        {
          "id": "mat_2_4",
          "included": true,
          "name": "cadre",
          "unit": "LS",
          "consumptionRate": 1,
          "wastePct": 5,
          "unitPrice": 4
        },
        {
          "id": "mat_2_5",
          "included": false,
          "name": "accessories",
          "unit": "LS",
          "consumptionRate": 0,
          "wastePct": 0,
          "unitPrice": 4
        },
        {
          "id": "mat_2_6",
          "included": false,
          "name": "Gasket",
          "unit": "LS",
          "consumptionRate": 0,
          "wastePct": 0,
          "unitPrice": 0
        },
        {
          "id": "mat_2_7",
          "included": false,
          "name": "washers and nuts",
          "unit": "LS",
          "consumptionRate": 0,
          "wastePct": 0,
          "unitPrice": 0
        },
        {
          "id": "mat_2_8",
          "included": false,
          "name": "corners",
          "unit": "NO",
          "consumptionRate": 0,
          "wastePct": 0,
          "unitPrice": 0
        },
        {
          "id": "mat_2_9",
          "included": true,
          "name": "Dampers",
          "unit": "LS",
          "consumptionRate": 1,
          "wastePct": 5,
          "unitPrice": 30
        }
      ],
      "laborStages": [
        {
          "id": "lab_2_1",
          "included": true,
          "name": "Installing",
          "unit": "KG",
          "ratePerMainUnit": 1,
          "unitPrice": 30
        }
      ]
    },
    {
      "id": "hvac_item_3",
      "department": "تكييف وتهوية (HVAC)",
      "code": "2.1",
      "description": "CHILLED WATER PIPES INSULATION  Supply, installation  Piping work of 25 mm",
      "unit": "م/ط",
      "quantity": 126,
      "isManualRate": false,
      "manualRate": null,
      "materials": [
        {
          "id": "mat_3_1",
          "included": true,
          "name": "insulation pipe 25mm",
          "unit": "M",
          "consumptionRate": 1,
          "wastePct": 5,
          "unitPrice": 350
        },
        {
          "id": "mat_3_2",
          "included": true,
          "name": "Tape",
          "unit": "LS",
          "consumptionRate": 1,
          "wastePct": 5,
          "unitPrice": 10
        },
        {
          "id": "mat_3_3",
          "included": true,
          "name": "alum Tape",
          "unit": "LS",
          "consumptionRate": 1,
          "wastePct": 5,
          "unitPrice": 20
        },
        {
          "id": "mat_3_4",
          "included": true,
          "name": "cladding",
          "unit": "LS",
          "consumptionRate": 1,
          "wastePct": 5,
          "unitPrice": 10
        }
      ],
      "laborStages": [
        {
          "id": "lab_3_1",
          "included": true,
          "name": "Installation",
          "unit": "M2",
          "ratePerMainUnit": 1,
          "unitPrice": 90
        }
      ]
    },
    {
      "id": "hvac_item_4",
      "department": "تكييف وتهوية (HVAC)",
      "code": "2.2",
      "description": "Piping work of 32 mm",
      "unit": "م/ط",
      "quantity": 218,
      "isManualRate": false,
      "manualRate": null,
      "materials": [
        {
          "id": "mat_4_1",
          "included": true,
          "name": "insulation pipe 32mm",
          "unit": "M",
          "consumptionRate": 1,
          "wastePct": 5,
          "unitPrice": 381
        },
        {
          "id": "mat_4_2",
          "included": true,
          "name": "Tape",
          "unit": "LS",
          "consumptionRate": 1,
          "wastePct": 5,
          "unitPrice": 10
        },
        {
          "id": "mat_4_3",
          "included": true,
          "name": "alum Tape",
          "unit": "LS",
          "consumptionRate": 1,
          "wastePct": 5,
          "unitPrice": 20
        },
        {
          "id": "mat_4_4",
          "included": true,
          "name": "cladding",
          "unit": "LS",
          "consumptionRate": 1,
          "wastePct": 5,
          "unitPrice": 10
        }
      ],
      "laborStages": [
        {
          "id": "lab_4_1",
          "included": true,
          "name": "Installation",
          "unit": "M2",
          "ratePerMainUnit": 1,
          "unitPrice": 90
        }
      ]
    },
    {
      "id": "hvac_item_5",
      "department": "تكييف وتهوية (HVAC)",
      "code": "2.3",
      "description": "Piping work of 40 mm",
      "unit": "م/ط",
      "quantity": 172,
      "isManualRate": false,
      "manualRate": null,
      "materials": [
        {
          "id": "mat_5_1",
          "included": true,
          "name": "insulation pipe 40mm",
          "unit": "M",
          "consumptionRate": 1,
          "wastePct": 5,
          "unitPrice": 408
        },
        {
          "id": "mat_5_2",
          "included": true,
          "name": "Tape",
          "unit": "LS",
          "consumptionRate": 1,
          "wastePct": 5,
          "unitPrice": 10
        },
        {
          "id": "mat_5_3",
          "included": true,
          "name": "alum Tape",
          "unit": "LS",
          "consumptionRate": 1,
          "wastePct": 5,
          "unitPrice": 20
        },
        {
          "id": "mat_5_4",
          "included": true,
          "name": "cladding",
          "unit": "LS",
          "consumptionRate": 1,
          "wastePct": 5,
          "unitPrice": 10
        }
      ],
      "laborStages": [
        {
          "id": "lab_5_1",
          "included": true,
          "name": "Installation",
          "unit": "M2",
          "ratePerMainUnit": 1,
          "unitPrice": 100
        }
      ]
    },
    {
      "id": "hvac_item_6",
      "department": "تكييف وتهوية (HVAC)",
      "code": "2.4",
      "description": "Piping work of 50 mm",
      "unit": "م/ط",
      "quantity": 106,
      "isManualRate": false,
      "manualRate": null,
      "materials": [
        {
          "id": "mat_6_1",
          "included": true,
          "name": "insulation pipe 50mm",
          "unit": "M",
          "consumptionRate": 1,
          "wastePct": 5,
          "unitPrice": 458
        },
        {
          "id": "mat_6_2",
          "included": true,
          "name": "Tape",
          "unit": "LS",
          "consumptionRate": 1,
          "wastePct": 5,
          "unitPrice": 10
        },
        {
          "id": "mat_6_3",
          "included": true,
          "name": "alum Tape",
          "unit": "LS",
          "consumptionRate": 1,
          "wastePct": 5,
          "unitPrice": 20
        },
        {
          "id": "mat_6_4",
          "included": true,
          "name": "cladding",
          "unit": "LS",
          "consumptionRate": 1,
          "wastePct": 5,
          "unitPrice": 10
        }
      ],
      "laborStages": [
        {
          "id": "lab_6_1",
          "included": true,
          "name": "Installation",
          "unit": "M2",
          "ratePerMainUnit": 1,
          "unitPrice": 100
        }
      ]
    },
    {
      "id": "hvac_item_7",
      "department": "تكييف وتهوية (HVAC)",
      "code": "2.5",
      "description": "Piping work of 65 mm",
      "unit": "م/ط",
      "quantity": 178,
      "isManualRate": false,
      "manualRate": null,
      "materials": [
        {
          "id": "mat_7_1",
          "included": true,
          "name": "insulation pipe 65mm",
          "unit": "M",
          "consumptionRate": 1,
          "wastePct": 5,
          "unitPrice": 512
        },
        {
          "id": "mat_7_2",
          "included": true,
          "name": "Tape",
          "unit": "LS",
          "consumptionRate": 1,
          "wastePct": 5,
          "unitPrice": 10
        },
        {
          "id": "mat_7_3",
          "included": true,
          "name": "alum Tape",
          "unit": "LS",
          "consumptionRate": 1,
          "wastePct": 5,
          "unitPrice": 20
        },
        {
          "id": "mat_7_4",
          "included": true,
          "name": "cladding",
          "unit": "LS",
          "consumptionRate": 1,
          "wastePct": 5,
          "unitPrice": 15
        }
      ],
      "laborStages": [
        {
          "id": "lab_7_1",
          "included": true,
          "name": "Installation",
          "unit": "M2",
          "ratePerMainUnit": 1,
          "unitPrice": 110
        }
      ]
    },
    {
      "id": "hvac_item_8",
      "department": "تكييف وتهوية (HVAC)",
      "code": "2.6",
      "description": "Piping work of 75 mm",
      "unit": "م/ط",
      "quantity": 90,
      "isManualRate": false,
      "manualRate": null,
      "materials": [
        {
          "id": "mat_8_1",
          "included": true,
          "name": "insulation pipe75mm",
          "unit": "M",
          "consumptionRate": 1,
          "wastePct": 5,
          "unitPrice": 576
        },
        {
          "id": "mat_8_2",
          "included": true,
          "name": "Tape",
          "unit": "LS",
          "consumptionRate": 1,
          "wastePct": 5,
          "unitPrice": 10
        },
        {
          "id": "mat_8_3",
          "included": true,
          "name": "alum Tape",
          "unit": "LS",
          "consumptionRate": 1,
          "wastePct": 5,
          "unitPrice": 20
        },
        {
          "id": "mat_8_4",
          "included": true,
          "name": "cladding",
          "unit": "LS",
          "consumptionRate": 1,
          "wastePct": 5,
          "unitPrice": 15
        }
      ],
      "laborStages": [
        {
          "id": "lab_8_1",
          "included": true,
          "name": "Installation",
          "unit": "M2",
          "ratePerMainUnit": 1,
          "unitPrice": 110
        }
      ]
    },
    {
      "id": "hvac_item_9",
      "department": "تكييف وتهوية (HVAC)",
      "code": "2.7",
      "description": "Piping work of 100 mm",
      "unit": "م/ط",
      "quantity": 117,
      "isManualRate": false,
      "manualRate": null,
      "materials": [
        {
          "id": "mat_9_1",
          "included": true,
          "name": "insulation pipe 100mm",
          "unit": "M",
          "consumptionRate": 1,
          "wastePct": 5,
          "unitPrice": 683
        },
        {
          "id": "mat_9_2",
          "included": true,
          "name": "Tape",
          "unit": "LS",
          "consumptionRate": 1,
          "wastePct": 5,
          "unitPrice": 10
        },
        {
          "id": "mat_9_3",
          "included": true,
          "name": "alum Tape",
          "unit": "LS",
          "consumptionRate": 1,
          "wastePct": 5,
          "unitPrice": 20
        },
        {
          "id": "mat_9_4",
          "included": true,
          "name": "cladding",
          "unit": "LS",
          "consumptionRate": 1,
          "wastePct": 5,
          "unitPrice": 20
        }
      ],
      "laborStages": [
        {
          "id": "lab_9_1",
          "included": true,
          "name": "Installation",
          "unit": "M2",
          "ratePerMainUnit": 1,
          "unitPrice": 120
        }
      ]
    },
    {
      "id": "hvac_item_10",
      "department": "تكييف وتهوية (HVAC)",
      "code": "3.1",
      "description": "15100: HVAC PIPING  Supply and install Piping work of 25 mm",
      "unit": "م/ط",
      "quantity": 165,
      "isManualRate": false,
      "manualRate": null,
      "materials": [
        {
          "id": "mat_10_1",
          "included": true,
          "name": "Pipe 25MM",
          "unit": "MT",
          "consumptionRate": 1,
          "wastePct": 5,
          "unitPrice": 256
        },
        {
          "id": "mat_10_2",
          "included": true,
          "name": "Accessories",
          "unit": "LS",
          "consumptionRate": 1,
          "wastePct": 5,
          "unitPrice": 64
        },
        {
          "id": "mat_10_3",
          "included": true,
          "name": "Hanger",
          "unit": "NO",
          "consumptionRate": 0.3,
          "wastePct": 5,
          "unitPrice": 20
        },
        {
          "id": "mat_10_4",
          "included": true,
          "name": "threaded rod",
          "unit": "NO",
          "consumptionRate": 0.3,
          "wastePct": 5,
          "unitPrice": 80
        },
        {
          "id": "mat_10_5",
          "included": true,
          "name": "primer",
          "unit": "LS",
          "consumptionRate": 1,
          "wastePct": 5,
          "unitPrice": 10
        },
        {
          "id": "mat_10_6",
          "included": true,
          "name": "wooden bracket",
          "unit": "NO",
          "consumptionRate": 0.3,
          "wastePct": 5,
          "unitPrice": 45
        },
        {
          "id": "mat_10_7",
          "included": true,
          "name": "anchors",
          "unit": "NO",
          "consumptionRate": 0.3,
          "wastePct": 5,
          "unitPrice": 6
        }
      ],
      "laborStages": [
        {
          "id": "lab_10_1",
          "included": true,
          "name": "Installing",
          "unit": "MT",
          "ratePerMainUnit": 1,
          "unitPrice": 160
        }
      ]
    },
    {
      "id": "hvac_item_11",
      "department": "تكييف وتهوية (HVAC)",
      "code": "3.2",
      "description": "Piping work of 32 mm",
      "unit": "م/ط",
      "quantity": 66,
      "isManualRate": false,
      "manualRate": null,
      "materials": [
        {
          "id": "mat_11_1",
          "included": true,
          "name": "Pipe  32MM",
          "unit": "MT",
          "consumptionRate": 1,
          "wastePct": 5,
          "unitPrice": 343.2
        },
        {
          "id": "mat_11_2",
          "included": true,
          "name": "Accessories",
          "unit": "LS",
          "consumptionRate": 1,
          "wastePct": 5,
          "unitPrice": 85.8
        },
        {
          "id": "mat_11_3",
          "included": true,
          "name": "Hanger",
          "unit": "NO",
          "consumptionRate": 0.3,
          "wastePct": 5,
          "unitPrice": 20
        },
        {
          "id": "mat_11_4",
          "included": true,
          "name": "threaded rod",
          "unit": "NO",
          "consumptionRate": 0.3,
          "wastePct": 5,
          "unitPrice": 80
        },
        {
          "id": "mat_11_5",
          "included": true,
          "name": "primer",
          "unit": "LS",
          "consumptionRate": 1,
          "wastePct": 5,
          "unitPrice": 10
        },
        {
          "id": "mat_11_6",
          "included": true,
          "name": "wooden bracket",
          "unit": "NO",
          "consumptionRate": 0.3,
          "wastePct": 5,
          "unitPrice": 50
        },
        {
          "id": "mat_11_7",
          "included": true,
          "name": "anchors",
          "unit": "NO",
          "consumptionRate": 0.3,
          "wastePct": 5,
          "unitPrice": 6
        }
      ],
      "laborStages": [
        {
          "id": "lab_11_1",
          "included": true,
          "name": "Installing",
          "unit": "MT",
          "ratePerMainUnit": 1,
          "unitPrice": 200
        }
      ]
    },
    {
      "id": "hvac_item_12",
      "department": "تكييف وتهوية (HVAC)",
      "code": "3.3",
      "description": "Piping work of 40 mm",
      "unit": "م/ط",
      "quantity": 93,
      "isManualRate": false,
      "manualRate": null,
      "materials": [
        {
          "id": "mat_12_1",
          "included": true,
          "name": "Pipe  40MM",
          "unit": "MT",
          "consumptionRate": 1,
          "wastePct": 5,
          "unitPrice": 411.2
        },
        {
          "id": "mat_12_2",
          "included": true,
          "name": "Accessories",
          "unit": "LS",
          "consumptionRate": 1,
          "wastePct": 5,
          "unitPrice": 102.8
        },
        {
          "id": "mat_12_3",
          "included": true,
          "name": "Hanger",
          "unit": "NO",
          "consumptionRate": 0.3,
          "wastePct": 5,
          "unitPrice": 25
        },
        {
          "id": "mat_12_4",
          "included": true,
          "name": "threaded rod",
          "unit": "NO",
          "consumptionRate": 0.3,
          "wastePct": 5,
          "unitPrice": 80
        },
        {
          "id": "mat_12_5",
          "included": true,
          "name": "primer",
          "unit": "LS",
          "consumptionRate": 1,
          "wastePct": 5,
          "unitPrice": 10
        },
        {
          "id": "mat_12_6",
          "included": true,
          "name": "wooden bracket",
          "unit": "NO",
          "consumptionRate": 0.3,
          "wastePct": 5,
          "unitPrice": 55
        },
        {
          "id": "mat_12_7",
          "included": true,
          "name": "anchors",
          "unit": "NO",
          "consumptionRate": 0.3,
          "wastePct": 5,
          "unitPrice": 6
        }
      ],
      "laborStages": [
        {
          "id": "lab_12_1",
          "included": true,
          "name": "Installing",
          "unit": "MT",
          "ratePerMainUnit": 1,
          "unitPrice": 240
        }
      ]
    },
    {
      "id": "hvac_item_13",
      "department": "تكييف وتهوية (HVAC)",
      "code": "3.4",
      "description": "Piping work of 50 mm",
      "unit": "م/ط",
      "quantity": 60,
      "isManualRate": false,
      "manualRate": null,
      "materials": [
        {
          "id": "mat_13_1",
          "included": true,
          "name": "Pipe  50MM",
          "unit": "MT",
          "consumptionRate": 1,
          "wastePct": 5,
          "unitPrice": 524
        },
        {
          "id": "mat_13_2",
          "included": true,
          "name": "Accessories",
          "unit": "LS",
          "consumptionRate": 1,
          "wastePct": 5,
          "unitPrice": 157.2
        },
        {
          "id": "mat_13_3",
          "included": true,
          "name": "Hanger",
          "unit": "NO",
          "consumptionRate": 0.3,
          "wastePct": 5,
          "unitPrice": 30
        },
        {
          "id": "mat_13_4",
          "included": true,
          "name": "threaded rod",
          "unit": "NO",
          "consumptionRate": 0.3,
          "wastePct": 5,
          "unitPrice": 80
        },
        {
          "id": "mat_13_5",
          "included": true,
          "name": "primer",
          "unit": "LS",
          "consumptionRate": 1,
          "wastePct": 5,
          "unitPrice": 10
        },
        {
          "id": "mat_13_6",
          "included": true,
          "name": "wooden bracket",
          "unit": "NO",
          "consumptionRate": 0.3,
          "wastePct": 5,
          "unitPrice": 65
        },
        {
          "id": "mat_13_7",
          "included": true,
          "name": "anchors",
          "unit": "NO",
          "consumptionRate": 0.3,
          "wastePct": 5,
          "unitPrice": 6
        }
      ],
      "laborStages": [
        {
          "id": "lab_13_1",
          "included": true,
          "name": "Installing",
          "unit": "MT",
          "ratePerMainUnit": 1,
          "unitPrice": 340
        }
      ]
    },
    {
      "id": "hvac_item_14",
      "department": "تكييف وتهوية (HVAC)",
      "code": "3.5",
      "description": "Piping work of 65 mm",
      "unit": "م/ط",
      "quantity": 700,
      "isManualRate": false,
      "manualRate": null,
      "materials": [
        {
          "id": "mat_14_1",
          "included": true,
          "name": "Pipe  65MM",
          "unit": "MT",
          "consumptionRate": 1,
          "wastePct": 5,
          "unitPrice": 840
        },
        {
          "id": "mat_14_2",
          "included": true,
          "name": "Accessories",
          "unit": "LS",
          "consumptionRate": 1,
          "wastePct": 5,
          "unitPrice": 252
        },
        {
          "id": "mat_14_3",
          "included": true,
          "name": "Hanger",
          "unit": "NO",
          "consumptionRate": 0.3,
          "wastePct": 5,
          "unitPrice": 40
        },
        {
          "id": "mat_14_4",
          "included": true,
          "name": "threaded rod",
          "unit": "NO",
          "consumptionRate": 0.3,
          "wastePct": 5,
          "unitPrice": 80
        },
        {
          "id": "mat_14_5",
          "included": true,
          "name": "primer",
          "unit": "LS",
          "consumptionRate": 1,
          "wastePct": 5,
          "unitPrice": 10
        },
        {
          "id": "mat_14_6",
          "included": true,
          "name": "wooden bracket",
          "unit": "NO",
          "consumptionRate": 0.3,
          "wastePct": 5,
          "unitPrice": 70
        },
        {
          "id": "mat_14_7",
          "included": true,
          "name": "anchors",
          "unit": "NO",
          "consumptionRate": 0.3,
          "wastePct": 5,
          "unitPrice": 6
        }
      ],
      "laborStages": [
        {
          "id": "lab_14_1",
          "included": true,
          "name": "Installing",
          "unit": "MT",
          "ratePerMainUnit": 1,
          "unitPrice": 425
        }
      ]
    },
    {
      "id": "hvac_item_15",
      "department": "تكييف وتهوية (HVAC)",
      "code": "3.5",
      "description": "Piping work of 75 mm",
      "unit": "م/ط",
      "quantity": 40,
      "isManualRate": false,
      "manualRate": null,
      "materials": [
        {
          "id": "mat_15_1",
          "included": true,
          "name": "Pipe  75MM",
          "unit": "MT",
          "consumptionRate": 1,
          "wastePct": 5,
          "unitPrice": 1080
        },
        {
          "id": "mat_15_2",
          "included": true,
          "name": "Accessories",
          "unit": "LS",
          "consumptionRate": 1,
          "wastePct": 5,
          "unitPrice": 270
        },
        {
          "id": "mat_15_3",
          "included": true,
          "name": "Hanger",
          "unit": "NO",
          "consumptionRate": 0.3,
          "wastePct": 5,
          "unitPrice": 50
        },
        {
          "id": "mat_15_4",
          "included": true,
          "name": "threaded rod",
          "unit": "NO",
          "consumptionRate": 0.3,
          "wastePct": 5,
          "unitPrice": 80
        },
        {
          "id": "mat_15_5",
          "included": true,
          "name": "primer",
          "unit": "LS",
          "consumptionRate": 1,
          "wastePct": 5,
          "unitPrice": 10
        },
        {
          "id": "mat_15_6",
          "included": true,
          "name": "wooden bracket",
          "unit": "NO",
          "consumptionRate": 0.3,
          "wastePct": 5,
          "unitPrice": 85
        },
        {
          "id": "mat_15_7",
          "included": true,
          "name": "anchors",
          "unit": "NO",
          "consumptionRate": 0.3,
          "wastePct": 5,
          "unitPrice": 6
        }
      ],
      "laborStages": [
        {
          "id": "lab_15_1",
          "included": true,
          "name": "Installing",
          "unit": "MT",
          "ratePerMainUnit": 1,
          "unitPrice": 510
        }
      ]
    },
    {
      "id": "hvac_item_16",
      "department": "تكييف وتهوية (HVAC)",
      "code": "3.6",
      "description": "Piping work of 100 mm",
      "unit": "م/ط",
      "quantity": 120,
      "isManualRate": false,
      "manualRate": null,
      "materials": [
        {
          "id": "mat_16_1",
          "included": true,
          "name": "Pipe  100MM",
          "unit": "MT",
          "consumptionRate": 1,
          "wastePct": 5,
          "unitPrice": 1744
        },
        {
          "id": "mat_16_2",
          "included": true,
          "name": "Accessories",
          "unit": "LS",
          "consumptionRate": 1,
          "wastePct": 5,
          "unitPrice": 523.2
        },
        {
          "id": "mat_16_3",
          "included": true,
          "name": "Hanger",
          "unit": "NO",
          "consumptionRate": 0.3,
          "wastePct": 5,
          "unitPrice": 80
        },
        {
          "id": "mat_16_4",
          "included": true,
          "name": "threaded rod",
          "unit": "NO",
          "consumptionRate": 0.3,
          "wastePct": 5,
          "unitPrice": 80
        },
        {
          "id": "mat_16_5",
          "included": true,
          "name": "primer",
          "unit": "LS",
          "consumptionRate": 1,
          "wastePct": 5,
          "unitPrice": 10
        },
        {
          "id": "mat_16_6",
          "included": true,
          "name": "wooden bracket",
          "unit": "NO",
          "consumptionRate": 0.3,
          "wastePct": 5,
          "unitPrice": 100
        },
        {
          "id": "mat_16_7",
          "included": true,
          "name": "anchors",
          "unit": "NO",
          "consumptionRate": 0.3,
          "wastePct": 5,
          "unitPrice": 6
        }
      ],
      "laborStages": [
        {
          "id": "lab_16_1",
          "included": true,
          "name": "Installing",
          "unit": "MT",
          "ratePerMainUnit": 1,
          "unitPrice": 680
        }
      ]
    },
    {
      "id": "hvac_item_17",
      "department": "تكييف وتهوية (HVAC)",
      "code": "4.1",
      "description": "FAN COIL UNITS  Supply and installation   FCU-03",
      "unit": "عدد",
      "quantity": 27,
      "isManualRate": false,
      "manualRate": null,
      "materials": [
        {
          "id": "mat_17_1",
          "included": true,
          "name": "FCU 800CFM",
          "unit": "NO",
          "consumptionRate": 1,
          "wastePct": 0,
          "unitPrice": 27900
        },
        {
          "id": "mat_17_2",
          "included": true,
          "name": "Gate Valve 1\"",
          "unit": "NO",
          "consumptionRate": 3,
          "wastePct": 0,
          "unitPrice": 1260
        },
        {
          "id": "mat_17_3",
          "included": true,
          "name": "Strainer 1\"",
          "unit": "NO",
          "consumptionRate": 1,
          "wastePct": 0,
          "unitPrice": 1150
        },
        {
          "id": "mat_17_4",
          "included": true,
          "name": "Flexible 1\"",
          "unit": "NO",
          "consumptionRate": 2,
          "wastePct": 0,
          "unitPrice": 1420
        },
        {
          "id": "mat_17_5",
          "included": true,
          "name": "Die electric 1\"",
          "unit": "NO",
          "consumptionRate": 2,
          "wastePct": 0,
          "unitPrice": 200
        },
        {
          "id": "mat_17_6",
          "included": true,
          "name": "Balance 1\"",
          "unit": "NO",
          "consumptionRate": 1,
          "wastePct": 0,
          "unitPrice": 3570
        },
        {
          "id": "mat_17_7",
          "included": true,
          "name": "2 Way 3/4\"",
          "unit": "NO",
          "consumptionRate": 1,
          "wastePct": 0,
          "unitPrice": 3000
        },
        {
          "id": "mat_17_8",
          "included": true,
          "name": "Accessories",
          "unit": "LS",
          "consumptionRate": 1,
          "wastePct": 0,
          "unitPrice": 200
        },
        {
          "id": "mat_17_9",
          "included": false,
          "name": "Arm Flex",
          "unit": "NO",
          "consumptionRate": 0,
          "wastePct": 0,
          "unitPrice": 500
        }
      ],
      "laborStages": [
        {
          "id": "lab_17_1",
          "included": true,
          "name": "installing FCU",
          "unit": "NO",
          "ratePerMainUnit": 1,
          "unitPrice": 1000
        },
        {
          "id": "lab_17_2",
          "included": true,
          "name": "Hook up insulation",
          "unit": "LS",
          "ratePerMainUnit": 1,
          "unitPrice": 1500
        },
        {
          "id": "lab_17_3",
          "included": true,
          "name": "Hook up installing",
          "unit": "NO",
          "ratePerMainUnit": 1,
          "unitPrice": 1500
        }
      ]
    },
    {
      "id": "hvac_item_18",
      "department": "تكييف وتهوية (HVAC)",
      "code": "5.1.1",
      "description": "SUPPLY LINEAR DIFFUSERS  1 Slots, 25mm Slot Width, 1.2m Length, NS ϕ150mm",
      "unit": "عدد",
      "quantity": 162,
      "isManualRate": false,
      "manualRate": null,
      "materials": [
        {
          "id": "mat_18_1",
          "included": true,
          "name": "supply slot 1.2M",
          "unit": "NO",
          "consumptionRate": 1,
          "wastePct": 0,
          "unitPrice": 1008
        }
      ],
      "laborStages": [
        {
          "id": "lab_18_1",
          "included": true,
          "name": "installing",
          "unit": "NO",
          "ratePerMainUnit": 1,
          "unitPrice": 1000
        },
        {
          "id": "lab_18_2",
          "included": true,
          "name": "Plenum 1.2",
          "unit": "LS",
          "ratePerMainUnit": 1,
          "unitPrice": 2300
        },
        {
          "id": "lab_18_3",
          "included": true,
          "name": "Flexible 8\"",
          "unit": "M",
          "ratePerMainUnit": 1.5,
          "unitPrice": 85
        }
      ]
    },
    {
      "id": "hvac_item_19",
      "department": "تكييف وتهوية (HVAC)",
      "code": "5.2.1",
      "description": "RETURN LINEAR DIFFUSERS  1 Slots, 25mm Slot Width, 1.2m Length, NS ϕ150mm",
      "unit": "عدد",
      "quantity": 162,
      "isManualRate": false,
      "manualRate": null,
      "materials": [
        {
          "id": "mat_19_1",
          "included": true,
          "name": "Return slot 1.2M",
          "unit": "NO",
          "consumptionRate": 1,
          "wastePct": 0,
          "unitPrice": 850
        }
      ],
      "laborStages": [
        {
          "id": "lab_19_1",
          "included": true,
          "name": "installing",
          "unit": "NO",
          "ratePerMainUnit": 1,
          "unitPrice": 400
        },
        {
          "id": "lab_19_2",
          "included": false,
          "name": "Plenum 1.2",
          "unit": "LS",
          "ratePerMainUnit": 0,
          "unitPrice": 2300
        },
        {
          "id": "lab_19_3",
          "included": false,
          "name": "Flexible 8\"",
          "unit": "M",
          "ratePerMainUnit": 0,
          "unitPrice": 85
        }
      ]
    },
    {
      "id": "hvac_item_20",
      "department": "تكييف وتهوية (HVAC)",
      "code": "5.3.1",
      "description": "DUMMY LINEAR DIFFUSERS  1 Slots, 25mm Slot Width, 1.2m Length",
      "unit": "عدد",
      "quantity": 99,
      "isManualRate": false,
      "manualRate": null,
      "materials": [
        {
          "id": "mat_20_1",
          "included": true,
          "name": "Dummy linear 1.2M",
          "unit": "NO",
          "consumptionRate": 1,
          "wastePct": 0,
          "unitPrice": 905
        }
      ],
      "laborStages": [
        {
          "id": "lab_20_1",
          "included": true,
          "name": "installing",
          "unit": "NO",
          "ratePerMainUnit": 1,
          "unitPrice": 400
        },
        {
          "id": "lab_20_2",
          "included": false,
          "name": "Plenum 1.2",
          "unit": "LS",
          "ratePerMainUnit": 0,
          "unitPrice": 2300
        },
        {
          "id": "lab_20_3",
          "included": false,
          "name": "Flexible 8\"",
          "unit": "M",
          "ratePerMainUnit": 0,
          "unitPrice": 85
        }
      ]
    },
    {
      "id": "hvac_item_21",
      "department": "تكييف وتهوية (HVAC)",
      "code": "5.4.1",
      "description": "EXHAUST GRILLES  EAG 150X150",
      "unit": "عدد",
      "quantity": 72,
      "isManualRate": false,
      "manualRate": null,
      "materials": [
        {
          "id": "mat_21_1",
          "included": true,
          "name": "EAG 150*150",
          "unit": "NO",
          "consumptionRate": 1,
          "wastePct": 5,
          "unitPrice": 690
        }
      ],
      "laborStages": [
        {
          "id": "lab_21_1",
          "included": true,
          "name": "installing",
          "unit": "NO",
          "ratePerMainUnit": 1,
          "unitPrice": 300
        }
      ]
    },
    {
      "id": "hvac_item_22",
      "department": "تكييف وتهوية (HVAC)",
      "code": "6",
      "description": "Provide all labor and materials required to conduct the testing and balancing required under the specification.  Include to hire separate, independent specialized sub contractor to do that work.",
      "unit": "1.s",
      "quantity": 1,
      "isManualRate": false,
      "manualRate": null,
      "materials": [
        {
          "id": "mat_22_1",
          "included": true,
          "name": "FCU CFM",
          "unit": "NO",
          "consumptionRate": 27,
          "wastePct": 5,
          "unitPrice": 500
        },
        {
          "id": "mat_22_2",
          "included": true,
          "name": "FCU Water",
          "unit": "NO",
          "consumptionRate": 27,
          "wastePct": 5,
          "unitPrice": 500
        }
      ],
      "laborStages": []
    },
    {
      "id": "hvac_item_23",
      "department": "تكييف وتهوية (HVAC)",
      "code": "7",
      "description": "The contractor will provide builder's work as required by the HVAC Systems including, but not limited to, the following: holes, mortices, chases and the like required in the structure",
      "unit": "l.s",
      "quantity": 1,
      "isManualRate": false,
      "manualRate": null,
      "materials": [
        {
          "id": "mat_23_1",
          "included": true,
          "name": "core 6\"",
          "unit": "NO",
          "consumptionRate": 20,
          "wastePct": 5,
          "unitPrice": 1000
        },
        {
          "id": "mat_23_2",
          "included": true,
          "name": "Core 4\"",
          "unit": "NO",
          "consumptionRate": 20,
          "wastePct": 5,
          "unitPrice": 800
        }
      ],
      "laborStages": []
    }
  ]
};
