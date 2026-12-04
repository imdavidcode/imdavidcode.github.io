import{c as e,l as t,n,s as r,t as i}from"./playerHealingOrb-Cd-u5Y_L.js";import{a,n as o,r as s}from"./rakionChargedMeleePrediction-y7DwYceR.js";import{c,d as l,h as u,l as d,m as f,o as p,s as m,t as h,u as g}from"./playerMovementBindings-Cwql1HtE.js";import{_,a as v,f as y,g as b,h as x,m as S,n as C,p as ee,s as w,v as T,y as te}from"./playerMovementCombatState-CE-MomoA.js";import{c as E,d as D,f as O,g as k,i as A,l as j,o as M,r as N,s as P,u as F,v as I,x as L}from"./playerSpecialCombatState-D3WImdRJ.js";import{a as ne,c as re,l as ie,n as R,o as ae,s as oe,t as se}from"./playerMissileCombatState-AYRCO5CL.js";import{r as z,t as ce}from"./playerCollisionPolicy-iDGh4UqM.js";import{a as le,c as ue,i as de,l as fe,n as pe,r as me,s as he,t as ge}from"./playerRangeCombatState-OEHeO80L.js";import{_ as _e,a as B,h as ve,i as ye,l as be,m as xe,n as Se,p as Ce,r as we,s as V,t as Te}from"./playerStepUp-C2FLMVjt.js";import{o as Ee}from"./playerEnvironmentGravity-DqAUJCXJ.js";var De=`{
  "schema": "rakion-player-movement-signals",
  "schemaVersion": 1,
  "policy": {
    "sourceBuild": 1026,
    "space": "node-local translation.y",
    "threshold": 0.0999999,
    "missingSignals": "explicit-null",
    "quantizedToFrames": false,
    "completeMovementAuthority": false
  },
  "generatorSha256": "421b486f64f093435c4cfc5416e75508cb39d792f109e05f4c2eb4a97f958a8a",
  "variants": [
    {
      "id": "sword.standard",
      "runtimeClass": "swordman",
      "form": "standard",
      "source": {
        "url": "/assets/models/swordman_current.glb",
        "sha256": "f79d77a95f8255c3520eb4a98c04141a98505f566ce1ae8112e0b4ac5303669a"
      },
      "clips": [
        {
          "name": "Swordman",
          "durationSeconds": 0.03333299979567528,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.03333299979567528
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.03333299979567528
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Choice_Idle00",
          "durationSeconds": 1.633316993713379,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.633316993713379
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.633316993713379
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Choice_Idle01",
          "durationSeconds": 1.13332200050354,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.13332200050354
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.13332200050354
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Choice_Idle02",
          "durationSeconds": 1.633316993713379,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.633316993713379
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.633316993713379
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Choice_Idle03",
          "durationSeconds": 1.13332200050354,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.13332200050354
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.13332200050354
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "idle__Sword_Stand",
          "durationSeconds": 0.9666569828987122,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Sword_Idle01",
          "durationSeconds": 1.9666470289230347,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.9666470289230347
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.9666470289230347
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Sword_Idle02",
          "durationSeconds": 1.5999839305877686,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.5999839305877686
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.5999839305877686
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "ChangeTo_Weapon01",
          "durationSeconds": 0.8333249688148499,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.8333249688148499
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.8333249688148499
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "ChangeTo_Weapon02",
          "durationSeconds": 0.8333249688148499,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.8333249688148499
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.8333249688148499
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Dagger_Stand",
          "durationSeconds": 0.9666569828987122,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Dagger_Idle01",
          "durationSeconds": 0.8333249688148499,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.8333249688148499
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.8333249688148499
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Dagger_Idle02",
          "durationSeconds": 0.9999899864196777,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9999899864196777
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9999899864196777
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "jump__Jump",
          "durationSeconds": 0.7999919652938843,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7999919652938843
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7999919652938843
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Landing",
          "durationSeconds": 0.7666590213775635,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "golpe1__Swing_1",
          "durationSeconds": 0.9666569828987122,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9333239793777466,
                0.9666569828987122
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.8333249688148499,
                0.8666579723358154,
                0.9666569828987122
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "golpe2__Swing_2",
          "durationSeconds": 1.0666559934616089,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.033323049545288,
                1.0666559934616089
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9333239793777466,
                0.9666569828987122,
                0.9999899864196777,
                1.0666559934616089
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "golpe3__Swing_3",
          "durationSeconds": 1.533318042755127,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4999849796295166,
                1.533318042755127
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3999860286712646,
                1.4333189725875854,
                1.4666520357131958,
                1.533318042755127
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "stab__Stab",
          "durationSeconds": 1.2999869585037231,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.2666540145874023,
                1.2999869585037231
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.1666549444198608,
                1.1999880075454712,
                1.2999869585037231
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "cargar__Swing_Draw",
          "durationSeconds": 0.4333289861679077,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.4333289861679077
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.4333289861679077
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "mantener__Swing_Standby",
          "durationSeconds": 0.9666569828987122,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "soltar__Swing_Shoot",
          "durationSeconds": 2.166645050048828,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.1333119869232178,
                2.166645050048828
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.033313035964966,
                2.066646099090576,
                2.166645050048828
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Swing_Invincible",
          "durationSeconds": 2.7999720573425293,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.766638994216919,
                2.7999720573425293
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.666640043258667,
                2.6999728679656982,
                2.7333059310913086,
                2.7999720573425293
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "golpeaire__Swing_Jumping",
          "durationSeconds": 1.1666549444198608,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.13332200050354,
                1.1666549444198608
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.033323049545288,
                1.0666559934616089,
                1.1666549444198608
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Swing_Rising",
          "durationSeconds": 0.6333270072937012,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.5999940037727356,
                0.6333270072937012
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887,
                0.5333279967308044,
                0.6333270072937012
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Range_Draw",
          "durationSeconds": 0.36666300892829895,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.36666300892829895
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.36666300892829895
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Range_Standby",
          "durationSeconds": 0.9666569828987122,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Range_Shoot",
          "durationSeconds": 0.9666569828987122,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "HoldFront",
          "durationSeconds": 2.6999728679656982,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.666640043258667,
                2.6999728679656982
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.566641092300415,
                2.5999739170074463,
                2.6999728679656982
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "HoldBack",
          "durationSeconds": 2.666640043258667,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.6333069801330566,
                2.666640043258667
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.5333080291748047,
                2.566641092300415,
                2.5999739170074463,
                2.666640043258667
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Struck_Left",
          "durationSeconds": 0.7666590213775635,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Struck_Right",
          "durationSeconds": 0.7666590213775635,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Struck_SpinLeft",
          "durationSeconds": 1.3999860286712646,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3999860286712646
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3999860286712646
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Struck_SpinLeftDown",
          "durationSeconds": 1.4999849796295166,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4999849796295166
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4999849796295166
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Struck_SpinRight",
          "durationSeconds": 1.3999860286712646,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3999860286712646
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3999860286712646
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Struck_SpinRightDown",
          "durationSeconds": 1.4999849796295166,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4999849796295166
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4999849796295166
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Struck_StabFront",
          "durationSeconds": 0.7666590213775635,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Struck_StabFrontDown",
          "durationSeconds": 1.633316993713379,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.633316993713379
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.633316993713379
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Struck_StabBack",
          "durationSeconds": 0.7666590213775635,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Struck_StabBackDown",
          "durationSeconds": 1.4666520357131958,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4666520357131958
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4666520357131958
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Struck_UpSlide",
          "durationSeconds": 0.7666590213775635,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Struck_DownSlide",
          "durationSeconds": 0.7666590213775635,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Struck_FrontDown",
          "durationSeconds": 1.233320951461792,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.233320951461792
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.233320951461792
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Struck_FrontDown_Wall",
          "durationSeconds": 1.233320951461792,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.233320951461792
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.233320951461792
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Struck_BackDown",
          "durationSeconds": 1.0666559934616089,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.0666559934616089
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.0666559934616089
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Struck_BackDown_Wall",
          "durationSeconds": 0.9666569828987122,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Struck_Raise",
          "durationSeconds": 1.5999839305877686,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.5999839305877686
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.5999839305877686
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Struck_HoldFront_Swordman",
          "durationSeconds": 3.3332998752593994,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                3.3332998752593994
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                3.3332998752593994
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Struck_HoldBack_Swordman",
          "durationSeconds": 3.0333030223846436,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                3.0333030223846436
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                3.0333030223846436
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Struck_HoldFront_Battlebow",
          "durationSeconds": 2.999969959259033,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.999969959259033
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.999969959259033
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Struck_HoldBack_Battlebow",
          "durationSeconds": 2.8333048820495605,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.8333048820495605
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.8333048820495605
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Struck_HoldFront_Blacksmith",
          "durationSeconds": 1.8999810218811035,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.8999810218811035
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.8999810218811035
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Struck_Fly_HoldFront_Blacksmith",
          "durationSeconds": 1.4333189725875854,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4333189725875854
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4333189725875854
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Struck_HoldBack_Blacksmith",
          "durationSeconds": 2.166645050048828,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.166645050048828
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.166645050048828
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Struck_HoldBack_Mage",
          "durationSeconds": 3.066636085510254,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                3.066636085510254
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                3.066636085510254
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Struck_HoldFront_Ninja",
          "durationSeconds": 3.9666268825531006,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                3.9666268825531006
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                3.9666268825531006
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Struck_HoldBack_Ninja",
          "durationSeconds": 4.999949932098389,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                4.999949932098389
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                4.999949932098389
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Struck_HoldFront_Golem",
          "durationSeconds": 2.999969959259033,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.999969959259033
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.999969959259033
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Struck_HoldFront_Dragon",
          "durationSeconds": 4.499955177307129,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                4.499955177307129
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                4.499955177307129
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Struck_HoldBack_Dragon",
          "durationSeconds": 4.2666239738464355,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                4.2666239738464355
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                4.2666239738464355
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "FallDown",
          "durationSeconds": 1.5999839305877686,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.5666509866714478,
                1.5999839305877686
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4666520357131958,
                1.4999849796295166,
                1.533318042755127,
                1.5999839305877686
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Rise",
          "durationSeconds": 0.3333300054073334,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.3333300054073334
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.3333300054073334
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "RollFront",
          "durationSeconds": 0.56666100025177,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.5333279967308044,
                0.56666100025177
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09997700154781342
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.4333289861679077,
                0.4666619896888733,
                0.56666100025177
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "RollBack",
          "durationSeconds": 0.56666100025177,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.5333279967308044,
                0.56666100025177
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.4333289861679077,
                0.4666619896888733,
                0.56666100025177
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "cubrir__Guard",
          "durationSeconds": 0.9666569828987122,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "cubrirmov__Guard",
          "durationSeconds": 0.9666569828987122,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Struck_Guard",
          "durationSeconds": 0.3333300054073334,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.3333300054073334
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.3333300054073334
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Die",
          "durationSeconds": 2.466641902923584,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.466641902923584
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.466641902923584
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Win",
          "durationSeconds": 1.3333200216293335,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3333200216293335
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3333200216293335
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Win_Idle",
          "durationSeconds": 1.3333200216293335,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3333200216293335
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3333200216293335
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Lost",
          "durationSeconds": 1.4666520357131958,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4666520357131958
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4666520357131958
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Lost_Idle",
          "durationSeconds": 1.3333200216293335,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3333200216293335
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3333200216293335
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Swing_2_R",
          "durationSeconds": 1.1666549444198608,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.13332200050354,
                1.1666549444198608
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.033323049545288,
                1.0666559934616089,
                1.1666549444198608
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Swing_3_R",
          "durationSeconds": 2.3333098888397217,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.2999770641326904,
                2.3333098888397217
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.1999778747558594,
                2.2333109378814697,
                2.26664400100708,
                2.3333098888397217
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Stab_R",
          "durationSeconds": 1.533318042755127,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4999849796295166,
                1.533318042755127
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3999860286712646,
                1.4333189725875854,
                1.4666520357131958,
                1.533318042755127
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Holding",
          "durationSeconds": 0.6999930143356323,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.56666100025177,
                0.5999940037727356,
                0.6999930143356323
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6666600108146667,
                0.6999930143356323
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09997700154781342
              ]
            }
          }
        },
        {
          "name": "Struck_Range",
          "durationSeconds": 0.6333270072937012,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Struck_Stab_Ninja",
          "durationSeconds": 1.9666470289230347,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.9666470289230347
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.9666470289230347
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Sword_MoveBackward",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Sword_MoveBackwardLeft",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Sword_MoveBackwardRight",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "walk__Sword_MoveForward",
          "durationSeconds": 0.6333270072937012,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Sword_MoveForwardLeft",
          "durationSeconds": 0.6333270072937012,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Sword_MoveForwardRight",
          "durationSeconds": 0.6333270072937012,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Sword_MoveLeft",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Sword_MoveRight",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Sword_TurnLeft",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Sword_TurnRight",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Dagger_MoveBackward",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Dagger_MoveBackwardLeft",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Dagger_MoveBackwardRight",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Dagger_MoveForward",
          "durationSeconds": 0.6333270072937012,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Dagger_MoveForwardLeft",
          "durationSeconds": 0.6333270072937012,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Dagger_MoveForwardRight",
          "durationSeconds": 0.6333270072937012,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Dagger_MoveLeft",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Dagger_MoveRight",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Dagger_TurnLeft",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Dagger_TurnRight",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Helmet:Helmet",
          "durationSeconds": 0.03333299979567528,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            }
          }
        },
        {
          "name": "L_Shoulder:L_Shoulder",
          "durationSeconds": 0.03333299979567528,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            }
          }
        },
        {
          "name": "R_Shoulder:R_Shoulder",
          "durationSeconds": 0.03333299979567528,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            }
          }
        },
        {
          "name": "L_Forearm:L_Forearm",
          "durationSeconds": 0.03333299979567528,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            }
          }
        },
        {
          "name": "R_Forearm:R_Forearm",
          "durationSeconds": 0.03333299979567528,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            }
          }
        },
        {
          "name": "Dagger_Case:Dagger_Case",
          "durationSeconds": 0.03333299979567528,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            }
          }
        },
        {
          "name": "Sword:Sword",
          "durationSeconds": 0.03333299979567528,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            }
          }
        }
      ]
    },
    {
      "id": "battlebow.standard",
      "runtimeClass": "archer",
      "form": "standard",
      "source": {
        "url": "/assets/models/archer_current.glb",
        "sha256": "60822fae90317a0e46ac5271aef44eb85a27c58514fca51bc3a784afae5b46e6"
      },
      "clips": [
        {
          "name": "Battlebow",
          "durationSeconds": 0.03333299979567528,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.03333299979567528
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.03333299979567528
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Choice_Idle00",
          "durationSeconds": 1.633316993713379,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.633316993713379
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.633316993713379
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Choice_Idle01",
          "durationSeconds": 1.6666499376296997,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.6666499376296997
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.6666499376296997
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Choice_Idle02",
          "durationSeconds": 1.633316993713379,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.633316993713379
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.633316993713379
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Choice_Idle03",
          "durationSeconds": 1.6666499376296997,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.6666499376296997
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.6666499376296997
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "idle__Dirk_Stand",
          "durationSeconds": 0.9666569828987122,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Dirk_Idle01",
          "durationSeconds": 1.5999839305877686,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.5999839305877686
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.5999839305877686
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Dirk_Idle02",
          "durationSeconds": 1.8999810218811035,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.8999810218811035
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.8999810218811035
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "jump__Dirk_Jump",
          "durationSeconds": 0.7999919652938843,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7999919652938843
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7999919652938843
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Dirk_Landing",
          "durationSeconds": 0.6666600108146667,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6666600108146667
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6666600108146667
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "ChangeTo_Weapon01",
          "durationSeconds": 0.6666600108146667,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6666600108146667
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6666600108146667
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "ChangeTo_Weapon02",
          "durationSeconds": 0.6666600108146667,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6666600108146667
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6666600108146667
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Bow_Stand",
          "durationSeconds": 0.9666569828987122,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Bow_Idle01",
          "durationSeconds": 1.8999810218811035,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.8999810218811035
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.8999810218811035
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Bow_Idle02",
          "durationSeconds": 1.1666549444198608,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.1666549444198608
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.1666549444198608
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Bow_Jump",
          "durationSeconds": 0.7999919652938843,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7999919652938843
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7999919652938843
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Bow_Landing",
          "durationSeconds": 0.6666600108146667,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6666600108146667
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6666600108146667
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "golpe1__Swing_1",
          "durationSeconds": 1.033323049545288,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.03333299979567528,
                0.06666599959135056,
                1.033323049545288
              ],
              "values": [
                -0.09875000268220901,
                0.10000000149011612,
                0.10000000149011612,
                0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.03333299979567528,
                0.06666599959135056,
                0.9333239793777466,
                0.9666569828987122,
                0.9999899864196777,
                1.033323049545288
              ],
              "values": [
                -0.10000000149011612,
                0.10000000149011612,
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "golpe2__Swing_2",
          "durationSeconds": 0.899990975856781,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.8666579723358154,
                0.899990975856781
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635,
                0.7999919652938843,
                0.899990975856781
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "stab__Stab",
          "durationSeconds": 1.3333200216293335,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.2999869585037231,
                1.3333200216293335
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.1999880075454712,
                1.233320951461792,
                1.2666540145874023,
                1.3333200216293335
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Swing_Draw",
          "durationSeconds": 0.5333279967308044,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.5333279967308044
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.5333279967308044
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Swing_Standby",
          "durationSeconds": 0.9666569828987122,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Swing_Shoot",
          "durationSeconds": 1.7666490077972412,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.7333159446716309,
                1.7666490077972412
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.633316993713379,
                1.6666499376296997,
                1.7666490077972412
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Swing_Invincible",
          "durationSeconds": 2.999969959259033,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.966636896133423,
                2.999969959259033
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.866637945175171,
                2.8999710083007812,
                2.9333040714263916,
                2.999969959259033
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "golpeaire__Swing_Jumping",
          "durationSeconds": 1.1666549444198608,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.13332200050354,
                1.1666549444198608
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.033323049545288,
                1.0666559934616089,
                1.1666549444198608
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Swing_Rising",
          "durationSeconds": 0.6333270072937012,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.5999940037727356,
                0.6333270072937012
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887,
                0.5333279967308044,
                0.6333270072937012
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "cargar__Range_Draw",
          "durationSeconds": 0.2999970018863678,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.2999970018863678
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.2999970018863678
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "mantener__Range_Standby",
          "durationSeconds": 0.9666569828987122,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "soltar__Range_Shoot",
          "durationSeconds": 0.6333270072937012,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Range_Draw_R",
          "durationSeconds": 0.2999970018863678,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.2999970018863678
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.2999970018863678
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Range_Standby_R",
          "durationSeconds": 0.9666569828987122,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Range_Shoot_R",
          "durationSeconds": 0.5999940037727356,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.5999940037727356
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.5999940037727356
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Dirk_Struck_Left",
          "durationSeconds": 0.7666590213775635,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Dirk_Struck_Right",
          "durationSeconds": 0.7666590213775635,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Dirk_Struck_SpinLeft",
          "durationSeconds": 1.3999860286712646,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3999860286712646
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3999860286712646
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Dirk_Struck_SpinLeftDown",
          "durationSeconds": 1.4999849796295166,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4999849796295166
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4999849796295166
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Dirk_Struck_SpinRight",
          "durationSeconds": 1.3999860286712646,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3999860286712646
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3999860286712646
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Dirk_Struck_SpinRightDown",
          "durationSeconds": 1.4999849796295166,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4999849796295166
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4999849796295166
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Dirk_Struck_StabFront",
          "durationSeconds": 0.7666590213775635,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Dirk_Struck_StabFrontDown",
          "durationSeconds": 1.633316993713379,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.633316993713379
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.633316993713379
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Dirk_Struck_StabBack",
          "durationSeconds": 0.7666590213775635,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Dirk_Struck_StabBackDown",
          "durationSeconds": 1.4666520357131958,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4666520357131958
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4666520357131958
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Dirk_Struck_UpSlide",
          "durationSeconds": 0.7666590213775635,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Dirk_Struck_DownSlide",
          "durationSeconds": 0.7666590213775635,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Dirk_Struck_FrontDown",
          "durationSeconds": 1.233320951461792,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.233320951461792
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.233320951461792
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Dirk_Struck_FrontDown_Wall",
          "durationSeconds": 1.233320951461792,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.233320951461792
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.233320951461792
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Dirk_Struck_BackDown",
          "durationSeconds": 1.0666559934616089,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.0666559934616089
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.0666559934616089
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Dirk_Struck_BackDown_Wall",
          "durationSeconds": 0.9666569828987122,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Dirk_Struck_Raise",
          "durationSeconds": 1.5999839305877686,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.5999839305877686
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.5999839305877686
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Dirk_Struck_HoldFront_Swordman",
          "durationSeconds": 3.3332998752593994,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                3.3332998752593994
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                3.3332998752593994
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Dirk_Struck_HoldBack_Swordman",
          "durationSeconds": 3.0333030223846436,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                3.0333030223846436
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                3.0333030223846436
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Dirk_Struck_HoldFront_Battlebow",
          "durationSeconds": 2.999969959259033,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.999969959259033
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.999969959259033
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Dirk_Struck_HoldBack_Battlebow",
          "durationSeconds": 2.8333048820495605,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.8333048820495605
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.8333048820495605
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Dirk_Struck_HoldFront_Blacksmith",
          "durationSeconds": 1.8999810218811035,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.8999810218811035
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.8999810218811035
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Dirk_Struck_Fly_HoldFront_Blacksmith",
          "durationSeconds": 1.4999849796295166,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4999849796295166
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4999849796295166
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Dirk_Struck_HoldBack_Blacksmith",
          "durationSeconds": 2.166645050048828,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.166645050048828
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.166645050048828
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Dirk_Struck_HoldBack_Mage",
          "durationSeconds": 3.066636085510254,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                3.066636085510254
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                3.066636085510254
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Dirk_Struck_HoldFront_Ninja",
          "durationSeconds": 3.9666268825531006,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                3.9666268825531006
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                3.9666268825531006
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Dirk_Struck_HoldBack_Ninja",
          "durationSeconds": 4.999949932098389,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                4.999949932098389
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                4.999949932098389
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Dirk_Struck_HoldFront_Golem",
          "durationSeconds": 2.999969959259033,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.999969959259033
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.999969959259033
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Dirk_Struck_HoldFront_Dragon",
          "durationSeconds": 4.499955177307129,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                4.499955177307129
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                4.499955177307129
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Dirk_Struck_HoldBack_Dragon",
          "durationSeconds": 4.2666239738464355,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                4.2666239738464355
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                4.2666239738464355
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Dirk_FallDown",
          "durationSeconds": 1.5999839305877686,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.5666509866714478,
                1.5999839305877686
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4666520357131958,
                1.4999849796295166,
                1.533318042755127,
                1.5999839305877686
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Dirk_Rise",
          "durationSeconds": 0.3333300054073334,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.3333300054073334
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.19999799132347107,
                0.23333099484443665,
                0.2666639983654022,
                0.3333300054073334
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Dirk_RollFront",
          "durationSeconds": 0.56666100025177,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.5333279967308044,
                0.56666100025177
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09997700154781342
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.4333289861679077,
                0.4666619896888733,
                0.56666100025177
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Dirk_RollBack",
          "durationSeconds": 0.56666100025177,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.5333279967308044,
                0.56666100025177
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.4333289861679077,
                0.4666619896888733,
                0.56666100025177
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Dirk_Die",
          "durationSeconds": 2.5999739170074463,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.5999739170074463
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.5999739170074463
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Bow_Struck_Left",
          "durationSeconds": 0.7666590213775635,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Bow_Struck_Right",
          "durationSeconds": 0.7666590213775635,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Bow_Struck_SpinLeft",
          "durationSeconds": 1.3999860286712646,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3999860286712646
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3999860286712646
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Bow_Struck_SpinLeftDown",
          "durationSeconds": 1.4999849796295166,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4999849796295166
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4999849796295166
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Bow_Struck_SpinRight",
          "durationSeconds": 1.3999860286712646,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3999860286712646
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3999860286712646
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Bow_Struck_SpinRightDown",
          "durationSeconds": 1.4999849796295166,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4999849796295166
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4999849796295166
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Bow_Struck_StabFront",
          "durationSeconds": 0.7666590213775635,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Bow_Struck_StabFrontDown",
          "durationSeconds": 1.633316993713379,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.633316993713379
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.633316993713379
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Bow_Struck_StabBack",
          "durationSeconds": 0.7666590213775635,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Bow_Struck_StabBackDown",
          "durationSeconds": 1.4666520357131958,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4666520357131958
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4666520357131958
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Bow_Struck_UpSlide",
          "durationSeconds": 0.7666590213775635,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Bow_Struck_DownSlide",
          "durationSeconds": 0.7666590213775635,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Bow_Struck_FrontDown",
          "durationSeconds": 1.233320951461792,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.233320951461792
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.233320951461792
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Bow_Struck_FrontDown_Wall",
          "durationSeconds": 1.233320951461792,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.233320951461792
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.233320951461792
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Bow_Struck_BackDown",
          "durationSeconds": 1.0666559934616089,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.0666559934616089
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.0666559934616089
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Bow_Struck_BackDown_Wall",
          "durationSeconds": 0.9666569828987122,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Bow_Struck_Raise",
          "durationSeconds": 1.5999839305877686,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.5999839305877686
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.5999839305877686
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Bow_Struck_HoldFront_Swordman",
          "durationSeconds": 3.3332998752593994,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                3.3332998752593994
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                3.3332998752593994
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Bow_Struck_HoldBack_Swordman",
          "durationSeconds": 3.0333030223846436,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                3.0333030223846436
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                3.0333030223846436
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Bow_Struck_HoldFront_Battlebow",
          "durationSeconds": 2.999969959259033,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.999969959259033
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.999969959259033
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Bow_Struck_HoldBack_Battlebow",
          "durationSeconds": 2.8333048820495605,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.8333048820495605
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.8333048820495605
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Bow_Struck_HoldFront_Blacksmith",
          "durationSeconds": 1.8999810218811035,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.8999810218811035
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.8999810218811035
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Bow_Struck_Fly_HoldFront_Blacksmith",
          "durationSeconds": 1.4999849796295166,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4999849796295166
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4999849796295166
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Bow_Struck_HoldBack_Blacksmith",
          "durationSeconds": 2.166645050048828,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.166645050048828
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.166645050048828
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Bow_Struck_HoldBack_Mage",
          "durationSeconds": 3.066636085510254,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                3.066636085510254
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                3.066636085510254
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Bow_Struck_HoldFront_Ninja",
          "durationSeconds": 3.9666268825531006,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                3.9666268825531006
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                3.9666268825531006
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Bow_Struck_HoldBack_Ninja",
          "durationSeconds": 4.999949932098389,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                4.999949932098389
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                4.999949932098389
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Bow_Struck_HoldFront_Golem",
          "durationSeconds": 2.999969959259033,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.999969959259033
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.999969959259033
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Bow_Struck_HoldFront_Dragon",
          "durationSeconds": 4.499955177307129,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                4.499955177307129
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                4.499955177307129
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Bow_Struck_HoldBack_Dragon",
          "durationSeconds": 4.2666239738464355,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                4.2666239738464355
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                4.2666239738464355
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Bow_FallDown",
          "durationSeconds": 1.5999839305877686,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.5666509866714478,
                1.5999839305877686
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4666520357131958,
                1.4999849796295166,
                1.533318042755127,
                1.5999839305877686
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Bow_Rise",
          "durationSeconds": 0.3333300054073334,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.3333300054073334
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.19999799132347107,
                0.23333099484443665,
                0.2666639983654022,
                0.3333300054073334
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Bow_RollFront",
          "durationSeconds": 0.56666100025177,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.5333279967308044,
                0.56666100025177
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09997700154781342
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.4333289861679077,
                0.4666619896888733,
                0.56666100025177
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Bow_RollBack",
          "durationSeconds": 0.56666100025177,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.5333279967308044,
                0.56666100025177
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.4333289861679077,
                0.4666619896888733,
                0.56666100025177
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Bow_Die",
          "durationSeconds": 2.4333090782165527,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.4333090782165527
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.4333090782165527
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "cubrir__Guard",
          "durationSeconds": 0.9666569828987122,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "cubrirmov__Guard",
          "durationSeconds": 0.9666569828987122,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Struck_Guard",
          "durationSeconds": 0.3333300054073334,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.3333300054073334
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.3333300054073334
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Win",
          "durationSeconds": 1.3333200216293335,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3333200216293335
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3333200216293335
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Win_Idle",
          "durationSeconds": 1.3333200216293335,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3333200216293335
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3333200216293335
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Lost",
          "durationSeconds": 1.4666520357131958,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4666520357131958
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4666520357131958
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Lost_Idle",
          "durationSeconds": 1.3333200216293335,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3333200216293335
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3333200216293335
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "HoldFront",
          "durationSeconds": 2.666640043258667,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.6333069801330566,
                2.666640043258667
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.5333080291748047,
                2.566641092300415,
                2.5999739170074463,
                2.666640043258667
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "HoldBack",
          "durationSeconds": 2.0999789237976074,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.066646099090576,
                2.0999789237976074
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.9666470289230347,
                1.9999799728393555,
                2.0999789237976074
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Holding",
          "durationSeconds": 0.6999930143356323,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6666600108146667,
                0.6999930143356323
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.56666100025177,
                0.5999940037727356,
                0.6999930143356323
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Dirk_Struck_Range",
          "durationSeconds": 0.6333270072937012,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Bow_Struck_Range",
          "durationSeconds": 0.6333270072937012,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Dirk_Struck_Stab_Ninja",
          "durationSeconds": 1.9666470289230347,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.9666470289230347
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.9666470289230347
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Bow_Struck_Stab_Ninja",
          "durationSeconds": 1.9666470289230347,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.9666470289230347
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.9666470289230347
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Dirk_MoveBackward",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Dirk_MoveBackwardLeft",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Dirk_MoveBackwardRight",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "walk__Dirk_MoveForward",
          "durationSeconds": 0.6333270072937012,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Dirk_MoveForwardLeft",
          "durationSeconds": 0.6333270072937012,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Dirk_MoveForwardRight",
          "durationSeconds": 0.6333270072937012,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Dirk_MoveLeft",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Dirk_MoveRight",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Bow_MoveBackward",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Bow_MoveBackwardLeft",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Bow_MoveBackwardRight",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Bow_MoveForward",
          "durationSeconds": 0.6333270072937012,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Bow_MoveForwardLeft",
          "durationSeconds": 0.6333270072937012,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Bow_MoveForwardRight",
          "durationSeconds": 0.6333270072937012,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Bow_MoveLeft",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Bow_MoveRight",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Dirk_TurnLeft",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Dirk_TurnRight",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Bow_TurnLeft",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Bow_TurnRight",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Hair_Ponytail:Hair_Ponytail",
          "durationSeconds": 0.03333299979567528,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            }
          }
        },
        {
          "name": "Hair:Hair",
          "durationSeconds": 0.03333299979567528,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            }
          }
        },
        {
          "name": "Helmet:Helmet",
          "durationSeconds": 0.03333299979567528,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            }
          }
        },
        {
          "name": "L_Shoulder:L_Shoulder",
          "durationSeconds": 0.03333299979567528,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            }
          }
        },
        {
          "name": "R_Shoulder:R_Shoulder",
          "durationSeconds": 0.03333299979567528,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            }
          }
        },
        {
          "name": "Bow:Bow",
          "durationSeconds": 0.03333299979567528,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            }
          }
        },
        {
          "name": "Bow:Range_Draw",
          "durationSeconds": 0.4666619896888733,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            }
          }
        },
        {
          "name": "Bow:Range_Shoot",
          "durationSeconds": 0.36666300892829895,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            }
          }
        },
        {
          "name": "Arrow_Case:Arrow_Case",
          "durationSeconds": 0.03333299979567528,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            }
          }
        },
        {
          "name": "Dirk:Dirk",
          "durationSeconds": 0.03333299979567528,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            }
          }
        }
      ]
    },
    {
      "id": "blacksmith.standard",
      "runtimeClass": "blacksmith",
      "form": "standard",
      "source": {
        "url": "/assets/models/blacksmith_current.glb",
        "sha256": "6f0b423466542e1efac88344d374d0db6d4d37fa6159c2429e383cd900820560"
      },
      "clips": [
        {
          "name": "Blacksmith",
          "durationSeconds": 0.03333299979567528,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.03333299979567528
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.03333299979567528
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Choice_Idle00",
          "durationSeconds": 1.633316993713379,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.633316993713379
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.633316993713379
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Choice_Idle01",
          "durationSeconds": 1.4999849796295166,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4999849796295166
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4999849796295166
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Choice_Idle02",
          "durationSeconds": 1.6666499376296997,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.6666499376296997
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.6666499376296997
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Choice_Idle03",
          "durationSeconds": 1.4999849796295166,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4999849796295166
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4999849796295166
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "idle__Maul_Stand",
          "durationSeconds": 0.9666569828987122,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Maul_Idle01",
          "durationSeconds": 1.9666470289230347,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.9666470289230347
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.9666470289230347
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Maul_Idle02",
          "durationSeconds": 1.3999860286712646,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3999860286712646
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3999860286712646
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "jump__Maul_Jump",
          "durationSeconds": 0.7999919652938843,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7999919652938843
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7999919652938843
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Maul_Landing",
          "durationSeconds": 0.6666600108146667,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6666600108146667
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6666600108146667
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "ChangeTo_Weapon01",
          "durationSeconds": 0.8333249688148499,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.8333249688148499
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.8333249688148499
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "ChangeTo_Weapon02",
          "durationSeconds": 0.8333249688148499,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.8333249688148499
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.8333249688148499
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Axe_Stand",
          "durationSeconds": 0.9666569828987122,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Axe_Idle01",
          "durationSeconds": 1.8666479587554932,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.8666479587554932
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.8666479587554932
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Axe_Idle02",
          "durationSeconds": 1.1999880075454712,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.1999880075454712
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.1999880075454712
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Axe_Jump",
          "durationSeconds": 0.7999919652938843,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7999919652938843
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7999919652938843
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Axe_Landing",
          "durationSeconds": 0.6666600108146667,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6666600108146667
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6666600108146667
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "golpe1__Swing_1",
          "durationSeconds": 1.233320951461792,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.1999880075454712,
                1.233320951461792
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.0999889373779297,
                1.13332200050354,
                1.233320951461792
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "golpe2__Swing_2",
          "durationSeconds": 1.2666540145874023,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.233320951461792,
                1.2666540145874023
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.09999899566173553,
                0.1333319991827011,
                1.13332200050354,
                1.1666549444198608,
                1.1999880075454712,
                1.2666540145874023
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612,
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "stab__Stab",
          "durationSeconds": 1.7333159446716309,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.69998300075531,
                1.7333159446716309
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.533318042755127,
                1.5666509866714478,
                1.5999839305877686,
                1.7333159446716309
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "cargar__Swing_Draw",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "mantener__Swing_Standby",
          "durationSeconds": 0.9666569828987122,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "soltar__Swing_Shoot",
          "durationSeconds": 0.9999899864196777,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122,
                0.9999899864196777
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.8666579723358154,
                0.899990975856781,
                0.9333239793777466,
                0.9999899864196777
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Swing_Invincible",
          "durationSeconds": 3.3332998752593994,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7999919652938843,
                0.8333249688148499,
                0.8666579723358154,
                1.5999839305877686,
                1.633316993713379,
                1.6666499376296997,
                3.299967050552368,
                3.3332998752593994
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901,
                -0.10000000149011612,
                -0.10000000149011612,
                0.09875000268220901,
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.966636896133423,
                2.999969959259033,
                3.3332998752593994
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "golpeaire__Swing_Jumping",
          "durationSeconds": 1.1666549444198608,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.13332200050354,
                1.1666549444198608
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.033323049545288,
                1.0666559934616089,
                1.1666549444198608
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Swing_Rising",
          "durationSeconds": 0.6333270072937012,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.5999940037727356,
                0.6333270072937012
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887,
                0.5333279967308044,
                0.6333270072937012
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Range_Draw",
          "durationSeconds": 0.36666300892829895,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.36666300892829895
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.36666300892829895
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Range_Standby",
          "durationSeconds": 0.9666569828987122,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Range_Shoot",
          "durationSeconds": 1.13332200050354,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.13332200050354
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.13332200050354
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "HoldFront",
          "durationSeconds": 2.666640043258667,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.6333069801330566,
                2.666640043258667
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.5333080291748047,
                2.566641092300415,
                2.5999739170074463,
                2.666640043258667
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "HoldBack",
          "durationSeconds": 1.8333150148391724,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.799981951713562,
                1.8333150148391724
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.69998300075531,
                1.7333159446716309,
                1.8333150148391724
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Maul_Struck_Left",
          "durationSeconds": 0.7666590213775635,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Maul_Struck_Right",
          "durationSeconds": 0.7666590213775635,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Maul_Struck_SpinLeft",
          "durationSeconds": 1.4999849796295166,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4999849796295166
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4999849796295166
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Maul_Struck_SpinLeftDown",
          "durationSeconds": 1.4999849796295166,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4999849796295166
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4999849796295166
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Maul_Struck_SpinRight",
          "durationSeconds": 1.4999849796295166,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4999849796295166
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4999849796295166
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Maul_Struck_SpinRightDown",
          "durationSeconds": 1.4999849796295166,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4999849796295166
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4999849796295166
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Maul_Struck_StabFront",
          "durationSeconds": 0.7666590213775635,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Maul_Struck_StabFrontDown",
          "durationSeconds": 1.633316993713379,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.633316993713379
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.633316993713379
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Maul_Struck_StabBack",
          "durationSeconds": 0.7666590213775635,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Maul_Struck_StabBackDown",
          "durationSeconds": 1.4666520357131958,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4666520357131958
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4666520357131958
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Maul_Struck_UpSlide",
          "durationSeconds": 0.7666590213775635,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Maul_Struck_DownSlide",
          "durationSeconds": 0.7666590213775635,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Maul_Struck_FrontDown",
          "durationSeconds": 1.233320951461792,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.233320951461792
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.233320951461792
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Maul_Struck_FrontDown_Wall",
          "durationSeconds": 1.233320951461792,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.233320951461792
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.233320951461792
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Maul_Struck_BackDown",
          "durationSeconds": 1.0666559934616089,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.0666559934616089
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.0666559934616089
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Maul_Struck_BackDown_Wall",
          "durationSeconds": 0.9666569828987122,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Maul_Struck_Raise",
          "durationSeconds": 1.5999839305877686,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.5999839305877686
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.5999839305877686
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Maul_Struck_HoldFront_Swordman",
          "durationSeconds": 3.3332998752593994,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                3.3332998752593994
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                3.3332998752593994
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Maul_Struck_HoldBack_Swordman",
          "durationSeconds": 3.0333030223846436,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                3.0333030223846436
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                3.0333030223846436
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Maul_Struck_HoldFront_Battlebow",
          "durationSeconds": 2.999969959259033,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.999969959259033
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.999969959259033
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Maul_Struck_HoldBack_Battlebow",
          "durationSeconds": 2.8333048820495605,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.8333048820495605
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.8333048820495605
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Maul_Struck_HoldFront_Blacksmith",
          "durationSeconds": 1.8999810218811035,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.8999810218811035
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.8999810218811035
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Maul_Struck_Fly_HoldFront_Blacksmith",
          "durationSeconds": 1.4333189725875854,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4333189725875854
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4333189725875854
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Maul_Struck_HoldBack_Blacksmith",
          "durationSeconds": 2.166645050048828,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.166645050048828
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.166645050048828
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Maul_Struck_HoldBack_Mage",
          "durationSeconds": 3.066636085510254,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                3.066636085510254
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                3.066636085510254
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Maul_Struck_HoldFront_Ninja",
          "durationSeconds": 3.9666268825531006,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                3.9666268825531006
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                3.9666268825531006
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Maul_Struck_HoldBack_Ninja",
          "durationSeconds": 4.999949932098389,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                4.999949932098389
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                4.999949932098389
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Maul_Struck_HoldFront_Golem",
          "durationSeconds": 2.999969959259033,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.999969959259033
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.999969959259033
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Maul_Struck_HoldFront_Dragon",
          "durationSeconds": 4.499955177307129,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                4.499955177307129
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                4.499955177307129
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Maul_Struck_HoldBack_Dragon",
          "durationSeconds": 4.2666239738464355,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                4.2666239738464355
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                4.2666239738464355
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Maul_FallDown",
          "durationSeconds": 1.5999839305877686,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.5666509866714478,
                1.5999839305877686
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4666520357131958,
                1.4999849796295166,
                1.533318042755127,
                1.5999839305877686
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Maul_Rise",
          "durationSeconds": 0.3333300054073334,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.3333300054073334
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.3333300054073334
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Maul_RollFront",
          "durationSeconds": 0.56666100025177,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.5333279967308044,
                0.56666100025177
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.4333289861679077,
                0.4666619896888733,
                0.56666100025177
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Maul_RollBack",
          "durationSeconds": 0.56666100025177,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.5333279967308044,
                0.56666100025177
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.4333289861679077,
                0.4666619896888733,
                0.56666100025177
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Maul_Die",
          "durationSeconds": 2.466641902923584,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.466641902923584
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.466641902923584
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Axe_Struck_Left",
          "durationSeconds": 0.7666590213775635,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Axe_Struck_Right",
          "durationSeconds": 0.7666590213775635,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Axe_Struck_SpinLeft",
          "durationSeconds": 1.3999860286712646,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3999860286712646
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3999860286712646
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Axe_Struck_SpinLeftDown",
          "durationSeconds": 1.4999849796295166,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4999849796295166
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4999849796295166
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Axe_Struck_SpinRight",
          "durationSeconds": 1.3999860286712646,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3999860286712646
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3999860286712646
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Axe_Struck_SpinRightDown",
          "durationSeconds": 1.4999849796295166,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4999849796295166
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4999849796295166
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Axe_Struck_StabFront",
          "durationSeconds": 0.7666590213775635,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Axe_Struck_StabFrontDown",
          "durationSeconds": 1.633316993713379,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.633316993713379
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.633316993713379
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Axe_Struck_StabBack",
          "durationSeconds": 0.7666590213775635,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Axe_Struck_StabBackDown",
          "durationSeconds": 1.4666520357131958,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4666520357131958
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4666520357131958
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Axe_Struck_UpSlide",
          "durationSeconds": 0.7666590213775635,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Axe_Struck_DownSlide",
          "durationSeconds": 0.7666590213775635,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Axe_Struck_FrontDown",
          "durationSeconds": 1.233320951461792,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.233320951461792
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.233320951461792
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Axe_Struck_FrontDown_Wall",
          "durationSeconds": 1.233320951461792,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.233320951461792
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.233320951461792
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Axe_Struck_BackDown",
          "durationSeconds": 1.0666559934616089,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.0666559934616089
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.0666559934616089
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Axe_Struck_BackDown_Wall",
          "durationSeconds": 0.9666569828987122,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Axe_Struck_Raise",
          "durationSeconds": 1.5999839305877686,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.5999839305877686
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.5999839305877686
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Axe_Struck_HoldFront_Swordman",
          "durationSeconds": 3.3332998752593994,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                3.3332998752593994
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                3.3332998752593994
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Axe_Struck_HoldBack_Swordman",
          "durationSeconds": 3.0333030223846436,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                3.0333030223846436
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                3.0333030223846436
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Axe_Struck_HoldFront_Battlebow",
          "durationSeconds": 2.999969959259033,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.999969959259033
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.999969959259033
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Axe_Struck_HoldBack_Battlebow",
          "durationSeconds": 2.8333048820495605,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.8333048820495605
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.8333048820495605
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Axe_Struck_HoldFront_Blacksmith",
          "durationSeconds": 1.8999810218811035,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.8999810218811035
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.8999810218811035
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Axe_Struck_Fly_HoldFront_Blacksmith",
          "durationSeconds": 1.4333189725875854,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4333189725875854
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4333189725875854
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Axe_Struck_HoldBack_Blacksmith",
          "durationSeconds": 2.166645050048828,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.166645050048828
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.166645050048828
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Axe_Struck_HoldBack_Mage",
          "durationSeconds": 3.066636085510254,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                3.066636085510254
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                3.066636085510254
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Axe_Struck_HoldFront_Ninja",
          "durationSeconds": 3.9666268825531006,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                3.9666268825531006
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                3.9666268825531006
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Axe_Struck_HoldBack_Ninja",
          "durationSeconds": 4.999949932098389,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                4.999949932098389
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                4.999949932098389
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Axe_Struck_HoldFront_Golem",
          "durationSeconds": 2.999969959259033,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.999969959259033
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.999969959259033
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Axe_Struck_HoldFront_Dragon",
          "durationSeconds": 4.499955177307129,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                4.499955177307129
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                4.499955177307129
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Axe_Struck_HoldBack_Dragon",
          "durationSeconds": 4.2666239738464355,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                4.2666239738464355
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                4.2666239738464355
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Axe_FallDown",
          "durationSeconds": 1.5999839305877686,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.5666509866714478,
                1.5999839305877686
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4666520357131958,
                1.4999849796295166,
                1.533318042755127,
                1.5999839305877686
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Axe_RollFront",
          "durationSeconds": 0.56666100025177,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.5333279967308044,
                0.56666100025177
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.4333289861679077,
                0.4666619896888733,
                0.56666100025177
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Axe_RollBack",
          "durationSeconds": 0.56666100025177,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.5333279967308044,
                0.56666100025177
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.4333289861679077,
                0.4666619896888733,
                0.56666100025177
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Axe_Rise",
          "durationSeconds": 0.3333300054073334,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.3333300054073334
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.3333300054073334
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Axe_Die",
          "durationSeconds": 2.466641902923584,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.466641902923584
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.466641902923584
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "cubrir__Guard",
          "durationSeconds": 0.9666569828987122,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Struck_Guard",
          "durationSeconds": 0.3333300054073334,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.3333300054073334
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.3333300054073334
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Win",
          "durationSeconds": 1.3333200216293335,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3333200216293335
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3333200216293335
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Win_Idle",
          "durationSeconds": 1.3333200216293335,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3333200216293335
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3333200216293335
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Lost",
          "durationSeconds": 1.4666520357131958,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4666520357131958
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4666520357131958
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Lost_Idle",
          "durationSeconds": 1.3333200216293335,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3333200216293335
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3333200216293335
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "golpe3__Swing_2_R",
          "durationSeconds": 1.9666470289230347,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.9333139657974243,
                1.9666470289230347
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.8333150148391724,
                1.8666479587554932,
                1.9666470289230347
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Stab_R",
          "durationSeconds": 1.8333150148391724,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.799981951713562,
                1.8333150148391724
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.633316993713379,
                1.6666499376296997,
                1.8333150148391724
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09997700154781342,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Holding",
          "durationSeconds": 0.6999930143356323,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6666600108146667,
                0.6999930143356323
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.56666100025177,
                0.5999940037727356,
                0.6999930143356323
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Maul_Struck_Range",
          "durationSeconds": 0.6333270072937012,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Axe_Struck_Range",
          "durationSeconds": 0.6333270072937012,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Maul_Struck_Stab_Ninja",
          "durationSeconds": 1.9666470289230347,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.9666470289230347
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.9666470289230347
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Axe_Struck_Stab_Ninja",
          "durationSeconds": 1.9666470289230347,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.9666470289230347
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.9666470289230347
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Maul_TurnLeft",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Maul_TurnRight",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Axe_TurnLeft",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Axe_TurnRight",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Maul_MoveBackward",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Maul_MoveBackwardLeft",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Maul_MoveBackwardRight",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "walk__Maul_MoveForward",
          "durationSeconds": 0.6333270072937012,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Maul_MoveForwardLeft",
          "durationSeconds": 0.6333270072937012,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Maul_MoveForwardRight",
          "durationSeconds": 0.6333270072937012,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Maul_MoveLeft",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Maul_MoveRight",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Axe_MoveBackward",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Axe_MoveForward",
          "durationSeconds": 0.6333270072937012,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Axe_MoveForwardLeft",
          "durationSeconds": 0.6333270072937012,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Axe_MoveForwardRight",
          "durationSeconds": 0.6333270072937012,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Axe_MoveLeft",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Axe_MoveRight",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Guard_MoveBackward",
          "durationSeconds": 0.9666569828987122,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Guard_MoveBackwardLeft",
          "durationSeconds": 0.9666569828987122,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Guard_MoveBackwardRight",
          "durationSeconds": 0.9666569828987122,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "cubrirmov__Guard_MoveForward",
          "durationSeconds": 0.9666569828987122,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Guard_MoveForwardLeft",
          "durationSeconds": 0.9666569828987122,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Guard_MoveForwardRight",
          "durationSeconds": 0.9666569828987122,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Guard_MoveLeft",
          "durationSeconds": 0.9666569828987122,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Guard_MoveRight",
          "durationSeconds": 0.9666569828987122,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Axe_MoveBackwardLeft",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Axe_MoveBackwardRight",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Hair:Hair",
          "durationSeconds": 0.03333299979567528,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            }
          }
        },
        {
          "name": "Helmet:Helmet",
          "durationSeconds": 0.03333299979567528,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            }
          }
        },
        {
          "name": "L_Shoulder:L_Shoulder",
          "durationSeconds": 0.03333299979567528,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            }
          }
        },
        {
          "name": "R_Shoulder:R_Shoulder",
          "durationSeconds": 0.03333299979567528,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            }
          }
        },
        {
          "name": "L_Forearm:L_Forearm",
          "durationSeconds": 0.03333299979567528,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            }
          }
        },
        {
          "name": "R_Forearm:R_Forearm",
          "durationSeconds": 0.03333299979567528,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            }
          }
        },
        {
          "name": "Axe_Case:Axe_Case",
          "durationSeconds": 0.03333299979567528,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            }
          }
        },
        {
          "name": "Maul:Maul",
          "durationSeconds": 0.03333299979567528,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            }
          }
        }
      ]
    },
    {
      "id": "mage.standard",
      "runtimeClass": "mage",
      "form": "standard",
      "source": {
        "url": "/assets/models/mage_current.glb",
        "sha256": "70bab656b7c3c200006d6b0a48841baf5aba8e4d3abc953c892825dfcd5baa67"
      },
      "clips": [
        {
          "name": "Mage",
          "durationSeconds": 0.03333299979567528,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.03333299979567528
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.03333299979567528
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Choice_Idle00",
          "durationSeconds": 1.633316993713379,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.633316993713379
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.633316993713379
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Choice_Idle01",
          "durationSeconds": 2.166645050048828,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.166645050048828
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.166645050048828
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Choice_Idle02",
          "durationSeconds": 1.2999869585037231,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.2999869585037231
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.2999869585037231
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Choice_Idle03",
          "durationSeconds": 0.9666569828987122,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "idle__Wand_Stand",
          "durationSeconds": 0.9666569828987122,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Wand_Idle01",
          "durationSeconds": 1.3333200216293335,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3333200216293335
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3333200216293335
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Wand_Idle02",
          "durationSeconds": 1.8333150148391724,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.8333150148391724
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.8333150148391724
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "jump__Wand_Jump",
          "durationSeconds": 0.7999919652938843,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7999919652938843
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7999919652938843
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Wand_Landing",
          "durationSeconds": 0.6666600108146667,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6666600108146667
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6666600108146667
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "ChangeTo_Weapon01",
          "durationSeconds": 1.2999869585037231,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.2999869585037231
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.1999880075454712,
                1.233320951461792,
                1.2666540145874023,
                1.2999869585037231
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "ChangeTo_Weapon02",
          "durationSeconds": 1.2999869585037231,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.03333299979567528,
                0.06666599959135056,
                1.2999869585037231
              ],
              "values": [
                -0.09875000268220901,
                0.10000000149011612,
                0.10000000149011612,
                0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.03333299979567528,
                0.06666599959135056,
                1.1999880075454712,
                1.233320951461792,
                1.2666540145874023,
                1.2999869585037231
              ],
              "values": [
                -0.10000000149011612,
                0.10000000149011612,
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Mace_Stand",
          "durationSeconds": 0.9666569828987122,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Mace_Idle01",
          "durationSeconds": 1.3999860286712646,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3999860286712646
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3999860286712646
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Mace_Idle02",
          "durationSeconds": 1.3999860286712646,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3999860286712646
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3999860286712646
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Mace_Jump",
          "durationSeconds": 0.7999919652938843,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7999919652938843
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7999919652938843
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Mace_Landing",
          "durationSeconds": 0.6666600108146667,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6666600108146667
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6666600108146667
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "golpe2__Swing_1",
          "durationSeconds": 0.9666569828987122,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9333239793777466,
                0.9666569828987122
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.8666579723358154,
                0.899990975856781,
                0.9333239793777466,
                0.9666569828987122
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "golpe3__Swing_2",
          "durationSeconds": 1.0666559934616089,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.033323049545288,
                1.0666559934616089
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.899990975856781,
                0.9333239793777466,
                1.0666559934616089
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "stab__Stab",
          "durationSeconds": 1.7333159446716309,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.69998300075531,
                1.7333159446716309
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.5999839305877686,
                1.633316993713379,
                1.6666499376296997,
                1.7333159446716309
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Swing_Draw",
          "durationSeconds": 2.5999739170074463,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.5999739170074463
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.5999739170074463
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Swing_Standby",
          "durationSeconds": 0.9666569828987122,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Swing_Shoot",
          "durationSeconds": 1.9999799728393555,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.8666479587554932,
                1.8999810218811035,
                1.9333139657974243,
                1.9999799728393555
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.8666479587554932,
                1.8999810218811035,
                1.9333139657974243,
                1.9999799728393555
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Swing_Invincible",
          "durationSeconds": 3.1333019733428955,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.966636896133423,
                2.999969959259033,
                3.0333030223846436,
                3.066636085510254,
                3.1333019733428955
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612,
                0.10000000149011612,
                0.10000000149011612,
                0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.866637945175171,
                2.8999710083007812,
                2.9333040714263916,
                2.999969959259033,
                3.0333030223846436,
                3.066636085510254,
                3.1333019733428955
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901,
                -0.10000000149011612,
                -0.10000000149011612,
                0.10000000149011612,
                0.10000000149011612,
                0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "golpeaire__Swing_Jumping",
          "durationSeconds": 1.1666549444198608,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.13332200050354,
                1.1666549444198608
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9999899864196777,
                1.033323049545288,
                1.0666559934616089,
                1.1666549444198608
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Swing_Rising",
          "durationSeconds": 0.6333270072937012,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.5999940037727356,
                0.6333270072937012
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887,
                0.5333279967308044,
                0.6333270072937012
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "cargar__Range_Draw",
          "durationSeconds": 0.4666619896888733,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.4666619896888733
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.4666619896888733
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "mantener__Range_Standby",
          "durationSeconds": 1.2999869585037231,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.2999869585037231
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.2999869585037231
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "golpe1__Range_Shoot",
          "durationSeconds": 1.2999869585037231,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.2666540145874023,
                1.2999869585037231
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.2999869585037231
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "soltar__Range_Shoot",
          "durationSeconds": 1.2999869585037231,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.2666540145874023,
                1.2999869585037231
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.2999869585037231
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Range_Draw_R",
          "durationSeconds": 0.56666100025177,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.56666100025177
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.56666100025177
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Range_Standby_R",
          "durationSeconds": 1.2999869585037231,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.2999869585037231
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.2999869585037231
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Range_Shoot_R",
          "durationSeconds": 1.2999869585037231,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.2666540145874023,
                1.2999869585037231
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.2999869585037231
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "HoldFront",
          "durationSeconds": 1.799981951713562,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.7666490077972412,
                1.799981951713562
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.633316993713379,
                1.6666499376296997,
                1.799981951713562
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "HoldBack",
          "durationSeconds": 1.799981951713562,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.7666490077972412,
                1.799981951713562
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.633316993713379,
                1.6666499376296997,
                1.799981951713562
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Wand_Struck_Left",
          "durationSeconds": 0.7666590213775635,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Wand_Struck_Right",
          "durationSeconds": 0.7666590213775635,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Wand_Struck_SpinLeft",
          "durationSeconds": 1.3999860286712646,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3999860286712646
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3999860286712646
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Wand_Struck_SpinLeftDown",
          "durationSeconds": 1.4999849796295166,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4999849796295166
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4999849796295166
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Wand_Struck_SpinRight",
          "durationSeconds": 1.3999860286712646,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3999860286712646
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3999860286712646
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Wand_Struck_SpinRightDown",
          "durationSeconds": 1.4999849796295166,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4999849796295166
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4999849796295166
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Wand_Struck_StabFront",
          "durationSeconds": 0.7666590213775635,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Wand_Struck_StabFrontDown",
          "durationSeconds": 1.633316993713379,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.633316993713379
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.633316993713379
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Wand_Struck_StabBack",
          "durationSeconds": 0.7666590213775635,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Wand_Struck_StabBackDown",
          "durationSeconds": 1.4666520357131958,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4666520357131958
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4666520357131958
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Wand_Struck_UpSlide",
          "durationSeconds": 0.7666590213775635,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Wand_Struck_DownSlide",
          "durationSeconds": 0.7666590213775635,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Wand_Struck_FrontDown",
          "durationSeconds": 1.233320951461792,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.233320951461792
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.233320951461792
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Wand_Struck_FrontDown_Wall",
          "durationSeconds": 1.233320951461792,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.233320951461792
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.233320951461792
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Wand_Struck_BackDown",
          "durationSeconds": 1.0666559934616089,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.0666559934616089
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.0666559934616089
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Wand_Struck_BackDown_Wall",
          "durationSeconds": 0.9666569828987122,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Wand_Struck_Raise",
          "durationSeconds": 1.5999839305877686,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.5999839305877686
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.5999839305877686
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Wand_Struck_HoldFront_Swordman",
          "durationSeconds": 3.3332998752593994,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                3.3332998752593994
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                3.3332998752593994
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Wand_Struck_HoldBack_Swordman",
          "durationSeconds": 3.0333030223846436,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                3.0333030223846436
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                3.0333030223846436
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Wand_Struck_HoldFront_Battlebow",
          "durationSeconds": 2.999969959259033,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.999969959259033
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.999969959259033
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Wand_Struck_HoldBack_Battlebow",
          "durationSeconds": 2.8333048820495605,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.8333048820495605
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.8333048820495605
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Wand_Struck_HoldFront_Blacksmith",
          "durationSeconds": 1.8999810218811035,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.8999810218811035
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.8999810218811035
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Wand_Struck_Fly_HoldFront_Blacksmith",
          "durationSeconds": 1.4999849796295166,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4999849796295166
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4999849796295166
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Wand_Struck_HoldBack_Blacksmith",
          "durationSeconds": 2.166645050048828,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.166645050048828
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.166645050048828
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Wand_Struck_HoldBack_Mage",
          "durationSeconds": 3.066636085510254,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                3.066636085510254
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                3.066636085510254
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Wand_Struck_HoldFront_Golem",
          "durationSeconds": 2.999969959259033,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.999969959259033
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.999969959259033
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Wand_Struck_HoldFront_Dragon",
          "durationSeconds": 4.499955177307129,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                4.499955177307129
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                4.499955177307129
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Wand_Struck_HoldBack_Dragon",
          "durationSeconds": 4.2666239738464355,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                4.2666239738464355
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                4.2666239738464355
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Wand_FallDown",
          "durationSeconds": 1.5999839305877686,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.03333299979567528,
                0.06666599959135056,
                1.5999839305877686
              ],
              "values": [
                -0.10000000149011612,
                0.10000000149011612,
                0.10000000149011612,
                0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.03333299979567528,
                0.06666599959135056,
                1.4999849796295166,
                1.533318042755127,
                1.5999839305877686
              ],
              "values": [
                -0.10000000149011612,
                0.10000000149011612,
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Wand_Rise",
          "durationSeconds": 0.3333300054073334,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.3333300054073334
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.3333300054073334
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Wand_RollFront",
          "durationSeconds": 0.56666100025177,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.5333279967308044,
                0.56666100025177
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.4333289861679077,
                0.4666619896888733,
                0.56666100025177
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Wand_RollBack",
          "durationSeconds": 0.56666100025177,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.5333279967308044,
                0.56666100025177
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.4333289861679077,
                0.4666619896888733,
                0.56666100025177
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Wand_Die",
          "durationSeconds": 2.466641902923584,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.466641902923584
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.466641902923584
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Mace_Struck_Left",
          "durationSeconds": 0.7666590213775635,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Mace_Struck_Right",
          "durationSeconds": 0.7666590213775635,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Mace_Struck_SpinLeft",
          "durationSeconds": 1.3999860286712646,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3999860286712646
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3999860286712646
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Mace_Struck_SpinLeftDown",
          "durationSeconds": 1.4999849796295166,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4999849796295166
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4999849796295166
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Mace_Struck_SpinRight",
          "durationSeconds": 1.3999860286712646,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3999860286712646
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3999860286712646
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Mace_Struck_SpinRightDown",
          "durationSeconds": 1.4999849796295166,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4999849796295166
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4999849796295166
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Mace_Struck_StabFront",
          "durationSeconds": 0.7666590213775635,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Mace_Struck_StabFrontDown",
          "durationSeconds": 1.633316993713379,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.633316993713379
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.633316993713379
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Mace_Struck_StabBack",
          "durationSeconds": 0.7666590213775635,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Mace_Struck_StabBackDown",
          "durationSeconds": 1.4666520357131958,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4666520357131958
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4666520357131958
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Mace_Struck_UpSlide",
          "durationSeconds": 0.7666590213775635,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Mace_Struck_DownSlide",
          "durationSeconds": 0.7666590213775635,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Mace_Struck_FrontDown",
          "durationSeconds": 1.233320951461792,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.233320951461792
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.233320951461792
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Mace_Struck_FrontDown_Wall",
          "durationSeconds": 1.233320951461792,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.233320951461792
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.233320951461792
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Mace_Struck_BackDown",
          "durationSeconds": 1.0666559934616089,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.0666559934616089
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.0666559934616089
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Mace_Struck_BackDown_Wall",
          "durationSeconds": 0.9666569828987122,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Mace_Struck_Raise",
          "durationSeconds": 1.5999839305877686,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.5999839305877686
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.5999839305877686
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Mace_Struck_HoldFront_Swordman",
          "durationSeconds": 3.3332998752593994,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                3.3332998752593994
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                3.3332998752593994
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Mace_Struck_HoldBack_Swordman",
          "durationSeconds": 3.0333030223846436,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                3.0333030223846436
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                3.0333030223846436
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Mace_Struck_HoldFront_Battlebow",
          "durationSeconds": 2.999969959259033,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.999969959259033
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.999969959259033
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Mace_Struck_HoldBack_Battlebow",
          "durationSeconds": 2.8333048820495605,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.8333048820495605
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.8333048820495605
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Mace_Struck_HoldFront_Blacksmith",
          "durationSeconds": 1.8999810218811035,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.8999810218811035
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.8999810218811035
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Mace_Struck_Fly_HoldFront_Blacksmith",
          "durationSeconds": 1.4999849796295166,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4999849796295166
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4999849796295166
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Mace_Struck_HoldBack_Blacksmith",
          "durationSeconds": 2.166645050048828,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.166645050048828
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.166645050048828
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Mace_Struck_HoldBack_Mage",
          "durationSeconds": 3.066636085510254,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                3.066636085510254
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                3.066636085510254
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Mace_Struck_HoldFront_Golem",
          "durationSeconds": 2.999969959259033,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.999969959259033
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.999969959259033
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Mace_Struck_HoldFront_Dragon",
          "durationSeconds": 4.499955177307129,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                4.499955177307129
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                4.499955177307129
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Mace_Struck_HoldBack_Dragon",
          "durationSeconds": 4.2666239738464355,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                4.2666239738464355
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                4.2666239738464355
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Mace_FallDown",
          "durationSeconds": 1.5999839305877686,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.5666509866714478,
                1.5999839305877686
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4666520357131958,
                1.4999849796295166,
                1.533318042755127,
                1.5999839305877686
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Mace_Rise",
          "durationSeconds": 0.3333300054073334,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.3333300054073334
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.3333300054073334
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Mace_RollFront",
          "durationSeconds": 0.56666100025177,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.5333279967308044,
                0.56666100025177
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.4333289861679077,
                0.4666619896888733,
                0.56666100025177
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Mace_RollBack",
          "durationSeconds": 0.56666100025177,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.5333279967308044,
                0.56666100025177
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.4333289861679077,
                0.4666619896888733,
                0.56666100025177
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Mace_Die",
          "durationSeconds": 2.466641902923584,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.466641902923584
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.466641902923584
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "cubrir__Guard",
          "durationSeconds": 0.9666569828987122,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "cubrirmov__Guard",
          "durationSeconds": 0.9666569828987122,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Struck_Guard",
          "durationSeconds": 0.2999970018863678,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.2999970018863678
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.2999970018863678
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Win",
          "durationSeconds": 1.3333200216293335,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3333200216293335
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3333200216293335
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Win_Idle",
          "durationSeconds": 1.3333200216293335,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3333200216293335
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3333200216293335
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Lost",
          "durationSeconds": 1.4666520357131958,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4666520357131958
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4666520357131958
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Lost_Idle",
          "durationSeconds": 1.3333200216293335,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3333200216293335
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3333200216293335
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Wand_Struck_HoldFront_Ninja",
          "durationSeconds": 3.9666268825531006,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                3.9666268825531006
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                3.9666268825531006
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Wand_Struck_HoldBack_Ninja",
          "durationSeconds": 4.999949932098389,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                4.999949932098389
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                4.999949932098389
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Mace_Struck_HoldFront_Ninja",
          "durationSeconds": 3.9666268825531006,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                3.9666268825531006
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                3.9666268825531006
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Mace_Struck_HoldBack_Ninja",
          "durationSeconds": 4.999949932098389,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                4.999949932098389
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                4.999949932098389
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Holding",
          "durationSeconds": 0.6999930143356323,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6666600108146667,
                0.6999930143356323
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.5333279967308044,
                0.56666100025177,
                0.5999940037727356,
                0.6999930143356323
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Mace_Struck_Range",
          "durationSeconds": 0.6333270072937012,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Wand_Struck_Range",
          "durationSeconds": 0.6333270072937012,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Mace_Struck_Stab_Ninja",
          "durationSeconds": 1.9666470289230347,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.9666470289230347
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.9666470289230347
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Wand_Struck_Stab_Ninja",
          "durationSeconds": 1.9666470289230347,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.9666470289230347
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.9666470289230347
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Wand_MoveBackward",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Wand_MoveBackwardLeft",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Wand_MoveBackwardRight",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "walk__Wand_MoveForward",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Wand_MoveForwardLeft",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Wand_MoveForwardRight",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Wand_MoveLeft",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Wand_MoveRight",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Wand_TurnLeft",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Wand_TurnRight",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Mace_MoveBackward",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Mace_MoveBackwardLeft",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Mace_MoveBackwardRight",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Mace_MoveForward",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Mace_MoveForwardLeft",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Mace_MoveForwardRight",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Mace_MoveLeft",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Mace_MoveRight",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Mace_TurnLeft",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Mace_TurnRight",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": 0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        }
      ]
    },
    {
      "id": "ninja.standard",
      "runtimeClass": "ninja",
      "form": "standard",
      "source": {
        "url": "/assets/models/ninja_current.glb",
        "sha256": "4342bd30175ec2a94e510290f02fce0b4ee8bccf7d6e7f9a7c6bfb60908588aa"
      },
      "clips": [
        {
          "name": "Ninja",
          "durationSeconds": 0.03333299979567528,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.03333299979567528
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.03333299979567528
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Choice_Idle00",
          "durationSeconds": 1.2999869585037231,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.2999869585037231
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.2999869585037231
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Choice_Idle01",
          "durationSeconds": 1.8333150148391724,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.8333150148391724
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.8333150148391724
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Choice_Idle02",
          "durationSeconds": 1.8333150148391724,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.8333150148391724
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.8333150148391724
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Choice_Idle03",
          "durationSeconds": 1.8333150148391724,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.8333150148391724
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.8333150148391724
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "idle__Katana_Stand",
          "durationSeconds": 0.9666569828987122,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Katana_Idle01",
          "durationSeconds": 1.4999849796295166,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4999849796295166
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4999849796295166
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Katana_Idle02",
          "durationSeconds": 1.9666470289230347,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.9666470289230347
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.9666470289230347
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "ChangeTo_Weapon01",
          "durationSeconds": 0.4666619896888733,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.4666619896888733
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.4666619896888733
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "ChangeTo_Weapon02",
          "durationSeconds": 0.4666619896888733,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.4666619896888733
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.4666619896888733
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Shuriken_Stand",
          "durationSeconds": 0.9666569828987122,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Shuriken_Idle01",
          "durationSeconds": 1.9666470289230347,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.9666470289230347
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.9666470289230347
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Shuriken_Idle02",
          "durationSeconds": 0.9666569828987122,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "jump__Jump",
          "durationSeconds": 0.7999919652938843,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7999919652938843
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7999919652938843
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Landing",
          "durationSeconds": 0.6666600108146667,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6666600108146667
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6666600108146667
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "golpe1__Swing_1",
          "durationSeconds": 0.8333249688148499,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7999919652938843,
                0.8333249688148499
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6999930143356323,
                0.7333260178565979,
                0.8333249688148499
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "golpe2__Swing_2",
          "durationSeconds": 0.9999899864196777,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122,
                0.9999899864196777
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.8666579723358154,
                0.899990975856781,
                0.9333239793777466,
                0.9999899864196777
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "golpe3__Swing_3",
          "durationSeconds": 1.233320951461792,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.1999880075454712,
                1.233320951461792
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.0999889373779297,
                1.13332200050354,
                1.233320951461792
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Swing_3_R",
          "durationSeconds": 2.2999770641326904,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.26664400100708,
                2.2999770641326904
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.166645050048828,
                2.1999778747558594,
                2.2999770641326904
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Swing_4",
          "durationSeconds": 1.6666499376296997,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.633316993713379,
                1.6666499376296997
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.533318042755127,
                1.5666509866714478,
                1.5999839305877686,
                1.6666499376296997
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "stab__Stab",
          "durationSeconds": 1.4666520357131958,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4333189725875854,
                1.4666520357131958
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3333200216293335,
                1.3666529655456543,
                1.3999860286712646,
                1.4666520357131958
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Stab_R",
          "durationSeconds": 0.4666619896888733,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.4666619896888733
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.4666619896888733
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Swing_Draw",
          "durationSeconds": 0.2999970018863678,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.2999970018863678
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.2999970018863678
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Swing_Standby",
          "durationSeconds": 0.9666569828987122,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Swing_Shoot",
          "durationSeconds": 1.8333150148391724,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.799981951713562,
                1.8333150148391724
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.69998300075531,
                1.7333159446716309,
                1.8333150148391724
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Swing_Invincible",
          "durationSeconds": 2.6999728679656982,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.666640043258667,
                2.6999728679656982
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.566641092300415,
                2.5999739170074463,
                2.6999728679656982
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "golpeaire__Swing_Jumping",
          "durationSeconds": 0.9333239793777466,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.899990975856781,
                0.9333239793777466
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7999919652938843,
                0.8333249688148499,
                0.8666579723358154,
                0.9333239793777466
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Swing_Rising",
          "durationSeconds": 0.6333270072937012,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.5999940037727356,
                0.6333270072937012
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887,
                0.5333279967308044,
                0.6333270072937012
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "soltar__Range_Shoot",
          "durationSeconds": 0.56666100025177,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.56666100025177
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.56666100025177
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Range_Shoot_Run",
          "durationSeconds": 0.5333279967308044,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.5333279967308044
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.5333279967308044
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Range_Shoot_Jumping",
          "durationSeconds": 0.6333270072937012,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.5999940037727356,
                0.6333270072937012
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09998399764299393
              ]
            }
          }
        },
        {
          "name": "cargar__Range_Draw_R",
          "durationSeconds": 0.5333279967308044,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.5333279967308044
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.5333279967308044
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "mantener__Range_Standby_R",
          "durationSeconds": 0.9666569828987122,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Range_Shoot_R",
          "durationSeconds": 1.4666520357131958,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4333189725875854,
                1.4666520357131958
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3333200216293335,
                1.3666529655456543,
                1.3999860286712646,
                1.4666520357131958
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Holding",
          "durationSeconds": 0.6999930143356323,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.56666100025177,
                0.5999940037727356,
                0.6999930143356323
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6666600108146667,
                0.6999930143356323
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09997700154781342
              ]
            }
          }
        },
        {
          "name": "HoldFront",
          "durationSeconds": 3.0333030223846436,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.999969959259033,
                3.0333030223846436
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.8999710083007812,
                2.9333040714263916,
                3.0333030223846436
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "HoldBack",
          "durationSeconds": 3.3332998752593994,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                3.299967050552368,
                3.3332998752593994
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                3.199967861175537,
                3.2333009243011475,
                3.266633987426758,
                3.3332998752593994
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Struck_Left",
          "durationSeconds": 0.7666590213775635,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Struck_Right",
          "durationSeconds": 0.7666590213775635,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Struck_SpinLeft",
          "durationSeconds": 1.3999860286712646,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3999860286712646
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3999860286712646
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Struck_SpinLeftDown",
          "durationSeconds": 1.4999849796295166,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4999849796295166
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4999849796295166
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Struck_SpinRight",
          "durationSeconds": 1.3999860286712646,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3999860286712646
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3999860286712646
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Struck_SpinRightDown",
          "durationSeconds": 1.4999849796295166,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4999849796295166
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4999849796295166
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Struck_StabFront",
          "durationSeconds": 0.7666590213775635,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Struck_StabFrontDown",
          "durationSeconds": 1.633316993713379,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.633316993713379
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.633316993713379
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Struck_StabBack",
          "durationSeconds": 0.7666590213775635,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Struck_StabBackDown",
          "durationSeconds": 1.4666520357131958,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4666520357131958
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4666520357131958
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Struck_Stab_Ninja",
          "durationSeconds": 1.9666470289230347,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.9666470289230347
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.9666470289230347
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Struck_UpSlide",
          "durationSeconds": 0.7666590213775635,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Struck_DownSlide",
          "durationSeconds": 0.7666590213775635,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7666590213775635
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Struck_FrontDown",
          "durationSeconds": 1.233320951461792,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.233320951461792
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.233320951461792
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Struck_FrontDown_Wall",
          "durationSeconds": 1.233320951461792,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.233320951461792
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.233320951461792
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Struck_BackDown",
          "durationSeconds": 1.0666559934616089,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.0666559934616089
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.0666559934616089
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Struck_BackDown_Wall",
          "durationSeconds": 0.9666569828987122,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Struck_Raise",
          "durationSeconds": 1.5999839305877686,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.5999839305877686
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.5999839305877686
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Struck_Range",
          "durationSeconds": 0.6333270072937012,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Struck_HoldFront_Swordman",
          "durationSeconds": 3.3332998752593994,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                3.3332998752593994
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                3.3332998752593994
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Struck_HoldBack_Swordman",
          "durationSeconds": 3.0333030223846436,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                3.0333030223846436
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                3.0333030223846436
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Struck_HoldFront_Battlebow",
          "durationSeconds": 2.999969959259033,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.999969959259033
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.999969959259033
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Struck_HoldBack_Battlebow",
          "durationSeconds": 2.8333048820495605,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.8333048820495605
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.8333048820495605
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Struck_HoldFront_Blacksmith",
          "durationSeconds": 1.8999810218811035,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.8999810218811035
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.8999810218811035
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Struck_Fly_HoldFront_Blacksmith",
          "durationSeconds": 1.4333189725875854,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4333189725875854
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4333189725875854
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Struck_HoldBack_Blacksmith",
          "durationSeconds": 2.166645050048828,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.166645050048828
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.166645050048828
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Struck_HoldBack_Mage",
          "durationSeconds": 3.066636085510254,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                3.066636085510254
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                3.066636085510254
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Struck_HoldFront_Ninja",
          "durationSeconds": 3.9666268825531006,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                3.9666268825531006
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                3.9666268825531006
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Struck_HoldBack_Ninja",
          "durationSeconds": 4.999949932098389,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                4.999949932098389
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                4.999949932098389
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Struck_HoldFront_Golem",
          "durationSeconds": 2.999969959259033,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.999969959259033
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.999969959259033
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Struck_HoldFront_Dragon",
          "durationSeconds": 4.499955177307129,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                4.499955177307129
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                4.499955177307129
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Struck_HoldBack_Dragon",
          "durationSeconds": 4.2666239738464355,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                4.2666239738464355
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                4.2666239738464355
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "FallDown",
          "durationSeconds": 1.5999839305877686,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.5999839305877686
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.5999839305877686
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Rise",
          "durationSeconds": 0.3333300054073334,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.3333300054073334
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.3333300054073334
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "RollFront",
          "durationSeconds": 0.56666100025177,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.5333279967308044,
                0.56666100025177
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.4333289861679077,
                0.4666619896888733,
                0.56666100025177
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "RollBack",
          "durationSeconds": 0.56666100025177,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.5333279967308044,
                0.56666100025177
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.4333289861679077,
                0.4666619896888733,
                0.56666100025177
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Die",
          "durationSeconds": 2.466641902923584,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.466641902923584
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.466641902923584
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "cubrir__Guard",
          "durationSeconds": 0.9666569828987122,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "cubrirmov__Guard",
          "durationSeconds": 0.9666569828987122,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Struck_Guard",
          "durationSeconds": 0.3333300054073334,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.3333300054073334
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.3333300054073334
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Win",
          "durationSeconds": 1.3333200216293335,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3333200216293335
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3333200216293335
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Win_Idle",
          "durationSeconds": 1.3333200216293335,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3333200216293335
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3333200216293335
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Lost",
          "durationSeconds": 1.4666520357131958,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4666520357131958
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4666520357131958
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Lost_Idle",
          "durationSeconds": 1.3333200216293335,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3333200216293335
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3333200216293335
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Katana_MoveBackward",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Katana_MoveBackwardLeft",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Katana_MoveBackwardRight",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "walk__Katana_MoveForward",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Katana_MoveForwardLeft",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Katana_MoveForwardRight",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Katana_MoveLeft",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Katana_MoveRight",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Katana_TurnLeft",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Katana_TurnRight",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Shuriken_MoveBackward",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Shuriken_MoveBackwardLeft",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Shuriken_MoveBackwardRight",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Shuriken_MoveForward",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Shuriken_MoveForwardLeft",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Shuriken_MoveForwardRight",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Shuriken_MoveLeft",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Shuriken_MoveRight",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Shuriken_TurnLeft",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Shuriken_TurnRight",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Swing_4_R",
          "durationSeconds": 1.9999799728393555,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.9666470289230347,
                1.9999799728393555
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.8666479587554932,
                1.8999810218811035,
                1.9333139657974243,
                1.9999799728393555
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Hair:Hair",
          "durationSeconds": 0.03333299979567528,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            }
          }
        },
        {
          "name": "Armor:Armor",
          "durationSeconds": 0.03333299979567528,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            }
          }
        },
        {
          "name": "Helmet:Helmet",
          "durationSeconds": 0.03333299979567528,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            }
          }
        },
        {
          "name": "L_Shoulder:L_Shoulder",
          "durationSeconds": 0.03333299979567528,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            }
          }
        },
        {
          "name": "R_Shoulder:R_Shoulder",
          "durationSeconds": 0.03333299979567528,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            }
          }
        },
        {
          "name": "L_Forearm:L_Forearm",
          "durationSeconds": 0.03333299979567528,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            }
          }
        },
        {
          "name": "R_Forearm:R_Forearm",
          "durationSeconds": 0.03333299979567528,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            }
          }
        },
        {
          "name": "Shuriken_Case:Shuriken_Case",
          "durationSeconds": 0.03333299979567528,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            }
          }
        },
        {
          "name": "Katana:Katana",
          "durationSeconds": 0.03333299979567528,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            }
          }
        }
      ]
    },
    {
      "id": "sword.chaos",
      "runtimeClass": "swordman",
      "form": "chaos",
      "source": {
        "url": "/assets/models/swordman_chaos.glb",
        "sha256": "42e3b80813f90daf42fd59e551fcc361325933aeeccf6d807bb0940cd98e0b47"
      },
      "clips": [
        {
          "name": "Swordman",
          "durationSeconds": 0.03333299979567528,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.03333299979567528
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.03333299979567528
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "idle__Sword_Stand",
          "durationSeconds": 0.9666569828987122,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Sword_Idle01",
          "durationSeconds": 1.9999799728393555,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.9999799728393555
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.9999799728393555
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Sword_Idle02",
          "durationSeconds": 1.233320951461792,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.233320951461792
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.233320951461792
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "walk__Sword_MoveForward",
          "durationSeconds": 0.6333270072937012,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Sword_MoveForwardLeft",
          "durationSeconds": 0.6333270072937012,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Sword_MoveForwardRight",
          "durationSeconds": 0.6333270072937012,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Sword_MoveLeft",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Sword_MoveRight",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Sword_MoveBackward",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Sword_MoveBackwardLeft",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Sword_MoveBackwardRight",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Sword_TurnLeft",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Sword_TurnRight",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "jump__Jump",
          "durationSeconds": 0.7999919652938843,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7999919652938843
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7999919652938843
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Landing",
          "durationSeconds": 0.7999919652938843,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7999919652938843
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7999919652938843
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "golpe1__Swing_1",
          "durationSeconds": 0.9999899864196777,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122,
                0.9999899864196777
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.8666579723358154,
                0.899990975856781,
                0.9333239793777466,
                0.9999899864196777
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "golpe2__Swing_2",
          "durationSeconds": 1.0666559934616089,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.033323049545288,
                1.0666559934616089
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.09999899566173553,
                0.1333319991827011,
                0.9333239793777466,
                0.9666569828987122,
                0.9999899864196777,
                1.0666559934616089
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612,
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "golpe3__Swing_3",
          "durationSeconds": 1.3333200216293335,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.2999869585037231,
                1.3333200216293335
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.09999899566173553,
                0.1333319991827011,
                1.1999880075454712,
                1.233320951461792,
                1.2666540145874023,
                1.3333200216293335
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612,
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "cargar__Swing_Draw",
          "durationSeconds": 0.6666600108146667,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6666600108146667
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6666600108146667
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "mantener__Swing_Standby",
          "durationSeconds": 0.9666569828987122,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "soltar__Swing_Shoot",
          "durationSeconds": 1.69998300075531,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.6666499376296997,
                1.69998300075531
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.533318042755127,
                1.5666509866714478,
                1.5999839305877686,
                1.69998300075531
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Swing_Invincible",
          "durationSeconds": 1.7666490077972412,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.7333159446716309,
                1.7666490077972412
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.5999839305877686,
                1.633316993713379,
                1.6666499376296997,
                1.7666490077972412
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Struck_Left",
          "durationSeconds": 0.36666300892829895,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.36666300892829895
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.36666300892829895
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Struck_Right",
          "durationSeconds": 0.36666300892829895,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.36666300892829895
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.36666300892829895
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Struck_StabFront",
          "durationSeconds": 0.36666300892829895,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.36666300892829895
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.36666300892829895
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Struck_StabBack",
          "durationSeconds": 0.36666300892829895,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.36666300892829895
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.36666300892829895
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Struck_UpSlide",
          "durationSeconds": 0.36666300892829895,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.36666300892829895
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.36666300892829895
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Struck_DownSlide",
          "durationSeconds": 0.36666300892829895,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.36666300892829895
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.36666300892829895
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Struck_Range",
          "durationSeconds": 0.36666300892829895,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.36666300892829895
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.36666300892829895
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "cubrir__Guard",
          "durationSeconds": 0.9666569828987122,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "cubrirmov__Guard",
          "durationSeconds": 0.9666569828987122,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Struck_Guard",
          "durationSeconds": 0.19999799132347107,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.19999799132347107
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.19999799132347107
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "FallDown",
          "durationSeconds": 0.7999919652938843,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7999919652938843
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7999919652938843
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Die",
          "durationSeconds": 2.3999760150909424,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.3999760150909424
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.3999760150909424
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Win",
          "durationSeconds": 1.3333200216293335,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3333200216293335
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3333200216293335
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Win_Idle",
          "durationSeconds": 1.3333200216293335,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3333200216293335
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3333200216293335
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Lost",
          "durationSeconds": 1.4666520357131958,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4666520357131958
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4666520357131958
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Lost_Idle",
          "durationSeconds": 1.3333200216293335,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3333200216293335
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3333200216293335
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "golpeaire__Swing_Jumping",
          "durationSeconds": 1.1666549444198608,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.13332200050354,
                1.1666549444198608
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.033323049545288,
                1.0666559934616089,
                1.1666549444198608
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Sword:Sword",
          "durationSeconds": 0.03333299979567528,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            }
          }
        }
      ]
    },
    {
      "id": "battlebow.chaos",
      "runtimeClass": "archer",
      "form": "chaos",
      "source": {
        "url": "/assets/models/archer_chaos.glb",
        "sha256": "ecff4cf7aa1de7cab4580f49b17550c79e84a504e51f41c2e4bfe1c679d8e54e"
      },
      "clips": [
        {
          "name": "Battlebow",
          "durationSeconds": 0.03333299979567528,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.03333299979567528
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.03333299979567528
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Bow_Stand",
          "durationSeconds": 0.9666569828987122,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Bow_Idle01",
          "durationSeconds": 1.69998300075531,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.69998300075531
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.69998300075531
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Bow_Idle02",
          "durationSeconds": 1.4666520357131958,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4666520357131958
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4666520357131958
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Bow_MoveForward",
          "durationSeconds": 0.6333270072937012,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Bow_MoveForwardLeft",
          "durationSeconds": 0.6333270072937012,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Bow_MoveForwardRight",
          "durationSeconds": 0.6333270072937012,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Bow_MoveLeft",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Bow_MoveRight",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Bow_MoveBackward",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Bow_MoveBackwardLeft",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Bow_MoveBackwardRight",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Bow_TurnLeft",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Bow_TurnRight",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Bow_Jump",
          "durationSeconds": 0.7999919652938843,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7999919652938843
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7999919652938843
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Bow_Landing",
          "durationSeconds": 0.6666600108146667,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6666600108146667
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6666600108146667
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "cargar__Range_Draw",
          "durationSeconds": 0.23333099484443665,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.23333099484443665
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.23333099484443665
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "mantener__Range_Standby",
          "durationSeconds": 0.9666569828987122,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "soltar__Range_Shoot",
          "durationSeconds": 0.2666639983654022,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.2666639983654022
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.2666639983654022
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Range_Draw_R",
          "durationSeconds": 0.9666569828987122,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Range_Standby_R",
          "durationSeconds": 0.9666569828987122,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Range_Shoot_R",
          "durationSeconds": 0.4333289861679077,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.4333289861679077
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.4333289861679077
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Swing_Invincible",
          "durationSeconds": 1.2666540145874023,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.233320951461792,
                1.2666540145874023
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.13332200050354,
                1.1666549444198608,
                1.1999880075454712,
                1.2666540145874023
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Bow_Struck_Left",
          "durationSeconds": 0.36666300892829895,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.36666300892829895
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.36666300892829895
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Bow_Struck_Right",
          "durationSeconds": 0.36666300892829895,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.36666300892829895
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.36666300892829895
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Bow_Struck_StabFront",
          "durationSeconds": 0.36666300892829895,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.36666300892829895
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.36666300892829895
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Bow_Struck_StabBack",
          "durationSeconds": 0.36666300892829895,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.36666300892829895
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.36666300892829895
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Bow_Struck_UpSlide",
          "durationSeconds": 0.36666300892829895,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.36666300892829895
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.36666300892829895
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Bow_Struck_DownSlide",
          "durationSeconds": 0.36666300892829895,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.36666300892829895
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.36666300892829895
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Bow_Struck_Range",
          "durationSeconds": 0.36666300892829895,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.36666300892829895
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.36666300892829895
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "cubrir__Guard",
          "durationSeconds": 0.9666569828987122,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "cubrirmov__Guard",
          "durationSeconds": 0.9666569828987122,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Struck_Guard",
          "durationSeconds": 0.3333300054073334,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.3333300054073334
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.3333300054073334
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Bow_FallDown",
          "durationSeconds": 0.6666600108146667,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6666600108146667
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6666600108146667
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Bow_Die",
          "durationSeconds": 2.5999739170074463,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.5999739170074463
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.5999739170074463
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Win",
          "durationSeconds": 1.3333200216293335,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3333200216293335
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3333200216293335
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Win_Idle",
          "durationSeconds": 1.3333200216293335,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3333200216293335
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3333200216293335
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Lost",
          "durationSeconds": 1.4666520357131958,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4666520357131958
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4666520357131958
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Lost_Idle",
          "durationSeconds": 1.3333200216293335,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3333200216293335
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3333200216293335
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "golpeaire__Swing_Jumping",
          "durationSeconds": 1.1666549444198608,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.13332200050354,
                1.1666549444198608
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.033323049545288,
                1.0666559934616089,
                1.1666549444198608
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Hair_Ponytail:Hair_Ponytail",
          "durationSeconds": 0.03333299979567528,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            }
          }
        },
        {
          "name": "Bow:Bow",
          "durationSeconds": 0.03333299979567528,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            }
          }
        },
        {
          "name": "Bow:Range_Draw",
          "durationSeconds": 0.23333099484443665,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            }
          }
        },
        {
          "name": "Bow:Range_Shoot",
          "durationSeconds": 0.2666639983654022,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            }
          }
        },
        {
          "name": "Bow:Swing_Invincible",
          "durationSeconds": 1.2666540145874023,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            }
          }
        },
        {
          "name": "Bow:Range_Draw_R",
          "durationSeconds": 0.9666569828987122,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            }
          }
        },
        {
          "name": "Bow:Range_Shoot_R",
          "durationSeconds": 0.4333289861679077,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            }
          }
        },
        {
          "name": "Bow:Swing_Jumping",
          "durationSeconds": 1.1666549444198608,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            }
          }
        }
      ]
    },
    {
      "id": "blacksmith.chaos",
      "runtimeClass": "blacksmith",
      "form": "chaos",
      "source": {
        "url": "/assets/models/blacksmith_chaos.glb",
        "sha256": "44d054bad842fe39bc85107875f3ab2fcf249cf58a1cc042d0db26179c7c1671"
      },
      "clips": [
        {
          "name": "Blacksmith",
          "durationSeconds": 0.03333299979567528,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.03333299979567528
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.03333299979567528
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "idle__Maul_Stand",
          "durationSeconds": 0.9666569828987122,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Maul_Idle01",
          "durationSeconds": 1.1666549444198608,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.1666549444198608
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.1666549444198608
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Maul_Idle02",
          "durationSeconds": 1.69998300075531,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.69998300075531
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.69998300075531
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "walk__Maul_MoveForward",
          "durationSeconds": 0.6333270072937012,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Maul_MoveForwardLeft",
          "durationSeconds": 0.6333270072937012,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Maul_MoveForwardRight",
          "durationSeconds": 0.6333270072937012,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Maul_MoveLeft",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Maul_MoveRight",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Maul_MoveBackward",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Maul_MoveBackwardLeft",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Maul_MoveBackwardRight",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Maul_TurnLeft",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Maul_TurnRight",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "jump__Maul_Jump",
          "durationSeconds": 0.9666569828987122,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Maul_Landing",
          "durationSeconds": 0.6666600108146667,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6666600108146667
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6666600108146667
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "golpe1__Swing_1",
          "durationSeconds": 1.0666559934616089,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.033323049545288,
                1.0666559934616089
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9333239793777466,
                0.9666569828987122,
                0.9999899864196777,
                1.0666559934616089
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "golpe2__Swing_2",
          "durationSeconds": 0.9999899864196777,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122,
                0.9999899864196777
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.09999899566173553,
                0.1333319991827011,
                0.8666579723358154,
                0.899990975856781,
                0.9333239793777466,
                0.9999899864196777
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612,
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Swing_3",
          "durationSeconds": 1.4333189725875854,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3999860286712646,
                1.4333189725875854
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.09999899566173553,
                0.1333319991827011,
                1.2999869585037231,
                1.3333200216293335,
                1.4333189725875854
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612,
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "cargar__Swing_Draw",
          "durationSeconds": 0.5999940037727356,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.5999940037727356
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.5999940037727356
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "mantener__Swing_Standby",
          "durationSeconds": 0.9666569828987122,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "soltar__Swing_Shoot",
          "durationSeconds": 1.1999880075454712,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.1666549444198608,
                1.1999880075454712
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.0666559934616089,
                1.0999889373779297,
                1.13332200050354,
                1.1999880075454712
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Swing_Invincible",
          "durationSeconds": 2.2333109378814697,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.1999778747558594,
                2.2333109378814697
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.8666479587554932,
                1.8999810218811035,
                1.9333139657974243,
                2.2333109378814697
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Maul_Struck_Left",
          "durationSeconds": 0.36666300892829895,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.36666300892829895
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.36666300892829895
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Maul_Struck_Right",
          "durationSeconds": 0.36666300892829895,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.36666300892829895
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.36666300892829895
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Maul_Struck_StabFront",
          "durationSeconds": 0.36666300892829895,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.36666300892829895
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.36666300892829895
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Maul_Struck_StabBack",
          "durationSeconds": 0.36666300892829895,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.36666300892829895
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.36666300892829895
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Maul_Struck_UpSlide",
          "durationSeconds": 0.36666300892829895,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.36666300892829895
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.36666300892829895
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Maul_Struck_DownSlide",
          "durationSeconds": 0.36666300892829895,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.36666300892829895
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.36666300892829895
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Maul_Struck_Range",
          "durationSeconds": 0.36666300892829895,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.36666300892829895
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.36666300892829895
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "cubrir__Guard",
          "durationSeconds": 0.9666569828987122,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Struck_Guard",
          "durationSeconds": 0.3333300054073334,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.3333300054073334
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.3333300054073334
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Maul_FallDown",
          "durationSeconds": 0.6666600108146667,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6666600108146667
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6666600108146667
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Win",
          "durationSeconds": 1.3333200216293335,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3333200216293335
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3333200216293335
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Win_Idle",
          "durationSeconds": 1.3333200216293335,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3333200216293335
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3333200216293335
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Lost",
          "durationSeconds": 1.3333200216293335,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3333200216293335
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3333200216293335
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Lost_Idle",
          "durationSeconds": 1.3333200216293335,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3333200216293335
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3333200216293335
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Maul_Die",
          "durationSeconds": 2.466641902923584,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.466641902923584
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.466641902923584
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "golpeaire__Swing_Jumping",
          "durationSeconds": 1.1666549444198608,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.13332200050354,
                1.1666549444198608
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.033323049545288,
                1.0666559934616089,
                1.1666549444198608
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Maul:Maul",
          "durationSeconds": 0.03333299979567528,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            }
          }
        },
        {
          "name": "Maul:Swing_1",
          "durationSeconds": 1.0666559934616089,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            }
          }
        },
        {
          "name": "Maul:Swing_2",
          "durationSeconds": 1.0666559934616089,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            }
          }
        },
        {
          "name": "Maul:Swing_3",
          "durationSeconds": 1.13332200050354,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            }
          }
        },
        {
          "name": "Maul:Swing_Shoot",
          "durationSeconds": 1.1999880075454712,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            }
          }
        },
        {
          "name": "Maul:Swing_Invincible",
          "durationSeconds": 2.2333109378814697,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            }
          }
        }
      ]
    },
    {
      "id": "mage.chaos",
      "runtimeClass": "mage",
      "form": "chaos",
      "source": {
        "url": "/assets/models/mage_chaos.glb",
        "sha256": "6186491be9fcca0eb1b43f18db74416441cc4ca4a3b9e6bc7c1d5609c6eac428"
      },
      "clips": [
        {
          "name": "Mage",
          "durationSeconds": 0.03333299979567528,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.03333299979567528
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.03333299979567528
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "idle__Wand_Stand",
          "durationSeconds": 1.1999880075454712,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.1999880075454712
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.1999880075454712
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Wand_Idle01",
          "durationSeconds": 2.566641092300415,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.566641092300415
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.566641092300415
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Wand_Idle02",
          "durationSeconds": 1.8333150148391724,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.8333150148391724
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.8333150148391724
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "walk__Wand_MoveForward",
          "durationSeconds": 0.6333270072937012,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Wand_MoveForwardLeft",
          "durationSeconds": 0.6333270072937012,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Wand_MoveForwardRight",
          "durationSeconds": 0.6333270072937012,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Wand_MoveLeft",
          "durationSeconds": 0.6333270072937012,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Wand_MoveRight",
          "durationSeconds": 0.6333270072937012,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Wand_MoveBackward",
          "durationSeconds": 0.6333270072937012,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Wand_MoveBackwardLeft",
          "durationSeconds": 0.6333270072937012,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Wand_MoveBackwardRight",
          "durationSeconds": 0.6333270072937012,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Wand_TurnLeft",
          "durationSeconds": 0.6333270072937012,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Wand_TurnRight",
          "durationSeconds": 0.6333270072937012,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "golpe2__Swing_1",
          "durationSeconds": 1.9999799728393555,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.9666470289230347,
                1.9999799728393555
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.8666479587554932,
                1.8999810218811035,
                1.9333139657974243,
                1.9999799728393555
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Range_Draw_R",
          "durationSeconds": 0.39999598264694214,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.39999598264694214
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.39999598264694214
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Range_Standby_R",
          "durationSeconds": 1.2999869585037231,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.2999869585037231
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.2999869585037231
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Range_Shoot_R",
          "durationSeconds": 0.9666569828987122,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9333239793777466,
                0.9666569828987122
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Swing_Invincible",
          "durationSeconds": 1.9999799728393555,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.9666470289230347,
                1.9999799728393555
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.8333150148391724,
                1.8666479587554932,
                1.9999799728393555
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Wand_Struck_Left",
          "durationSeconds": 0.36666300892829895,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.36666300892829895
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.36666300892829895
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Wand_Struck_Right",
          "durationSeconds": 0.36666300892829895,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.36666300892829895
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.36666300892829895
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Wand_Struck_StabFront",
          "durationSeconds": 0.36666300892829895,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.36666300892829895
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.36666300892829895
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Wand_Struck_StabBack",
          "durationSeconds": 0.36666300892829895,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.36666300892829895
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.36666300892829895
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Wand_Struck_UpSlide",
          "durationSeconds": 0.36666300892829895,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.36666300892829895
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.36666300892829895
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Wand_Struck_DownSlide",
          "durationSeconds": 0.36666300892829895,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.36666300892829895
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.36666300892829895
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Wand_Struck_Range",
          "durationSeconds": 0.36666300892829895,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.36666300892829895
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.36666300892829895
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Wand_FallDown",
          "durationSeconds": 0.6333270072937012,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "cubrir__Guard",
          "durationSeconds": 1.2999869585037231,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.2999869585037231
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.2999869585037231
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "cubrirmov__Guard",
          "durationSeconds": 1.2999869585037231,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.2999869585037231
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.2999869585037231
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Struck_Guard",
          "durationSeconds": 0.3333300054073334,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.3333300054073334
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.3333300054073334
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Wand_Die",
          "durationSeconds": 2.4999749660491943,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.4999749660491943
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.4999749660491943
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Win",
          "durationSeconds": 1.2999869585037231,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.2999869585037231
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.2999869585037231
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Win_Idle",
          "durationSeconds": 1.3333200216293335,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3333200216293335
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3333200216293335
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Lost",
          "durationSeconds": 1.4666520357131958,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4666520357131958
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4666520357131958
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Lost_Idle",
          "durationSeconds": 1.4666520357131958,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4666520357131958
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4666520357131958
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "jump__Wand_Jump",
          "durationSeconds": 0.7999919652938843,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7999919652938843
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7999919652938843
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Wand_Landing",
          "durationSeconds": 0.6333270072937012,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "golpeaire__Swing_Jumping",
          "durationSeconds": 1.1666549444198608,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.13332200050354,
                1.1666549444198608
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.033323049545288,
                1.0666559934616089,
                1.1666549444198608
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Wand:Wand",
          "durationSeconds": 0.03333299979567528,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            }
          }
        }
      ]
    },
    {
      "id": "ninja.chaos",
      "runtimeClass": "ninja",
      "form": "chaos",
      "source": {
        "url": "/assets/models/ninja_chaos.glb",
        "sha256": "f376a567ba2f847d9540b587b32fda41cd5855c9f767ae7d8e7a4e013ce4be41"
      },
      "clips": [
        {
          "name": "Ninja",
          "durationSeconds": 0.03333299979567528,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.03333299979567528
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.03333299979567528
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "idle__Katana_Stand",
          "durationSeconds": 0.9666569828987122,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Katana_Idle01",
          "durationSeconds": 1.9666470289230347,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.9666470289230347
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.9666470289230347
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Katana_Idle02",
          "durationSeconds": 1.9666470289230347,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.9666470289230347
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.9666470289230347
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "walk__Katana_MoveForward",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Katana_MoveForwardLeft",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Katana_MoveForwardRight",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Katana_MoveLeft",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Katana_MoveRight",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Katana_MoveBackward",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Katana_MoveBackwardLeft",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Katana_MoveBackwardRight",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Katana_TurnLeft",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Katana_TurnRight",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "jump__Jump",
          "durationSeconds": 0.7999919652938843,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7999919652938843
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7999919652938843
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Landing",
          "durationSeconds": 0.7999919652938843,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7999919652938843
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7999919652938843
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "golpe1__Swing_1",
          "durationSeconds": 0.7666590213775635,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7333260178565979,
                0.7666590213775635
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6333270072937012,
                0.6666600108146667,
                0.7666590213775635
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "golpe2__Swing_2",
          "durationSeconds": 0.8333249688148499,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7999919652938843,
                0.8333249688148499
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.6999930143356323,
                0.7333260178565979,
                0.8333249688148499
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "golpe3__Swing_3",
          "durationSeconds": 1.0999889373779297,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.0666559934616089,
                1.0999889373779297
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122,
                0.9999899864196777,
                1.0999889373779297
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Swing_Draw",
          "durationSeconds": 0.49999499320983887,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.49999499320983887
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Swing_Standby",
          "durationSeconds": 0.9666569828987122,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Swing_Shoot",
          "durationSeconds": 1.633316993713379,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.5999839305877686,
                1.633316993713379
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4999849796295166,
                1.533318042755127,
                1.633316993713379
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Swing_Invincible",
          "durationSeconds": 2.2999770641326904,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.26664400100708,
                2.2999770641326904
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.166645050048828,
                2.1999778747558594,
                2.2999770641326904
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "golpeaire__Swing_Jumping",
          "durationSeconds": 0.9333239793777466,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.899990975856781,
                0.9333239793777466
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7999919652938843,
                0.8333249688148499,
                0.8666579723358154,
                0.9333239793777466
              ],
              "values": [
                0.10000000149011612,
                0.10000000149011612,
                -0.09875000268220901,
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Struck_Left",
          "durationSeconds": 0.36666300892829895,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.36666300892829895
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.36666300892829895
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Struck_Right",
          "durationSeconds": 0.36666300892829895,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.36666300892829895
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.36666300892829895
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Struck_StabFront",
          "durationSeconds": 0.36666300892829895,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.36666300892829895
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.36666300892829895
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Struck_StabBack",
          "durationSeconds": 0.36666300892829895,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.36666300892829895
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.36666300892829895
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Struck_UpSlide",
          "durationSeconds": 0.36666300892829895,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.36666300892829895
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.36666300892829895
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Struck_DownSlide",
          "durationSeconds": 0.36666300892829895,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.36666300892829895
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.36666300892829895
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Struck_Range",
          "durationSeconds": 0.36666300892829895,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.36666300892829895
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.36666300892829895
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "FallDown",
          "durationSeconds": 0.7999919652938843,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7999919652938843
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.7999919652938843
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "cubrir__Guard",
          "durationSeconds": 0.9666569828987122,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "cubrirmov__Guard",
          "durationSeconds": 0.9666569828987122,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Struck_Guard",
          "durationSeconds": 0.36666300892829895,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.36666300892829895
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.36666300892829895
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Die",
          "durationSeconds": 2.466641902923584,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.466641902923584
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                2.466641902923584
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Win",
          "durationSeconds": 1.3333200216293335,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3333200216293335
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3333200216293335
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Win_Idle",
          "durationSeconds": 0.9666569828987122,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                0.9666569828987122
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Lost",
          "durationSeconds": 1.4666520357131958,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4666520357131958
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.4666520357131958
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Lost_Idle",
          "durationSeconds": 1.3333200216293335,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3333200216293335
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "LINEAR",
              "times": [
                0,
                1.3333200216293335
              ],
              "values": [
                -0.10000000149011612,
                -0.10000000149011612
              ]
            }
          }
        },
        {
          "name": "Hair_Ponytail:Hair_Ponytail",
          "durationSeconds": 0.03333299979567528,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            }
          }
        },
        {
          "name": "Katana:Katana",
          "durationSeconds": 0.03333299979567528,
          "signals": {
            "TransLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            },
            "RotationLock_Switch": {
              "defaultY": -0.10000000149011612,
              "interpolation": "STEP",
              "times": [],
              "values": []
            }
          }
        }
      ]
    }
  ]
}
`;function H(e,t){if(!Number.isFinite(t))throw TypeError(`Signal time must be finite`);if(e===null)return null;let{times:n,values:r,interpolation:i,defaultY:a}=e;if(!Array.isArray(n)||!Array.isArray(r)||n.length!==r.length||!Number.isFinite(a)||![`STEP`,`LINEAR`].includes(i)||!r.every(Number.isFinite)||n.some((e,t)=>!Number.isFinite(e)||e<0||t>0&&e<=n[t-1]))throw TypeError(`Invalid movement signal track`);if(!n.length)return a;if(t<=n[0])return r[0];if(t>=n.at(-1))return r.at(-1);let o=0,s=n.length-1;for(;s-o>1;){let e=o+s>>1;n[e]<=t?o=e:s=e}if(i===`STEP`)return r[o];if(i!==`LINEAR`)throw TypeError(`Unsupported movement signal interpolation`);let c=(t-n[o])/(n[s]-n[o]);return r[o]*(1-c)+r[s]*c}function Oe(e){let t=JSON.parse(e),n=new Map(t.variants.map(e=>[`${e.runtimeClass}:${e.form}`,new Map(e.clips.map(e=>[e.name,e]))]));return Object.freeze({variantCount:n.size,completeMovementAuthority:!1,source(e,n){let r=t.variants.find(t=>t.runtimeClass===e&&t.form===n);return r?{...r.source}:null},sample({classKey:e,form:r,clip:i,timeSeconds:a}){let o=n.get(`${e}:${r}`)?.get(i);if(!o)throw TypeError(`Unknown movement signal character/form/clip`);if(!Number.isFinite(a)||a<0)throw TypeError(`Invalid movement signal time`);let s=Math.min(a,o.durationSeconds),c=H(o.signals.TransLock_Switch,s),l=H(o.signals.RotationLock_Switch,s);return{timeSeconds:s,translationLocked:c===null?null:c>=t.policy.threshold,rotationLocked:l===null?null:l>=t.policy.threshold}}})}var ke=.025;function Ae(e,t,{allowChaos:n=!1}={}){if(typeof n!=`boolean`)throw TypeError(`Invalid movement form binding`);let r=new Map,i=new Map,a=new Map,o=new Map;for(let n of e.attackIds){let s=e.attack(n),c=e.variant(s.variantId),l=`${c.classKey}:${c.form}`;if(o.has(l)&&o.get(l)!==s.variantId)throw TypeError(`Ambiguous movement form identity`);o.set(l,s.variantId);let u=t.source(c.classKey,c.form);if(!u||u.url!==c.model.url||u.sha256!==c.model.sha256)throw Error(`Movement/attack model identity mismatch for ${n}`);let d=new Map;for(let e of s.phases){let n={classKey:c.classKey,form:c.form,clip:e.clipId};t.sample({...n,timeSeconds:0}),d.set(e.phase,n)}r.set(n,d),a.set(n,new Map(s.phases.map(e=>[e.phase,e.durationSeconds])));let f=[`swordman`,`blacksmith`,`ninja`].includes(c.classKey),p=s.category===`grip`&&f?be[c.classKey]?.[s.key]:null;if(s.category===`grip`&&(c.form!==`standard`||f&&!p))throw TypeError(`Unknown grip movement contract`);i.set(n,{classKey:c.classKey,form:c.form,category:s.category,grip:p})}let s=({attackId:e,phase:n,timeSeconds:i})=>{let a=r.get(e)?.get(n);if(!a)throw TypeError(`Unknown attack movement phase`);return t.sample({...a,timeSeconds:i})},c={allowChaos:n,attackCount:r.size,permissionAttackCount:i.size,sample:s,permissionsAtTick({attackId:e,phase:t,phaseStartTick:n,tick:r,dead:o,held:c,recovering:l}){if(![n,r].every(e=>Number.isSafeInteger(e)&&e>=0)||r<n||![o,c,l].every(e=>typeof e==`boolean`))throw TypeError(`Invalid authoritative movement policy state`);let u=i.get(e);if(!u)throw TypeError(`Unknown movement policy attack`);let d=(r-n)*ke,f=a.get(e)?.get(t),p=u.category===`charged-special`&&t===`hold`;if(p&&(!Number.isFinite(f)||f<=0))throw TypeError(`Unresolved original charged hold duration`);let m=p?d%f:d,h=s({attackId:e,phase:t,timeSeconds:m}),g=e=>m>=e[0]*(1/30)&&m<(e[1]+1)*(1/30),_=u.grip?g(u.grip.translationLock):null,v=u.grip?g(u.grip.rotationLock):null,y=[`swordman`,`blacksmith`,`ninja`].includes(u.classKey),b=u.category===`air-melee`?`airSwing`:u.category===`grip`?`grip`:`swing1`;return{movementAllowed:xe({action:b,dead:o,held:c,recovering:l,fighter:y,translationLocked:h.translationLocked,gripTranslationLocked:_}),rotationAllowed:!y||Ce({action:b,held:c,rotationLocked:h.rotationLocked,gripRotationLocked:v}),jumpAllowed:!1,signals:h,gripLocks:u.grip?{translationLocked:_,rotationLocked:v}:null}},permissionsForCombatPlayer({player:e,tick:t,grounded:r,recovering:a}){if(!e||![`standard`,`chaos`].includes(e.form)||e.form===`chaos`&&!n||![`mage`,`archer`,`swordman`,`blacksmith`,`ninja`].includes(e.classKey)||!Number.isFinite(e.health)||typeof e.alive!=`boolean`||!Number.isSafeInteger(t)||t<0||typeof r!=`boolean`||typeof a!=`boolean`)throw TypeError(`Invalid authoritative combat movement state`);if(e.form===`chaos`&&e.variantId!==o.get(`${e.classKey}:chaos`))throw TypeError(`Combat movement form identity mismatch`);let s=!e.alive||e.health<=0||e.fsm?.state===`dead`,l=e.grip?.active===!0&&e.grip.role===`victim`,u=e.fsm?.state===`struck`||e.reactionState!=null&&(e.reactionState.damageState!==0||e.reactionState.attackState!==0);if(s||l||a||u)return{movementAllowed:!1,rotationAllowed:!1,jumpAllowed:!1};let d=e.fsm?.state;if(d===`idle`||d===`guard.active`)return{movementAllowed:d===`idle`||!!V[e.classKey]?.guardMovePct,rotationAllowed:!0,jumpAllowed:d===`idle`&&r};if(d===`missile.lock`||d===`missile.release/recovery`){if(e.classKey!==`mage`)throw TypeError(`Invalid missile movement owner`);return{movementAllowed:!1,rotationAllowed:!0,jumpAllowed:!1}}if(d===`projection`||d===`wind-barrier`||d===`healing-orb`){if(e.classKey!==`mage`)throw TypeError(`Invalid spell movement owner`);if(e.form===`chaos`&&d!==`projection`)throw TypeError(`Unbound Chaos spell movement phase`);return{movementAllowed:!1,rotationAllowed:!0,jumpAllowed:!1}}let f,p,m;if([`melee.startup`,`melee.active`,`melee.authored-tail`].includes(d))f=e.meleeAttack,p=`contact`,m=f?.startedAtTick;else if([`charged.draw`,`charged.hold`,`charged.contact`].includes(d)){if(f=e.chargedMelee,p=d.slice(8),m=f?.phaseStartedAtTick,f?.phase!==p||f.animationRate!==1||e.form!==`standard`)throw TypeError(`Invalid original charged movement phase`)}else if([`range.draw`,`range.hold`,`range.release/recovery`].includes(d))f=e.rangeAttack,p=d===`range.draw`?`draw`:d===`range.hold`?`hold`:`release`,m=p===`draw`?f?.startedAtTick:p===`hold`?f?.holdStartedAtTick:f?.releaseStartedAtTick;else if(d===`grip.attacker`&&e.grip?.active===!0&&e.grip.role===`attacker`)f=e.grip,p=`contact`,m=f.startedAtTick;else throw TypeError(`Unbound authoritative movement phase`);let h=i.get(f?.attackDefinitionId);if(!h||h.classKey!==e.classKey||h.form!==e.form||d.startsWith(`melee.`)&&[`projectile`,`grip`].includes(h.category)||d.startsWith(`range.`)&&h.category!==`projectile`||d.startsWith(`charged.`)&&h.category!==`charged-special`||d===`grip.attacker`&&h.category!==`grip`)throw TypeError(`Combat movement attack identity mismatch`);return c.permissionsAtTick({attackId:f.attackDefinitionId,phase:p,phaseStartTick:m,tick:t,dead:s,held:l,recovering:a})}};return Object.freeze(c)}function je(){return Oe(De)}function Me(){let e=new Map(h.attacks.map(e=>[e.id,e])),t=new Map(h.variants.map(e=>[e.id,e]));return Ae({attackIds:[...e.keys()],attack:t=>e.get(t),variant:e=>t.get(e)},je())}function Ne(e,t){if(typeof t!=`boolean`)throw TypeError(`Scheduled landing requires a native grounded result`);return t&&e!==null&&e.airborneObservedAtTick!==null}function Pe(e,t){let n=C(e,{playerId:e?.player?.playerId,classKey:e?.player?.classKey,tick:e?.tick});return Ne(n.airJump,t)&&(n.airJump=null),n}function Fe({grounded:e,authorization:t,tick:n,inputSequence:r,grantTicks:i}){if(typeof e!=`boolean`||!Number.isSafeInteger(n)||n<0||!Number.isSafeInteger(r)||r<0||!Number.isSafeInteger(i)||i<0||t!==null&&(!t||!Number.isSafeInteger(t.startedAtTick)||t.startedAtTick<0||t.startedAtTick>n||!Number.isSafeInteger(t.inputSequence)||t.inputSequence<0||typeof t.attackConsumed!=`boolean`||t.airborneObservedAtTick!==null&&(!Number.isSafeInteger(t.airborneObservedAtTick)||t.airborneObservedAtTick<t.startedAtTick||t.airborneObservedAtTick>n)))throw TypeError(`Invalid primary jump selection clock or authorization`);let a=t===null?null:n-t.startedAtTick,o=e&&t!==null&&!t.attackConsumed&&t.airborneObservedAtTick===null&&t.inputSequence<r&&a<=i,s=!e||o;return{selectedAir:s,reason:s?t===null?`jump-edge-required`:t.attackConsumed?`standalone-air-consumed`:t.inputSequence>=r?`jump-edge-must-precede-primary`:a>i?`jump-edge-expired`:null:null}}function Ie(e,t){let n=C(e,{playerId:e?.player?.playerId,classKey:e?.player?.classKey,tick:e?.tick});if(t!==null){let e=Le(n.player,n.tick,t);if(e){if(n.airJump&&e.inputSequence<=n.airJump.inputSequence)throw TypeError(`Scheduled jump reuses an authorization identity`);n.airJump=e}}return n}function Le(t,n,r){let i=e(r?.command);if(!Number.isSafeInteger(n)||n<2||n%2!=0||typeof r.jumped!=`boolean`||r.jumped&&!i.input.jump||![`x`,`y`,`z`].every(e=>Number.isFinite(r.launchPosition?.[e])))throw TypeError(`Invalid scheduled native jump result`);return!r.jumped||!t.alive||t.fsm.state!==`idle`||t.grip?.active===!0?null:{playerId:t.playerId,inputSequence:(i.sequence-1)*9+1,startedAtTick:n-2,launchPosition:Object.fromEntries([`x`,`y`,`z`].map(e=>[e,r.launchPosition[e]])),airborneObservedAtTick:n,attackConsumed:!1,attackId:null}}var U=e=>({accepted:!0,duplicate:!1,outcome:`receipt-only`,reason:e}),W=(e,t,n)=>({accepted:!1,duplicate:!1,code:e,message:t,...n===void 0?{}:{details:n}}),G=e=>C(e,{playerId:e?.player?.playerId,classKey:e?.player?.classKey,tick:e?.tick}),K=(e,t)=>e&&t&&Object.keys(e).length===Object.keys(t).length&&Object.entries(t).every(([t,n])=>{let r=e[t];return r&&Object.keys(r).length===Object.keys(n).length&&Object.entries(n).every(([e,t])=>r[e]===t)});function Re(e,{onGripInput:t=null,onProjectionInput:n=null,onHealingOrbInput:i=null,onChargedInput:a=null}={}){let o=L(`melee`,e),s=[`2.0.0-overlay.9`].includes(o.meleeTimings.sources.mechanics.artifactVersion),c=o.meleeTimings,l=o.meleeControls;if(!K(e,c.sources)||!K(e,l?.sources))throw TypeError(`Melee prediction catalog differs from authoritative sources`);let u=new Map(c.attacks.map(e=>[e.id,e])),d=new Map(o.variants.map(e=>[e.id,e])),f=new Map(l.definitions.map(e=>[e.id,e])),h=new Map(l.branches.map(e=>[`${e.sourceAttackId}:${e.command}`,e])),v=(e,t)=>{let n=u.get(t),r=d.get(n?.variantId);if(!n||r?.classKey!==e.classKey||r.form!==e.form)throw TypeError(`Melee prediction attack does not belong to this player`);return n},C=(e,t)=>{let n=f.get(e),r=h.get(`${e}:${t}`);if(!n||!r)throw TypeError(`Invalid combo prediction definition or command`);return{definition:n,branch:r}},w=(e,t,n)=>{let{definition:r,branch:i}=C(e,t);return Object.freeze(S(r,i,t,n))},E=(e,t,n,r)=>Object.freeze(b(w(e,t,r),n)),D=e=>{let{player:t,meleeControl:{combo:n},tick:r}=e;if(!n)return null;v(t,n.activeAttackDefinitionId);for(let e=0;e<n.commandPath.length;e++){let{branch:t}=C(n.definitionPath[e],n.commandPath[e]);if(!t.available||t.route?.id!==n.routePath[e]||t.targetAttackId!==n.definitionPath[e+1])throw TypeError(`Invalid catalog route in predicted combo path`)}let i=n.queuedLink;if(i){let{branch:e}=C(i.sourceAttackDefinitionId,i.command),n=E(i.sourceAttackDefinitionId,i.command,`pressed`,i.acceptedElapsedTicks);if(!n.accepted||n.transitionMode!==`buffered-key-falling-edge`||e.route?.id!==i.routeId||e.targetAttackId!==i.targetAttackDefinitionId||i.dueTick!==t.meleeAttack.startedAtTick+n.transitionElapsedTick||i.acceptedAtTick>r)throw TypeError(`Invalid catalog window in predicted combo queue`)}return n},O=(e,t,n,r,i=null)=>{let{player:a,tick:o,meleeControl:s}=e,c=`${a.playerId}:${o}:${r??`queued`}:${t.key}`,l=`predicted-melee:${c}`,u=`predicted-sweep:${c}`;if(u.length>256)throw TypeError(`Predicted melee identity exceeds its control bound`);let d=i?D(e):null;if(i){if(!d||d.definitionPath.length>17)throw TypeError(`Predicted melee combo exceeds its link limit`);m(a,`idle`,o,{reason:`melee-cancelled:combo-link-transition`})}return s.comboEnabled&&f.has(t.id)?s.combo=x(d,{comboInstanceId:`predicted-combo:${c}`,attackerId:a.playerId,attackId:l,attackDefinitionId:t.id,sweepId:u,executionPose:n,route:i}):s.combo=null,te(a,{attackDefinitionId:t.id,attackId:l,sweepId:u,lastFrame:t.lastFrame,executionPose:n},o,i?`standard-combo-link-started`:t.category===`air-melee`?`standard-air-melee-started`:t.key===`Swing_Invincible`?`standard-grip-fallback-melee-started`:`standard-swing-1-started`),{accepted:!0,duplicate:!1,outcome:i?`combo-link-predicted`:`melee-start-predicted`,attackDefinitionId:t.id}},A=(e,t)=>{let n=e.combatPolicy,{player:r,tick:i,meleeControl:a}=n,o=t.command;if(t.phase===`released`)return r.inputHeld[o]=!1,U(`melee-release-does-not-prove-native-cancellation`);let s=v(r,r.meleeAttack.attackDefinitionId);if(s.category===`air-melee`||s.key===`Swing_Invincible`)return r.inputHeld[o]=!0,W(`FSM_MELEE_START_BLOCKED`,`Standard primary melee cannot start from ${r.fsm.state}.`,{state:r.fsm.state,reason:s.category===`air-melee`?`standalone-air-active`:`standalone-grip-fallback-active`});if(!a.comboEnabled||!a.combo)return W(`FSM_MELEE_START_BLOCKED`,`Standard combo control cannot link from ${r.fsm.state} without its factory capability.`,{state:r.fsm.state,reason:`combo-control-not-enabled`});if(r.inputHeld[o])return W(`MELEE_COMBO_DUPLICATE_PRESS`,`The combo command is already held.`);let c=D(n);if(c.queuedLink)return W(`MELEE_COMBO_QUEUE_FULL`,`The one-entry combo queue is already occupied.`);let l=E(c.activeAttackDefinitionId,o,`pressed`,i-r.meleeAttack.startedAtTick);if(!l.accepted)return W(`MELEE_COMBO_LINK_REJECTED`,`The combo catalog rejected this command at the current exact tick.`,{reason:l.reason});let u=C(c.activeAttackDefinitionId,o).branch.route;if(l.transitionMode===`immediate-same-tick`){let e=O(n,v(r,u.targetAttackId),c.rootExecutionPose,t.inputSequence,u);return r.inputHeld[o]=!0,e}return ee(c,r,i,u,l),{accepted:!0,duplicate:!1,outcome:`combo-link-buffered`}},j=(e,t)=>{let n=e.combatPolicy,{player:r,tick:i}=n;if(T(r))return A(e,t);if(t.command!==`primary`)return t.phase===`released`&&(r.inputHeld.secondary=!1),r.classKey===`mage`&&t.phase===`pressed`?{special:`healing-orb`}:U(`secondary-without-active-standard-melee`);let a=r.inputHeld.primary;if(r.inputHeld.primary=t.phase===`pressed`,t.phase===`released`)return U(`melee-release-without-active-swing`);if(a)return U(`melee-press-while-held`);if(!r.alive||r.fsm.state===`dead`)return W(`PLAYER_DEAD`,`A dead player cannot start Standard primary melee.`);if(r.fsm.state!==`idle`){let e=`Standard primary melee cannot start from ${r.fsm.state}.`;return r.fsm.lastRejectedTransition={tick:i,from:r.fsm.state,to:`melee.startup`,code:`FSM_MELEE_START_BLOCKED`,reason:e},W(`FSM_MELEE_START_BLOCKED`,e,{state:r.fsm.state})}let{selectedAir:o,reason:s}=Fe({grounded:e.grounded,authorization:n.airJump,tick:i,inputSequence:t.inputSequence,grantTicks:40}),c=r.forwardCommand.armedUntilTick!==null&&i<r.forwardCommand.armedUntilTick;if(o&&s!==null)return W(`FSM_MELEE_START_BLOCKED`,`Swing_Jumping requires one recent unconsumed grounded jump edge.`,{state:r.fsm.state,reason:s});if(!o&&c&&r.classKey===`mage`)return{special:`projection`};let l=v(r,`${r.variantId}.${o?`Swing_Jumping`:c?`Stab`:`Swing_1`}`),u={position:{x:e.x,y:e.y,z:e.z},yaw:e.rotationY,...o?{airMotion:{launchY:n.airJump.launchPosition.y,startedAtTick:n.airJump.startedAtTick,minimumPlayerSteps:1,landedAtTick:null,landingY:null}}:{}},d=O(n,l,u,t.inputSequence);return o?(e.grounded||(n.airJump.airborneObservedAtTick??=i),n.airJump.attackConsumed=!0,n.airJump.attackId=r.meleeAttack.attackId):n.airJump=null,c&&!o&&(r.forwardCommand.armedUntilTick=null),d},M=(e,t)=>{if(!s)return null;let n=e.combatPolicy,{player:r,tick:i}=n,a=g[r.classKey];if(!a||r.form!==`standard`||r.weaponSlot!==1||t.command!==`secondary`||t.phase!==`pressed`||r.forwardCommand.armedUntilTick===null||i>=r.forwardCommand.armedUntilTick)return null;let o=r.inputHeld.secondary;if(r.inputHeld.secondary=!0,o)return U(`secondary-forward-press-while-held`);if(!r.alive)return W(`PLAYER_DEAD`,`A dead player cannot start secondary forward melee.`);if(r.fsm.state!==`idle`)return W(`FSM_MELEE_START_BLOCKED`,`Secondary forward melee requires its idle action owner.`);if(!e.grounded)return W(`MELEE_PLAYER_AIRBORNE`,`Secondary forward melee requires trusted ground support.`);let c=O(n,v(r,a.attackDefinitionId),{position:{x:e.x,y:e.y,z:e.z},yaw:e.rotationY},t.inputSequence);return r.meleeAttack.sourceInputSequence=t.inputSequence,r.forwardCommand.armedUntilTick=null,n.airJump=null,c},N={attackIds:Object.freeze([...u.keys()]),classifyElapsedTick:w,evaluateInput:E,sampleTick(e,t,n){let r=u.get(e);if(!r||!Number.isSafeInteger(t)||t<0||!Number.isSafeInteger(n)||n<t)throw TypeError(`Invalid melee prediction identity or combat clock`);let i=Math.floor((n-t)*.025*r.frameRate+1e-12),a=g[d.get(r.variantId)?.classKey],o=i>r.lastFrame||s&&a?.attackDefinitionId===r.id&&n-t>=a.durationTicks,[c,l]=o?[`complete`,null]:r.frames[i];return Object.freeze({attackId:e,variantId:r.variantId,frame:i,lastFrame:r.lastFrame,complete:o,classification:c,activeWindowIndex:l,activeWindowInclusive:l===null?null:Object.freeze([...r.windows[l]])})},advancePhase(e,{grounded:t}={}){let n=G(e),r=n.player;if(!T(r))return n;let i=v(r,r.meleeAttack.attackDefinitionId),a=D(n);if(i.category!==`air-melee`){if(typeof t!=`boolean`)throw TypeError(`Ground melee prediction requires its native grounded result`);if(!t)return m(r,`idle`,n.tick,{reason:`melee-cancelled:melee_player_airborne`}),n.meleeControl.combo=null,n}if(n.meleeControl.comboEnabled&&f.has(i.id)&&!a)throw TypeError(`Melee prediction requires its player-owned combo carry`);if(a?.queuedLink&&n.tick>=a.queuedLink.dueTick){let e=C(a.queuedLink.sourceAttackDefinitionId,a.queuedLink.command).branch.route;return O(n,v(r,e.targetAttackId),a.rootExecutionPose,null,e),n}let o=N.sampleTick(i.id,r.meleeAttack.startedAtTick,e.tick);if(o.complete)m(r,`idle`,e.tick,{reason:`standard-swing-1-authored-tail-complete`}),n.meleeControl.combo=null;else{if(o.classification===`gap`&&i.key!==`Stab`)throw TypeError(`Melee gap requires its combat owner`);r.meleeAttack.currentFrame=o.frame,r.meleeAttack.lastProcessedFrame=o.frame,p(r,e.tick,o.classification===`gap`?`active`:o.classification)}return n},admitGripFallback({state:e,reason:t,inputSequence:n}){let i=r(e);i.combatPolicy=G(i.combatPolicy);let{player:a,tick:o}=i.combatPolicy;if(a.classKey===`mage`)throw TypeError(`Mage fallback belongs to its Wind control owner`);if(![`no-eligible-target`,`attacker-state-ineligible`].includes(t))throw TypeError(`Unknown grip fallback reason`);let s=null;return P(a,i.grounded)?(I(a)&&k(i.combatPolicy,`grip-fallback`),F(a)&&(m(a,`idle`,o,{reason:`melee-cancelled:grip-fallback`}),i.combatPolicy.meleeControl.combo=null),s=O(i.combatPolicy,v(a,`${a.variantId}.Swing_Invincible`),{position:{x:i.x,y:i.y,z:i.z},yaw:i.rotationY},n)):F(a)?(m(a,`idle`,o,{reason:`melee-cancelled:grip-fallback`}),i.combatPolicy.meleeControl.combo=null):I(a)&&k(i.combatPolicy,`grip-fallback`),{state:i,result:{accepted:!0,duplicate:!1,outcome:`grip-fallback-action-15`,actionNumber:15,damageApplied:!1,...s?{attackDefinitionId:s.attackDefinitionId}:{}}}},admit({state:e,combatInput:o}){let s=r(e);s.combatPolicy=G(s.combatPolicy);let{player:c,tick:u,meleeControl:d}=s.combatPolicy;if(c.form!==`standard`||c.weaponSlot!==1)return null;if(o.weaponSlot!==c.weaponSlot)throw TypeError(`Melee input slot differs from player state`);let f=y(c,o,u,{gripEnabled:d.gripEnabled,chordWindowMicroseconds:l.chordWindowMicroseconds});if(f.kind===`grip`){if(typeof t!=`function`)throw TypeError(`Melee chord prediction requires its grip/Wind admission adapter`);let e=t({state:s,combatInput:o});if(!e?.state||typeof e.result?.accepted!=`boolean`)throw TypeError(`Invalid predicted grip admission result`);return e.state.combatPolicy=G(e.state.combatPolicy),D(e.state.combatPolicy),e}let p=null,m=!f.result&&!T(c)?M(s,o):null;!f.result&&!T(c)&&c.classKey!==`mage`&&!m&&typeof a==`function`&&(p=a({state:s,combatInput:o})),p&&(s.combatPolicy=G(p.state.combatPolicy));let h=f.result??m??p?.result??j(s,o);if(h.special===`projection`||h.special===`healing-orb`){let e=h.special,t=e===`projection`?n:i;if(typeof t!=`function`)throw TypeError(`Melee prediction requires its ${e===`projection`?`Projection`:`Healing Orb`} admission adapter`);let r=t({state:s,combatInput:o});if(!r?.state||typeof r.result?.accepted!=`boolean`)throw TypeError(`Invalid predicted Projection admission result`);h=r.result,s.combatPolicy=G(r.state.combatPolicy),h.accepted&&e===`projection`&&(s.combatPolicy.player.forwardCommand.armedUntilTick=null)}return _(s.combatPolicy.player,o,u,f),D(s.combatPolicy),{state:s,result:h}}};return Object.freeze(N)}function ze(e){let t=L(`range`,e).rangeTimings;if(!t||!e||Object.keys(e).length!==Object.keys(t.sources).length||Object.entries(t.sources).some(([t,n])=>e[t]!==n))throw TypeError(`Range prediction catalog differs from authoritative sources`);let n=new Map(t.attacks.map(e=>[e.attackDefinitionId,e])),i=e=>C(e,{playerId:e?.player?.playerId,classKey:e?.player?.classKey,tick:e?.tick}),a=e=>{let t=n.get(e.rangeAttack.attackDefinitionId);if(t&&(t.variantId!==e.variantId||t.classKey!==e.classKey||e.form!==`standard`))throw TypeError(`Range prediction attack does not belong to this player`);return t??null},o=(e,t)=>[...n.values()].find(n=>n.variantId===e.variantId&&n.classKey===e.classKey&&n.command===t)??null,s=(e,t,n)=>{if(n.physicsKernel===`magic-bomb`){let r=he(e.rangeAttack,t,n.phases.hold);Object.assign(e.rangeAttack,{holdPoseFrame:r.frame,chargeTicks:r.holdTicks,chargeSeconds:Math.min(n.maximumChargeSeconds,r.elapsedSeconds)})}e.rangeAttack.launched=!0};return Object.freeze({attackIds:Object.freeze([...n.keys()]),advancePhase(e){let t=i(e),n=t.player;if(!n.alive||n.fsm.state===`dead`||(ge(n,t.tick),n.fsm.state!==`range.release/recovery`))return t;let r=a(n);if(!r)throw TypeError(`Range prediction requires its admitted attack definition`);return!n.rangeAttack.launched&&t.tick>=n.rangeAttack.launchAtTick&&s(n,t.tick,r),me(n,t.tick),t},admit({state:e,combatInput:t}){let n=r(e);n.combatPolicy=i(n.combatPolicy);let{player:c,tick:l}=n.combatPolicy;if(c.form!==`standard`||c.weaponSlot!==2||c.classKey===`mage`&&t.command===`secondary`)return null;if(t.weaponSlot!==c.weaponSlot)throw TypeError(`Range input slot differs from player state`);let u=o(c,t.command),d=de(c,t,l,u,a(c));if(d.result)return{state:n,result:d.result};let{aim:f}=d;if(d.kind===`draw`)return ue(c,u,f,l,u.phases.draw.frameCount),{state:n,result:{accepted:!0,duplicate:!1,outcome:`range-draw-started`,attackDefinitionId:u.attackDefinitionId,drawBoundaryTick:c.rangeAttack.drawBoundaryTick}};if(d.kind===`cancel`){let e=c.rangeAttack.attackDefinitionId;return pe(c,l),{state:n,result:{accepted:!0,duplicate:!1,outcome:`range-draw-cancelled`,attackDefinitionId:e}}}return d.kind===`instant-release`&&le(c,u,f,l),fe(c,u,f,l,u.phases.release.frameCount,{position:{x:n.x,y:n.y,z:n.z},yaw:n.rotationY},t.inputSequence),c.rangeAttack.launchAtTick===l&&s(c,l,u),{state:n,result:{accepted:!0,duplicate:!1,outcome:`range-release-predicted`,attackDefinitionId:u.attackDefinitionId,launchAtTick:c.rangeAttack.launchAtTick}}}})}var q=e=>C(e,{playerId:e?.player?.playerId,classKey:e?.player?.classKey,tick:e?.tick});function Be(e,{admitGripFallback:t}){let a=L(`special`,e).specialControls;if(!a||!e||Object.keys(e).length!==Object.keys(a.sources).length||Object.entries(a.sources).some(([t,n])=>e[t]!==n)||typeof t!=`function`)throw TypeError(`Special prediction differs from authoritative sources or lacks its melee fallback`);let o=new Map(a.grips.map(e=>[`${e.classKey}:${e.side}`,e])),s=(e,t)=>{if(I(e.player)){k(e,t),e.meleeControl.combo=null;return}if(F(e.player)||j(e.player,e.tick)){let n=e.player.fsm.state===`healing-orb`;m(e.player,`idle`,e.tick,{reason:`${n?`healing-orb`:`melee`}-cancelled:${t}`}),e.meleeControl.combo=null}};return Object.freeze({advancePhase(e){let t=q(e);return N(t.player,t.tick),n(t.player,t.tick),A(t.player,t.tick),t},admitHealingOrb({state:e,combatInput:t}){let n=r(e);n.combatPolicy=q(n.combatPolicy);let a=n.combatPolicy,o=a.player;return o.fsm.state!==`idle`||!o.alive?{state:n,result:{accepted:!1,duplicate:!1,code:`FSM_HEALING_ORB_START_BLOCKED`,message:`Healing Orb requires an idle Standard Mage.`}}:n.grounded?(O(o,`healing-orb`,a.tick,t.inputSequence,{position:{x:n.x,y:n.y,z:n.z},yaw:n.rotationY}),{state:n,result:{accepted:!0,duplicate:!1,outcome:`healing-orb-started`,actionId:i.actionId}}):{state:n,result:{accepted:!1,duplicate:!1,code:`HEALING_ORB_AIRBORNE`,message:`Healing Orb requires trusted ground support.`}}},admitProjection({state:e,combatInput:t}){let n=r(e);return n.combatPolicy=q(n.combatPolicy),O(n.combatPolicy.player,`projection`,n.combatPolicy.tick,t.inputSequence,{position:{x:n.x,y:n.y,z:n.z},yaw:n.rotationY}),{state:n,result:{accepted:!0,duplicate:!1,outcome:`projection-started`,attackDefinitionId:`mage.standard.Projection`}}},admitGrip({state:e,combatInput:n}){let i=r(e);i.combatPolicy=q(i.combatPolicy);let a=i.combatPolicy,{player:c,tick:l}=a;if(!a.meleeControl.gripEnabled)throw TypeError(`Grip prediction requires its enabled capability`);if(a.interactionTargets===null)throw TypeError(`Grip prediction requires its detached interaction scene`);let u=null,d=F(c)||j(c,l)||I(c),f=c.alive&&c.form===`standard`&&c.weaponSlot===1&&(d||c.fsm.state===`idle`);if(f)for(let e of a.interactionTargets.players){let t=E({attacker:{...c,pose:{position:{x:i.x,y:i.y,z:i.z},yaw:i.rotationY}},target:e,attackerGrounded:i.grounded,targetGrounded:e.grounded,attackerGripActive:c.grip.active,targetGripActive:e.gripActive,targetNoDamage:e.noDamage,attackerDamageState:M(c),targetDamageState:e.damageState});if(t.eligible){u={target:e,side:t.side};break}}if(u){let e=o.get(`${c.classKey}:${u.side}`);if(!e)throw TypeError(`Missing exact predicted grip definition`);s(a,`grip-commit`);let t=`predicted-hold:${c.playerId}:${l}:${n.inputSequence}`;if(t.length>256)throw TypeError(`Predicted grip identity exceeds its bound`);return D(c,e,{holdId:t,epoch:1,counterpartId:u.target.playerId},l),{state:i,result:{accepted:!0,duplicate:!1,outcome:`grip-started`,attackDefinitionId:e.id,targetId:u.target.playerId,side:u.side}}}let p=f?`no-eligible-target`:`attacker-state-ineligible`;return c.classKey===`mage`?P(c,i.grounded,l)?(s(a,`grip-fallback`),O(c,`wind-barrier`,l,n.inputSequence,{position:{x:i.x,y:i.y,z:i.z},yaw:i.rotationY}),{state:i,result:{accepted:!0,duplicate:!1,outcome:`grip-fallback-action-15`,actionNumber:15,damageApplied:!1,actionId:`mage.standard.WindPower`}}):(s(a,`grip-fallback`),{state:i,result:{accepted:!0,duplicate:!1,outcome:`grip-fallback-action-15`,actionNumber:15,damageApplied:!1}}):t({state:i,reason:p,inputSequence:n.inputSequence})}})}function Ve(e,{worldCollision:t}){let n=L(`range`,e).missileControls;if(!n||!e||Object.keys(e).length!==Object.keys(n.sources).length||Object.entries(n.sources).some(([t,n])=>e[t]!==n)||typeof t?.raycastSegment!=`function`)throw TypeError(`Missile prediction requires its authoritative sources and verified world`);let i=e=>{let t=r(e);return t.combatPolicy=C(t.combatPolicy,{playerId:t.combatPolicy?.player?.playerId,classKey:t.classKey,tick:t.combatPolicy?.tick}),t},a=e=>{let n=e.combatPolicy;if(n.missileTargets===null)throw TypeError(`Missile prediction requires its detached sight scene`);let r={...n.player,pose:{position:{x:e.x,y:e.y,z:e.z},yaw:e.rotationY}};return n.missileTargets.players.find(e=>ae(r,e,{worldCollision:t}))??null};return Object.freeze({advancePhase(e){let t=i(e),{player:n,tick:r}=t.combatPolicy;return n.lock.active&&(!n.alive||n.classKey!==`mage`||n.weaponSlot!==2?R(n,n.alive?`server-state-invalid`:`player-dead`,r,{nextState:n.alive?`idle`:`dead`}):se(n,a(t)?.playerId??null,r)),t},admit({state:e,combatInput:t}){let n=i(e),{player:r,tick:o}=n.combatPolicy;if(r.classKey!==`mage`||r.weaponSlot!==2||t.command!==`secondary`)return null;re(r,t,t.inputSequence),r.inputHeld.secondary=t.phase===`pressed`;let s=(t.phase===`pressed`?[`idle`,`missile.release/recovery`].includes(r.fsm.state):r.lock.active)?a(n)?.playerId??null:null,c=ne(r,t.phase===`pressed`?`secondary`:`idle`,o,s);if(c.kind===`result`||c.kind===`start`)return{state:n,result:c.result};if(c.kind===`cancel`)return R(r,c.reason,o,{nextState:`missile.release/recovery`,transientTicks:1}),{state:n,result:c.result};let l=a(n),u={...r,pose:{position:{x:n.x,y:n.y,z:n.z},yaw:n.rotationY}};return oe(u,o,t.inputSequence,l),Object.assign(r,{fsm:u.fsm,lock:u.lock,guarding:u.guarding,action:u.action,rangeAttack:u.rangeAttack,meleeAttack:u.meleeAttack,spellCast:u.spellCast,missileRelease:u.missileRelease}),{state:n,result:{accepted:!0,duplicate:!1,outcome:`missile-release-predicted`,targetId:s}}}})}var J={schema:`rakion-player-reaction-bindings`,schemaVersion:1,sourceSha256:`7377718bae24e9b080d9fccf0b1a1c463ff18477c402a086abaad85d84cd28a7`,capability:{schema:`rakion-pvp-reaction-timing-capability`,schemaVersion:1,available:!0,sourceBuild:1026,catalogSchema:`rakion-pvp-reaction-timings`,catalogSchemaVersion:1,contentSha256:`fc6499b29ee1de3208adb6f84b77af96ef27707f92dd75d7b854aae2b1fbaca4`,sourceSetSha256:`8e2235c7364555f6329f9b79c18548258bfc7ca767daca670036d1b38505b3bc`,inventoryContentSha256:`56a654708ad1a0d36fa14d88b3acf5a94e8c333cff560ce3142cfd8dcb4aca02`,variantCount:10,stanceCount:15,semanticCount:35,resolutionCount:525,resolvedCount:375,absentCount:150,serverPrivate:!0,rowsSerialized:!1,framesSerialized:!1,fsmIntegrated:!1},semantics:[{id:`FallDown`,category:`down-entry`},{id:`Rise`,category:`recovery`},{id:`RollBack`,category:`recovery`},{id:`RollFront`,category:`recovery`},{id:`Struck_Back`,category:`damage-reaction`},{id:`Struck_BackDown`,category:`damage-reaction`},{id:`Struck_DownSlide`,category:`damage-reaction`},{id:`Struck_Fly_HoldFront_Blacksmith`,category:`damage-reaction`},{id:`Struck_Front`,category:`damage-reaction`},{id:`Struck_FrontDown`,category:`damage-reaction`},{id:`Struck_Guard`,category:`guard-reaction`},{id:`Struck_HoldBack_Battlebow`,category:`damage-reaction`},{id:`Struck_HoldBack_Blacksmith`,category:`damage-reaction`},{id:`Struck_HoldBack_Mage`,category:`damage-reaction`},{id:`Struck_HoldBack_Ninja`,category:`damage-reaction`},{id:`Struck_HoldBack_Swordman`,category:`damage-reaction`},{id:`Struck_HoldFront_Battlebow`,category:`damage-reaction`},{id:`Struck_HoldFront_Blacksmith`,category:`damage-reaction`},{id:`Struck_HoldFront_Ninja`,category:`damage-reaction`},{id:`Struck_HoldFront_Swordman`,category:`damage-reaction`},{id:`Struck_Left`,category:`damage-reaction`},{id:`Struck_Raise`,category:`damage-reaction`},{id:`Struck_Range`,category:`damage-reaction`},{id:`Struck_Right`,category:`damage-reaction`},{id:`Struck_SpinLeft`,category:`damage-reaction`},{id:`Struck_SpinLeftDown`,category:`damage-reaction`},{id:`Struck_SpinRight`,category:`damage-reaction`},{id:`Struck_SpinRightDown`,category:`damage-reaction`},{id:`Struck_StabBack`,category:`damage-reaction`},{id:`Struck_StabBackDown`,category:`damage-reaction`},{id:`Struck_StabFront`,category:`damage-reaction`},{id:`Struck_StabFrontDown`,category:`damage-reaction`},{id:`Struck_Stab_Ninja`,category:`damage-reaction`},{id:`Struck_UpSlide`,category:`damage-reaction`},{id:`Swing_Rising`,category:`recovery-attack`}],variants:[{id:`sword.standard`,classKey:`swordman`,form:`standard`,stances:[{id:`primary`,slot:1,resolutions:[{id:`sword.standard:primary:FallDown`,semantic:`FallDown`,status:`resolved`,rawClip:`FallDown`,timing:{secondsPerFrame:.03333299979567528,lastFrame:48,durationSeconds:1.5999839901924133}},{id:`sword.standard:primary:Rise`,semantic:`Rise`,status:`resolved`,rawClip:`Rise`,timing:{secondsPerFrame:.03333299979567528,lastFrame:10,durationSeconds:.3333299979567528}},{id:`sword.standard:primary:RollBack`,semantic:`RollBack`,status:`resolved`,rawClip:`RollBack`,timing:{secondsPerFrame:.03333299979567528,lastFrame:17,durationSeconds:.5666609965264797}},{id:`sword.standard:primary:RollFront`,semantic:`RollFront`,status:`resolved`,rawClip:`RollFront`,timing:{secondsPerFrame:.03333299979567528,lastFrame:17,durationSeconds:.5666609965264797}},{id:`sword.standard:primary:Struck_Back`,semantic:`Struck_Back`,status:`absent`,rawClip:null,timing:null},{id:`sword.standard:primary:Struck_BackDown`,semantic:`Struck_BackDown`,status:`resolved`,rawClip:`Struck_BackDown`,timing:{secondsPerFrame:.03333299979567528,lastFrame:32,durationSeconds:1.0666559934616089}},{id:`sword.standard:primary:Struck_DownSlide`,semantic:`Struck_DownSlide`,status:`resolved`,rawClip:`Struck_DownSlide`,timing:{secondsPerFrame:.03333299979567528,lastFrame:23,durationSeconds:.7666589953005314}},{id:`sword.standard:primary:Struck_Fly_HoldFront_Blacksmith`,semantic:`Struck_Fly_HoldFront_Blacksmith`,status:`resolved`,rawClip:`Struck_Fly_HoldFront_Blacksmith`,timing:{secondsPerFrame:.03333299979567528,lastFrame:43,durationSeconds:1.433318991214037}},{id:`sword.standard:primary:Struck_Front`,semantic:`Struck_Front`,status:`absent`,rawClip:null,timing:null},{id:`sword.standard:primary:Struck_FrontDown`,semantic:`Struck_FrontDown`,status:`resolved`,rawClip:`Struck_FrontDown`,timing:{secondsPerFrame:.03333299979567528,lastFrame:37,durationSeconds:1.2333209924399853}},{id:`sword.standard:primary:Struck_Guard`,semantic:`Struck_Guard`,status:`resolved`,rawClip:`Struck_Guard`,timing:{secondsPerFrame:.03333299979567528,lastFrame:10,durationSeconds:.3333299979567528}},{id:`sword.standard:primary:Struck_HoldBack_Battlebow`,semantic:`Struck_HoldBack_Battlebow`,status:`resolved`,rawClip:`Struck_HoldBack_Battlebow`,timing:{secondsPerFrame:.03333299979567528,lastFrame:85,durationSeconds:2.8333049826323986}},{id:`sword.standard:primary:Struck_HoldBack_Blacksmith`,semantic:`Struck_HoldBack_Blacksmith`,status:`resolved`,rawClip:`Struck_HoldBack_Blacksmith`,timing:{secondsPerFrame:.03333299979567528,lastFrame:65,durationSeconds:2.166644986718893}},{id:`sword.standard:primary:Struck_HoldBack_Mage`,semantic:`Struck_HoldBack_Mage`,status:`resolved`,rawClip:`Struck_HoldBack_Mage`,timing:{secondsPerFrame:.03333299979567528,lastFrame:92,durationSeconds:3.0666359812021255}},{id:`sword.standard:primary:Struck_HoldBack_Ninja`,semantic:`Struck_HoldBack_Ninja`,status:`resolved`,rawClip:`Struck_HoldBack_Ninja`,timing:{secondsPerFrame:.03333299979567528,lastFrame:150,durationSeconds:4.999949969351292}},{id:`sword.standard:primary:Struck_HoldBack_Swordman`,semantic:`Struck_HoldBack_Swordman`,status:`resolved`,rawClip:`Struck_HoldBack_Swordman`,timing:{secondsPerFrame:.03333299979567528,lastFrame:91,durationSeconds:3.0333029814064503}},{id:`sword.standard:primary:Struck_HoldFront_Battlebow`,semantic:`Struck_HoldFront_Battlebow`,status:`resolved`,rawClip:`Struck_HoldFront_Battlebow`,timing:{secondsPerFrame:.03333299979567528,lastFrame:90,durationSeconds:2.999969981610775}},{id:`sword.standard:primary:Struck_HoldFront_Blacksmith`,semantic:`Struck_HoldFront_Blacksmith`,status:`resolved`,rawClip:`Struck_HoldFront_Blacksmith`,timing:{secondsPerFrame:.03333299979567528,lastFrame:57,durationSeconds:1.8999809883534908}},{id:`sword.standard:primary:Struck_HoldFront_Ninja`,semantic:`Struck_HoldFront_Ninja`,status:`resolved`,rawClip:`Struck_HoldFront_Ninja`,timing:{secondsPerFrame:.03333299979567528,lastFrame:119,durationSeconds:3.966626975685358}},{id:`sword.standard:primary:Struck_HoldFront_Swordman`,semantic:`Struck_HoldFront_Swordman`,status:`resolved`,rawClip:`Struck_HoldFront_Swordman`,timing:{secondsPerFrame:.03333299979567528,lastFrame:100,durationSeconds:3.3332999795675278}},{id:`sword.standard:primary:Struck_Left`,semantic:`Struck_Left`,status:`resolved`,rawClip:`Struck_Left`,timing:{secondsPerFrame:.03333299979567528,lastFrame:23,durationSeconds:.7666589953005314}},{id:`sword.standard:primary:Struck_Raise`,semantic:`Struck_Raise`,status:`resolved`,rawClip:`Struck_Raise`,timing:{secondsPerFrame:.03333299979567528,lastFrame:48,durationSeconds:1.5999839901924133}},{id:`sword.standard:primary:Struck_Range`,semantic:`Struck_Range`,status:`resolved`,rawClip:`Struck_Range`,timing:{secondsPerFrame:.03333299979567528,lastFrame:19,durationSeconds:.6333269961178303}},{id:`sword.standard:primary:Struck_Right`,semantic:`Struck_Right`,status:`resolved`,rawClip:`Struck_Right`,timing:{secondsPerFrame:.03333299979567528,lastFrame:23,durationSeconds:.7666589953005314}},{id:`sword.standard:primary:Struck_SpinLeft`,semantic:`Struck_SpinLeft`,status:`resolved`,rawClip:`Struck_SpinLeft`,timing:{secondsPerFrame:.03333299979567528,lastFrame:42,durationSeconds:1.3999859914183617}},{id:`sword.standard:primary:Struck_SpinLeftDown`,semantic:`Struck_SpinLeftDown`,status:`resolved`,rawClip:`Struck_SpinLeftDown`,timing:{secondsPerFrame:.03333299979567528,lastFrame:45,durationSeconds:1.4999849908053875}},{id:`sword.standard:primary:Struck_SpinRight`,semantic:`Struck_SpinRight`,status:`resolved`,rawClip:`Struck_SpinRight`,timing:{secondsPerFrame:.03333299979567528,lastFrame:42,durationSeconds:1.3999859914183617}},{id:`sword.standard:primary:Struck_SpinRightDown`,semantic:`Struck_SpinRightDown`,status:`resolved`,rawClip:`Struck_SpinRightDown`,timing:{secondsPerFrame:.03333299979567528,lastFrame:45,durationSeconds:1.4999849908053875}},{id:`sword.standard:primary:Struck_StabBack`,semantic:`Struck_StabBack`,status:`resolved`,rawClip:`Struck_StabBack`,timing:{secondsPerFrame:.03333299979567528,lastFrame:23,durationSeconds:.7666589953005314}},{id:`sword.standard:primary:Struck_StabBackDown`,semantic:`Struck_StabBackDown`,status:`resolved`,rawClip:`Struck_StabBackDown`,timing:{secondsPerFrame:.03333299979567528,lastFrame:44,durationSeconds:1.4666519910097122}},{id:`sword.standard:primary:Struck_StabFront`,semantic:`Struck_StabFront`,status:`resolved`,rawClip:`Struck_StabFront`,timing:{secondsPerFrame:.03333299979567528,lastFrame:23,durationSeconds:.7666589953005314}},{id:`sword.standard:primary:Struck_StabFrontDown`,semantic:`Struck_StabFrontDown`,status:`resolved`,rawClip:`Struck_StabFrontDown`,timing:{secondsPerFrame:.03333299979567528,lastFrame:49,durationSeconds:1.6333169899880886}},{id:`sword.standard:primary:Struck_Stab_Ninja`,semantic:`Struck_Stab_Ninja`,status:`resolved`,rawClip:`Struck_Stab_Ninja`,timing:{secondsPerFrame:.03333299979567528,lastFrame:59,durationSeconds:1.9666469879448414}},{id:`sword.standard:primary:Struck_UpSlide`,semantic:`Struck_UpSlide`,status:`resolved`,rawClip:`Struck_UpSlide`,timing:{secondsPerFrame:.03333299979567528,lastFrame:23,durationSeconds:.7666589953005314}},{id:`sword.standard:primary:Swing_Rising`,semantic:`Swing_Rising`,status:`resolved`,rawClip:`Swing_Rising`,timing:{secondsPerFrame:.03333299979567528,lastFrame:19,durationSeconds:.6333269961178303}}]},{id:`secondary`,slot:2,resolutions:[{id:`sword.standard:secondary:FallDown`,semantic:`FallDown`,status:`resolved`,rawClip:`FallDown`,timing:{secondsPerFrame:.03333299979567528,lastFrame:48,durationSeconds:1.5999839901924133}},{id:`sword.standard:secondary:Rise`,semantic:`Rise`,status:`resolved`,rawClip:`Rise`,timing:{secondsPerFrame:.03333299979567528,lastFrame:10,durationSeconds:.3333299979567528}},{id:`sword.standard:secondary:RollBack`,semantic:`RollBack`,status:`resolved`,rawClip:`RollBack`,timing:{secondsPerFrame:.03333299979567528,lastFrame:17,durationSeconds:.5666609965264797}},{id:`sword.standard:secondary:RollFront`,semantic:`RollFront`,status:`resolved`,rawClip:`RollFront`,timing:{secondsPerFrame:.03333299979567528,lastFrame:17,durationSeconds:.5666609965264797}},{id:`sword.standard:secondary:Struck_Back`,semantic:`Struck_Back`,status:`absent`,rawClip:null,timing:null},{id:`sword.standard:secondary:Struck_BackDown`,semantic:`Struck_BackDown`,status:`resolved`,rawClip:`Struck_BackDown`,timing:{secondsPerFrame:.03333299979567528,lastFrame:32,durationSeconds:1.0666559934616089}},{id:`sword.standard:secondary:Struck_DownSlide`,semantic:`Struck_DownSlide`,status:`resolved`,rawClip:`Struck_DownSlide`,timing:{secondsPerFrame:.03333299979567528,lastFrame:23,durationSeconds:.7666589953005314}},{id:`sword.standard:secondary:Struck_Fly_HoldFront_Blacksmith`,semantic:`Struck_Fly_HoldFront_Blacksmith`,status:`resolved`,rawClip:`Struck_Fly_HoldFront_Blacksmith`,timing:{secondsPerFrame:.03333299979567528,lastFrame:43,durationSeconds:1.433318991214037}},{id:`sword.standard:secondary:Struck_Front`,semantic:`Struck_Front`,status:`absent`,rawClip:null,timing:null},{id:`sword.standard:secondary:Struck_FrontDown`,semantic:`Struck_FrontDown`,status:`resolved`,rawClip:`Struck_FrontDown`,timing:{secondsPerFrame:.03333299979567528,lastFrame:37,durationSeconds:1.2333209924399853}},{id:`sword.standard:secondary:Struck_Guard`,semantic:`Struck_Guard`,status:`resolved`,rawClip:`Struck_Guard`,timing:{secondsPerFrame:.03333299979567528,lastFrame:10,durationSeconds:.3333299979567528}},{id:`sword.standard:secondary:Struck_HoldBack_Battlebow`,semantic:`Struck_HoldBack_Battlebow`,status:`resolved`,rawClip:`Struck_HoldBack_Battlebow`,timing:{secondsPerFrame:.03333299979567528,lastFrame:85,durationSeconds:2.8333049826323986}},{id:`sword.standard:secondary:Struck_HoldBack_Blacksmith`,semantic:`Struck_HoldBack_Blacksmith`,status:`resolved`,rawClip:`Struck_HoldBack_Blacksmith`,timing:{secondsPerFrame:.03333299979567528,lastFrame:65,durationSeconds:2.166644986718893}},{id:`sword.standard:secondary:Struck_HoldBack_Mage`,semantic:`Struck_HoldBack_Mage`,status:`resolved`,rawClip:`Struck_HoldBack_Mage`,timing:{secondsPerFrame:.03333299979567528,lastFrame:92,durationSeconds:3.0666359812021255}},{id:`sword.standard:secondary:Struck_HoldBack_Ninja`,semantic:`Struck_HoldBack_Ninja`,status:`resolved`,rawClip:`Struck_HoldBack_Ninja`,timing:{secondsPerFrame:.03333299979567528,lastFrame:150,durationSeconds:4.999949969351292}},{id:`sword.standard:secondary:Struck_HoldBack_Swordman`,semantic:`Struck_HoldBack_Swordman`,status:`resolved`,rawClip:`Struck_HoldBack_Swordman`,timing:{secondsPerFrame:.03333299979567528,lastFrame:91,durationSeconds:3.0333029814064503}},{id:`sword.standard:secondary:Struck_HoldFront_Battlebow`,semantic:`Struck_HoldFront_Battlebow`,status:`resolved`,rawClip:`Struck_HoldFront_Battlebow`,timing:{secondsPerFrame:.03333299979567528,lastFrame:90,durationSeconds:2.999969981610775}},{id:`sword.standard:secondary:Struck_HoldFront_Blacksmith`,semantic:`Struck_HoldFront_Blacksmith`,status:`resolved`,rawClip:`Struck_HoldFront_Blacksmith`,timing:{secondsPerFrame:.03333299979567528,lastFrame:57,durationSeconds:1.8999809883534908}},{id:`sword.standard:secondary:Struck_HoldFront_Ninja`,semantic:`Struck_HoldFront_Ninja`,status:`resolved`,rawClip:`Struck_HoldFront_Ninja`,timing:{secondsPerFrame:.03333299979567528,lastFrame:119,durationSeconds:3.966626975685358}},{id:`sword.standard:secondary:Struck_HoldFront_Swordman`,semantic:`Struck_HoldFront_Swordman`,status:`resolved`,rawClip:`Struck_HoldFront_Swordman`,timing:{secondsPerFrame:.03333299979567528,lastFrame:100,durationSeconds:3.3332999795675278}},{id:`sword.standard:secondary:Struck_Left`,semantic:`Struck_Left`,status:`resolved`,rawClip:`Struck_Left`,timing:{secondsPerFrame:.03333299979567528,lastFrame:23,durationSeconds:.7666589953005314}},{id:`sword.standard:secondary:Struck_Raise`,semantic:`Struck_Raise`,status:`resolved`,rawClip:`Struck_Raise`,timing:{secondsPerFrame:.03333299979567528,lastFrame:48,durationSeconds:1.5999839901924133}},{id:`sword.standard:secondary:Struck_Range`,semantic:`Struck_Range`,status:`resolved`,rawClip:`Struck_Range`,timing:{secondsPerFrame:.03333299979567528,lastFrame:19,durationSeconds:.6333269961178303}},{id:`sword.standard:secondary:Struck_Right`,semantic:`Struck_Right`,status:`resolved`,rawClip:`Struck_Right`,timing:{secondsPerFrame:.03333299979567528,lastFrame:23,durationSeconds:.7666589953005314}},{id:`sword.standard:secondary:Struck_SpinLeft`,semantic:`Struck_SpinLeft`,status:`resolved`,rawClip:`Struck_SpinLeft`,timing:{secondsPerFrame:.03333299979567528,lastFrame:42,durationSeconds:1.3999859914183617}},{id:`sword.standard:secondary:Struck_SpinLeftDown`,semantic:`Struck_SpinLeftDown`,status:`resolved`,rawClip:`Struck_SpinLeftDown`,timing:{secondsPerFrame:.03333299979567528,lastFrame:45,durationSeconds:1.4999849908053875}},{id:`sword.standard:secondary:Struck_SpinRight`,semantic:`Struck_SpinRight`,status:`resolved`,rawClip:`Struck_SpinRight`,timing:{secondsPerFrame:.03333299979567528,lastFrame:42,durationSeconds:1.3999859914183617}},{id:`sword.standard:secondary:Struck_SpinRightDown`,semantic:`Struck_SpinRightDown`,status:`resolved`,rawClip:`Struck_SpinRightDown`,timing:{secondsPerFrame:.03333299979567528,lastFrame:45,durationSeconds:1.4999849908053875}},{id:`sword.standard:secondary:Struck_StabBack`,semantic:`Struck_StabBack`,status:`resolved`,rawClip:`Struck_StabBack`,timing:{secondsPerFrame:.03333299979567528,lastFrame:23,durationSeconds:.7666589953005314}},{id:`sword.standard:secondary:Struck_StabBackDown`,semantic:`Struck_StabBackDown`,status:`resolved`,rawClip:`Struck_StabBackDown`,timing:{secondsPerFrame:.03333299979567528,lastFrame:44,durationSeconds:1.4666519910097122}},{id:`sword.standard:secondary:Struck_StabFront`,semantic:`Struck_StabFront`,status:`resolved`,rawClip:`Struck_StabFront`,timing:{secondsPerFrame:.03333299979567528,lastFrame:23,durationSeconds:.7666589953005314}},{id:`sword.standard:secondary:Struck_StabFrontDown`,semantic:`Struck_StabFrontDown`,status:`resolved`,rawClip:`Struck_StabFrontDown`,timing:{secondsPerFrame:.03333299979567528,lastFrame:49,durationSeconds:1.6333169899880886}},{id:`sword.standard:secondary:Struck_Stab_Ninja`,semantic:`Struck_Stab_Ninja`,status:`resolved`,rawClip:`Struck_Stab_Ninja`,timing:{secondsPerFrame:.03333299979567528,lastFrame:59,durationSeconds:1.9666469879448414}},{id:`sword.standard:secondary:Struck_UpSlide`,semantic:`Struck_UpSlide`,status:`resolved`,rawClip:`Struck_UpSlide`,timing:{secondsPerFrame:.03333299979567528,lastFrame:23,durationSeconds:.7666589953005314}},{id:`sword.standard:secondary:Swing_Rising`,semantic:`Swing_Rising`,status:`resolved`,rawClip:`Swing_Rising`,timing:{secondsPerFrame:.03333299979567528,lastFrame:19,durationSeconds:.6333269961178303}}]}]},{id:`battlebow.standard`,classKey:`archer`,form:`standard`,stances:[{id:`primary`,slot:1,resolutions:[{id:`battlebow.standard:primary:FallDown`,semantic:`FallDown`,status:`resolved`,rawClip:`Dirk_FallDown`,timing:{secondsPerFrame:.03333299979567528,lastFrame:48,durationSeconds:1.5999839901924133}},{id:`battlebow.standard:primary:Rise`,semantic:`Rise`,status:`resolved`,rawClip:`Dirk_Rise`,timing:{secondsPerFrame:.03333299979567528,lastFrame:10,durationSeconds:.3333299979567528}},{id:`battlebow.standard:primary:RollBack`,semantic:`RollBack`,status:`resolved`,rawClip:`Dirk_RollBack`,timing:{secondsPerFrame:.03333299979567528,lastFrame:17,durationSeconds:.5666609965264797}},{id:`battlebow.standard:primary:RollFront`,semantic:`RollFront`,status:`resolved`,rawClip:`Dirk_RollFront`,timing:{secondsPerFrame:.03333299979567528,lastFrame:17,durationSeconds:.5666609965264797}},{id:`battlebow.standard:primary:Struck_Back`,semantic:`Struck_Back`,status:`absent`,rawClip:null,timing:null},{id:`battlebow.standard:primary:Struck_BackDown`,semantic:`Struck_BackDown`,status:`resolved`,rawClip:`Dirk_Struck_BackDown`,timing:{secondsPerFrame:.03333299979567528,lastFrame:32,durationSeconds:1.0666559934616089}},{id:`battlebow.standard:primary:Struck_DownSlide`,semantic:`Struck_DownSlide`,status:`resolved`,rawClip:`Dirk_Struck_DownSlide`,timing:{secondsPerFrame:.03333299979567528,lastFrame:23,durationSeconds:.7666589953005314}},{id:`battlebow.standard:primary:Struck_Fly_HoldFront_Blacksmith`,semantic:`Struck_Fly_HoldFront_Blacksmith`,status:`resolved`,rawClip:`Dirk_Struck_Fly_HoldFront_Blacksmith`,timing:{secondsPerFrame:.03333299979567528,lastFrame:45,durationSeconds:1.4999849908053875}},{id:`battlebow.standard:primary:Struck_Front`,semantic:`Struck_Front`,status:`absent`,rawClip:null,timing:null},{id:`battlebow.standard:primary:Struck_FrontDown`,semantic:`Struck_FrontDown`,status:`resolved`,rawClip:`Dirk_Struck_FrontDown`,timing:{secondsPerFrame:.03333299979567528,lastFrame:37,durationSeconds:1.2333209924399853}},{id:`battlebow.standard:primary:Struck_Guard`,semantic:`Struck_Guard`,status:`resolved`,rawClip:`Struck_Guard`,timing:{secondsPerFrame:.03333299979567528,lastFrame:10,durationSeconds:.3333299979567528}},{id:`battlebow.standard:primary:Struck_HoldBack_Battlebow`,semantic:`Struck_HoldBack_Battlebow`,status:`resolved`,rawClip:`Dirk_Struck_HoldBack_Battlebow`,timing:{secondsPerFrame:.03333299979567528,lastFrame:85,durationSeconds:2.8333049826323986}},{id:`battlebow.standard:primary:Struck_HoldBack_Blacksmith`,semantic:`Struck_HoldBack_Blacksmith`,status:`resolved`,rawClip:`Dirk_Struck_HoldBack_Blacksmith`,timing:{secondsPerFrame:.03333299979567528,lastFrame:65,durationSeconds:2.166644986718893}},{id:`battlebow.standard:primary:Struck_HoldBack_Mage`,semantic:`Struck_HoldBack_Mage`,status:`resolved`,rawClip:`Dirk_Struck_HoldBack_Mage`,timing:{secondsPerFrame:.03333299979567528,lastFrame:92,durationSeconds:3.0666359812021255}},{id:`battlebow.standard:primary:Struck_HoldBack_Ninja`,semantic:`Struck_HoldBack_Ninja`,status:`resolved`,rawClip:`Dirk_Struck_HoldBack_Ninja`,timing:{secondsPerFrame:.03333299979567528,lastFrame:150,durationSeconds:4.999949969351292}},{id:`battlebow.standard:primary:Struck_HoldBack_Swordman`,semantic:`Struck_HoldBack_Swordman`,status:`resolved`,rawClip:`Dirk_Struck_HoldBack_Swordman`,timing:{secondsPerFrame:.03333299979567528,lastFrame:91,durationSeconds:3.0333029814064503}},{id:`battlebow.standard:primary:Struck_HoldFront_Battlebow`,semantic:`Struck_HoldFront_Battlebow`,status:`resolved`,rawClip:`Dirk_Struck_HoldFront_Battlebow`,timing:{secondsPerFrame:.03333299979567528,lastFrame:90,durationSeconds:2.999969981610775}},{id:`battlebow.standard:primary:Struck_HoldFront_Blacksmith`,semantic:`Struck_HoldFront_Blacksmith`,status:`resolved`,rawClip:`Dirk_Struck_HoldFront_Blacksmith`,timing:{secondsPerFrame:.03333299979567528,lastFrame:57,durationSeconds:1.8999809883534908}},{id:`battlebow.standard:primary:Struck_HoldFront_Ninja`,semantic:`Struck_HoldFront_Ninja`,status:`resolved`,rawClip:`Dirk_Struck_HoldFront_Ninja`,timing:{secondsPerFrame:.03333299979567528,lastFrame:119,durationSeconds:3.966626975685358}},{id:`battlebow.standard:primary:Struck_HoldFront_Swordman`,semantic:`Struck_HoldFront_Swordman`,status:`resolved`,rawClip:`Dirk_Struck_HoldFront_Swordman`,timing:{secondsPerFrame:.03333299979567528,lastFrame:100,durationSeconds:3.3332999795675278}},{id:`battlebow.standard:primary:Struck_Left`,semantic:`Struck_Left`,status:`resolved`,rawClip:`Dirk_Struck_Left`,timing:{secondsPerFrame:.03333299979567528,lastFrame:23,durationSeconds:.7666589953005314}},{id:`battlebow.standard:primary:Struck_Raise`,semantic:`Struck_Raise`,status:`resolved`,rawClip:`Dirk_Struck_Raise`,timing:{secondsPerFrame:.03333299979567528,lastFrame:48,durationSeconds:1.5999839901924133}},{id:`battlebow.standard:primary:Struck_Range`,semantic:`Struck_Range`,status:`resolved`,rawClip:`Dirk_Struck_Range`,timing:{secondsPerFrame:.03333299979567528,lastFrame:19,durationSeconds:.6333269961178303}},{id:`battlebow.standard:primary:Struck_Right`,semantic:`Struck_Right`,status:`resolved`,rawClip:`Dirk_Struck_Right`,timing:{secondsPerFrame:.03333299979567528,lastFrame:23,durationSeconds:.7666589953005314}},{id:`battlebow.standard:primary:Struck_SpinLeft`,semantic:`Struck_SpinLeft`,status:`resolved`,rawClip:`Dirk_Struck_SpinLeft`,timing:{secondsPerFrame:.03333299979567528,lastFrame:42,durationSeconds:1.3999859914183617}},{id:`battlebow.standard:primary:Struck_SpinLeftDown`,semantic:`Struck_SpinLeftDown`,status:`resolved`,rawClip:`Dirk_Struck_SpinLeftDown`,timing:{secondsPerFrame:.03333299979567528,lastFrame:45,durationSeconds:1.4999849908053875}},{id:`battlebow.standard:primary:Struck_SpinRight`,semantic:`Struck_SpinRight`,status:`resolved`,rawClip:`Dirk_Struck_SpinRight`,timing:{secondsPerFrame:.03333299979567528,lastFrame:42,durationSeconds:1.3999859914183617}},{id:`battlebow.standard:primary:Struck_SpinRightDown`,semantic:`Struck_SpinRightDown`,status:`resolved`,rawClip:`Dirk_Struck_SpinRightDown`,timing:{secondsPerFrame:.03333299979567528,lastFrame:45,durationSeconds:1.4999849908053875}},{id:`battlebow.standard:primary:Struck_StabBack`,semantic:`Struck_StabBack`,status:`resolved`,rawClip:`Dirk_Struck_StabBack`,timing:{secondsPerFrame:.03333299979567528,lastFrame:23,durationSeconds:.7666589953005314}},{id:`battlebow.standard:primary:Struck_StabBackDown`,semantic:`Struck_StabBackDown`,status:`resolved`,rawClip:`Dirk_Struck_StabBackDown`,timing:{secondsPerFrame:.03333299979567528,lastFrame:44,durationSeconds:1.4666519910097122}},{id:`battlebow.standard:primary:Struck_StabFront`,semantic:`Struck_StabFront`,status:`resolved`,rawClip:`Dirk_Struck_StabFront`,timing:{secondsPerFrame:.03333299979567528,lastFrame:23,durationSeconds:.7666589953005314}},{id:`battlebow.standard:primary:Struck_StabFrontDown`,semantic:`Struck_StabFrontDown`,status:`resolved`,rawClip:`Dirk_Struck_StabFrontDown`,timing:{secondsPerFrame:.03333299979567528,lastFrame:49,durationSeconds:1.6333169899880886}},{id:`battlebow.standard:primary:Struck_Stab_Ninja`,semantic:`Struck_Stab_Ninja`,status:`resolved`,rawClip:`Dirk_Struck_Stab_Ninja`,timing:{secondsPerFrame:.03333299979567528,lastFrame:59,durationSeconds:1.9666469879448414}},{id:`battlebow.standard:primary:Struck_UpSlide`,semantic:`Struck_UpSlide`,status:`resolved`,rawClip:`Dirk_Struck_UpSlide`,timing:{secondsPerFrame:.03333299979567528,lastFrame:23,durationSeconds:.7666589953005314}},{id:`battlebow.standard:primary:Swing_Rising`,semantic:`Swing_Rising`,status:`resolved`,rawClip:`Swing_Rising`,timing:{secondsPerFrame:.03333299979567528,lastFrame:19,durationSeconds:.6333269961178303}}]},{id:`secondary`,slot:2,resolutions:[{id:`battlebow.standard:secondary:FallDown`,semantic:`FallDown`,status:`resolved`,rawClip:`Bow_FallDown`,timing:{secondsPerFrame:.03333299979567528,lastFrame:48,durationSeconds:1.5999839901924133}},{id:`battlebow.standard:secondary:Rise`,semantic:`Rise`,status:`resolved`,rawClip:`Bow_Rise`,timing:{secondsPerFrame:.03333299979567528,lastFrame:10,durationSeconds:.3333299979567528}},{id:`battlebow.standard:secondary:RollBack`,semantic:`RollBack`,status:`resolved`,rawClip:`Bow_RollBack`,timing:{secondsPerFrame:.03333299979567528,lastFrame:17,durationSeconds:.5666609965264797}},{id:`battlebow.standard:secondary:RollFront`,semantic:`RollFront`,status:`resolved`,rawClip:`Bow_RollFront`,timing:{secondsPerFrame:.03333299979567528,lastFrame:17,durationSeconds:.5666609965264797}},{id:`battlebow.standard:secondary:Struck_Back`,semantic:`Struck_Back`,status:`absent`,rawClip:null,timing:null},{id:`battlebow.standard:secondary:Struck_BackDown`,semantic:`Struck_BackDown`,status:`resolved`,rawClip:`Bow_Struck_BackDown`,timing:{secondsPerFrame:.03333299979567528,lastFrame:32,durationSeconds:1.0666559934616089}},{id:`battlebow.standard:secondary:Struck_DownSlide`,semantic:`Struck_DownSlide`,status:`resolved`,rawClip:`Bow_Struck_DownSlide`,timing:{secondsPerFrame:.03333299979567528,lastFrame:23,durationSeconds:.7666589953005314}},{id:`battlebow.standard:secondary:Struck_Fly_HoldFront_Blacksmith`,semantic:`Struck_Fly_HoldFront_Blacksmith`,status:`resolved`,rawClip:`Bow_Struck_Fly_HoldFront_Blacksmith`,timing:{secondsPerFrame:.03333299979567528,lastFrame:45,durationSeconds:1.4999849908053875}},{id:`battlebow.standard:secondary:Struck_Front`,semantic:`Struck_Front`,status:`absent`,rawClip:null,timing:null},{id:`battlebow.standard:secondary:Struck_FrontDown`,semantic:`Struck_FrontDown`,status:`resolved`,rawClip:`Bow_Struck_FrontDown`,timing:{secondsPerFrame:.03333299979567528,lastFrame:37,durationSeconds:1.2333209924399853}},{id:`battlebow.standard:secondary:Struck_Guard`,semantic:`Struck_Guard`,status:`resolved`,rawClip:`Struck_Guard`,timing:{secondsPerFrame:.03333299979567528,lastFrame:10,durationSeconds:.3333299979567528}},{id:`battlebow.standard:secondary:Struck_HoldBack_Battlebow`,semantic:`Struck_HoldBack_Battlebow`,status:`resolved`,rawClip:`Bow_Struck_HoldBack_Battlebow`,timing:{secondsPerFrame:.03333299979567528,lastFrame:85,durationSeconds:2.8333049826323986}},{id:`battlebow.standard:secondary:Struck_HoldBack_Blacksmith`,semantic:`Struck_HoldBack_Blacksmith`,status:`resolved`,rawClip:`Bow_Struck_HoldBack_Blacksmith`,timing:{secondsPerFrame:.03333299979567528,lastFrame:65,durationSeconds:2.166644986718893}},{id:`battlebow.standard:secondary:Struck_HoldBack_Mage`,semantic:`Struck_HoldBack_Mage`,status:`resolved`,rawClip:`Bow_Struck_HoldBack_Mage`,timing:{secondsPerFrame:.03333299979567528,lastFrame:92,durationSeconds:3.0666359812021255}},{id:`battlebow.standard:secondary:Struck_HoldBack_Ninja`,semantic:`Struck_HoldBack_Ninja`,status:`resolved`,rawClip:`Bow_Struck_HoldBack_Ninja`,timing:{secondsPerFrame:.03333299979567528,lastFrame:150,durationSeconds:4.999949969351292}},{id:`battlebow.standard:secondary:Struck_HoldBack_Swordman`,semantic:`Struck_HoldBack_Swordman`,status:`resolved`,rawClip:`Bow_Struck_HoldBack_Swordman`,timing:{secondsPerFrame:.03333299979567528,lastFrame:91,durationSeconds:3.0333029814064503}},{id:`battlebow.standard:secondary:Struck_HoldFront_Battlebow`,semantic:`Struck_HoldFront_Battlebow`,status:`resolved`,rawClip:`Bow_Struck_HoldFront_Battlebow`,timing:{secondsPerFrame:.03333299979567528,lastFrame:90,durationSeconds:2.999969981610775}},{id:`battlebow.standard:secondary:Struck_HoldFront_Blacksmith`,semantic:`Struck_HoldFront_Blacksmith`,status:`resolved`,rawClip:`Bow_Struck_HoldFront_Blacksmith`,timing:{secondsPerFrame:.03333299979567528,lastFrame:57,durationSeconds:1.8999809883534908}},{id:`battlebow.standard:secondary:Struck_HoldFront_Ninja`,semantic:`Struck_HoldFront_Ninja`,status:`resolved`,rawClip:`Bow_Struck_HoldFront_Ninja`,timing:{secondsPerFrame:.03333299979567528,lastFrame:119,durationSeconds:3.966626975685358}},{id:`battlebow.standard:secondary:Struck_HoldFront_Swordman`,semantic:`Struck_HoldFront_Swordman`,status:`resolved`,rawClip:`Bow_Struck_HoldFront_Swordman`,timing:{secondsPerFrame:.03333299979567528,lastFrame:100,durationSeconds:3.3332999795675278}},{id:`battlebow.standard:secondary:Struck_Left`,semantic:`Struck_Left`,status:`resolved`,rawClip:`Bow_Struck_Left`,timing:{secondsPerFrame:.03333299979567528,lastFrame:23,durationSeconds:.7666589953005314}},{id:`battlebow.standard:secondary:Struck_Raise`,semantic:`Struck_Raise`,status:`resolved`,rawClip:`Bow_Struck_Raise`,timing:{secondsPerFrame:.03333299979567528,lastFrame:48,durationSeconds:1.5999839901924133}},{id:`battlebow.standard:secondary:Struck_Range`,semantic:`Struck_Range`,status:`resolved`,rawClip:`Bow_Struck_Range`,timing:{secondsPerFrame:.03333299979567528,lastFrame:19,durationSeconds:.6333269961178303}},{id:`battlebow.standard:secondary:Struck_Right`,semantic:`Struck_Right`,status:`resolved`,rawClip:`Bow_Struck_Right`,timing:{secondsPerFrame:.03333299979567528,lastFrame:23,durationSeconds:.7666589953005314}},{id:`battlebow.standard:secondary:Struck_SpinLeft`,semantic:`Struck_SpinLeft`,status:`resolved`,rawClip:`Bow_Struck_SpinLeft`,timing:{secondsPerFrame:.03333299979567528,lastFrame:42,durationSeconds:1.3999859914183617}},{id:`battlebow.standard:secondary:Struck_SpinLeftDown`,semantic:`Struck_SpinLeftDown`,status:`resolved`,rawClip:`Bow_Struck_SpinLeftDown`,timing:{secondsPerFrame:.03333299979567528,lastFrame:45,durationSeconds:1.4999849908053875}},{id:`battlebow.standard:secondary:Struck_SpinRight`,semantic:`Struck_SpinRight`,status:`resolved`,rawClip:`Bow_Struck_SpinRight`,timing:{secondsPerFrame:.03333299979567528,lastFrame:42,durationSeconds:1.3999859914183617}},{id:`battlebow.standard:secondary:Struck_SpinRightDown`,semantic:`Struck_SpinRightDown`,status:`resolved`,rawClip:`Bow_Struck_SpinRightDown`,timing:{secondsPerFrame:.03333299979567528,lastFrame:45,durationSeconds:1.4999849908053875}},{id:`battlebow.standard:secondary:Struck_StabBack`,semantic:`Struck_StabBack`,status:`resolved`,rawClip:`Bow_Struck_StabBack`,timing:{secondsPerFrame:.03333299979567528,lastFrame:23,durationSeconds:.7666589953005314}},{id:`battlebow.standard:secondary:Struck_StabBackDown`,semantic:`Struck_StabBackDown`,status:`resolved`,rawClip:`Bow_Struck_StabBackDown`,timing:{secondsPerFrame:.03333299979567528,lastFrame:44,durationSeconds:1.4666519910097122}},{id:`battlebow.standard:secondary:Struck_StabFront`,semantic:`Struck_StabFront`,status:`resolved`,rawClip:`Bow_Struck_StabFront`,timing:{secondsPerFrame:.03333299979567528,lastFrame:23,durationSeconds:.7666589953005314}},{id:`battlebow.standard:secondary:Struck_StabFrontDown`,semantic:`Struck_StabFrontDown`,status:`resolved`,rawClip:`Bow_Struck_StabFrontDown`,timing:{secondsPerFrame:.03333299979567528,lastFrame:49,durationSeconds:1.6333169899880886}},{id:`battlebow.standard:secondary:Struck_Stab_Ninja`,semantic:`Struck_Stab_Ninja`,status:`resolved`,rawClip:`Bow_Struck_Stab_Ninja`,timing:{secondsPerFrame:.03333299979567528,lastFrame:59,durationSeconds:1.9666469879448414}},{id:`battlebow.standard:secondary:Struck_UpSlide`,semantic:`Struck_UpSlide`,status:`resolved`,rawClip:`Bow_Struck_UpSlide`,timing:{secondsPerFrame:.03333299979567528,lastFrame:23,durationSeconds:.7666589953005314}},{id:`battlebow.standard:secondary:Swing_Rising`,semantic:`Swing_Rising`,status:`resolved`,rawClip:`Swing_Rising`,timing:{secondsPerFrame:.03333299979567528,lastFrame:19,durationSeconds:.6333269961178303}}]}]},{id:`blacksmith.standard`,classKey:`blacksmith`,form:`standard`,stances:[{id:`primary`,slot:1,resolutions:[{id:`blacksmith.standard:primary:FallDown`,semantic:`FallDown`,status:`resolved`,rawClip:`Maul_FallDown`,timing:{secondsPerFrame:.03333299979567528,lastFrame:48,durationSeconds:1.5999839901924133}},{id:`blacksmith.standard:primary:Rise`,semantic:`Rise`,status:`resolved`,rawClip:`Maul_Rise`,timing:{secondsPerFrame:.03333299979567528,lastFrame:10,durationSeconds:.3333299979567528}},{id:`blacksmith.standard:primary:RollBack`,semantic:`RollBack`,status:`resolved`,rawClip:`Maul_RollBack`,timing:{secondsPerFrame:.03333299979567528,lastFrame:17,durationSeconds:.5666609965264797}},{id:`blacksmith.standard:primary:RollFront`,semantic:`RollFront`,status:`resolved`,rawClip:`Maul_RollFront`,timing:{secondsPerFrame:.03333299979567528,lastFrame:17,durationSeconds:.5666609965264797}},{id:`blacksmith.standard:primary:Struck_Back`,semantic:`Struck_Back`,status:`absent`,rawClip:null,timing:null},{id:`blacksmith.standard:primary:Struck_BackDown`,semantic:`Struck_BackDown`,status:`resolved`,rawClip:`Maul_Struck_BackDown`,timing:{secondsPerFrame:.03333299979567528,lastFrame:32,durationSeconds:1.0666559934616089}},{id:`blacksmith.standard:primary:Struck_DownSlide`,semantic:`Struck_DownSlide`,status:`resolved`,rawClip:`Maul_Struck_DownSlide`,timing:{secondsPerFrame:.03333299979567528,lastFrame:23,durationSeconds:.7666589953005314}},{id:`blacksmith.standard:primary:Struck_Fly_HoldFront_Blacksmith`,semantic:`Struck_Fly_HoldFront_Blacksmith`,status:`resolved`,rawClip:`Maul_Struck_Fly_HoldFront_Blacksmith`,timing:{secondsPerFrame:.03333299979567528,lastFrame:43,durationSeconds:1.433318991214037}},{id:`blacksmith.standard:primary:Struck_Front`,semantic:`Struck_Front`,status:`absent`,rawClip:null,timing:null},{id:`blacksmith.standard:primary:Struck_FrontDown`,semantic:`Struck_FrontDown`,status:`resolved`,rawClip:`Maul_Struck_FrontDown`,timing:{secondsPerFrame:.03333299979567528,lastFrame:37,durationSeconds:1.2333209924399853}},{id:`blacksmith.standard:primary:Struck_Guard`,semantic:`Struck_Guard`,status:`resolved`,rawClip:`Struck_Guard`,timing:{secondsPerFrame:.03333299979567528,lastFrame:10,durationSeconds:.3333299979567528}},{id:`blacksmith.standard:primary:Struck_HoldBack_Battlebow`,semantic:`Struck_HoldBack_Battlebow`,status:`resolved`,rawClip:`Maul_Struck_HoldBack_Battlebow`,timing:{secondsPerFrame:.03333299979567528,lastFrame:85,durationSeconds:2.8333049826323986}},{id:`blacksmith.standard:primary:Struck_HoldBack_Blacksmith`,semantic:`Struck_HoldBack_Blacksmith`,status:`resolved`,rawClip:`Maul_Struck_HoldBack_Blacksmith`,timing:{secondsPerFrame:.03333299979567528,lastFrame:65,durationSeconds:2.166644986718893}},{id:`blacksmith.standard:primary:Struck_HoldBack_Mage`,semantic:`Struck_HoldBack_Mage`,status:`resolved`,rawClip:`Maul_Struck_HoldBack_Mage`,timing:{secondsPerFrame:.03333299979567528,lastFrame:92,durationSeconds:3.0666359812021255}},{id:`blacksmith.standard:primary:Struck_HoldBack_Ninja`,semantic:`Struck_HoldBack_Ninja`,status:`resolved`,rawClip:`Maul_Struck_HoldBack_Ninja`,timing:{secondsPerFrame:.03333299979567528,lastFrame:150,durationSeconds:4.999949969351292}},{id:`blacksmith.standard:primary:Struck_HoldBack_Swordman`,semantic:`Struck_HoldBack_Swordman`,status:`resolved`,rawClip:`Maul_Struck_HoldBack_Swordman`,timing:{secondsPerFrame:.03333299979567528,lastFrame:91,durationSeconds:3.0333029814064503}},{id:`blacksmith.standard:primary:Struck_HoldFront_Battlebow`,semantic:`Struck_HoldFront_Battlebow`,status:`resolved`,rawClip:`Maul_Struck_HoldFront_Battlebow`,timing:{secondsPerFrame:.03333299979567528,lastFrame:90,durationSeconds:2.999969981610775}},{id:`blacksmith.standard:primary:Struck_HoldFront_Blacksmith`,semantic:`Struck_HoldFront_Blacksmith`,status:`resolved`,rawClip:`Maul_Struck_HoldFront_Blacksmith`,timing:{secondsPerFrame:.03333299979567528,lastFrame:57,durationSeconds:1.8999809883534908}},{id:`blacksmith.standard:primary:Struck_HoldFront_Ninja`,semantic:`Struck_HoldFront_Ninja`,status:`resolved`,rawClip:`Maul_Struck_HoldFront_Ninja`,timing:{secondsPerFrame:.03333299979567528,lastFrame:119,durationSeconds:3.966626975685358}},{id:`blacksmith.standard:primary:Struck_HoldFront_Swordman`,semantic:`Struck_HoldFront_Swordman`,status:`resolved`,rawClip:`Maul_Struck_HoldFront_Swordman`,timing:{secondsPerFrame:.03333299979567528,lastFrame:100,durationSeconds:3.3332999795675278}},{id:`blacksmith.standard:primary:Struck_Left`,semantic:`Struck_Left`,status:`resolved`,rawClip:`Maul_Struck_Left`,timing:{secondsPerFrame:.03333299979567528,lastFrame:23,durationSeconds:.7666589953005314}},{id:`blacksmith.standard:primary:Struck_Raise`,semantic:`Struck_Raise`,status:`resolved`,rawClip:`Maul_Struck_Raise`,timing:{secondsPerFrame:.03333299979567528,lastFrame:48,durationSeconds:1.5999839901924133}},{id:`blacksmith.standard:primary:Struck_Range`,semantic:`Struck_Range`,status:`resolved`,rawClip:`Maul_Struck_Range`,timing:{secondsPerFrame:.03333299979567528,lastFrame:19,durationSeconds:.6333269961178303}},{id:`blacksmith.standard:primary:Struck_Right`,semantic:`Struck_Right`,status:`resolved`,rawClip:`Maul_Struck_Right`,timing:{secondsPerFrame:.03333299979567528,lastFrame:23,durationSeconds:.7666589953005314}},{id:`blacksmith.standard:primary:Struck_SpinLeft`,semantic:`Struck_SpinLeft`,status:`resolved`,rawClip:`Maul_Struck_SpinLeft`,timing:{secondsPerFrame:.03333299979567528,lastFrame:45,durationSeconds:1.4999849908053875}},{id:`blacksmith.standard:primary:Struck_SpinLeftDown`,semantic:`Struck_SpinLeftDown`,status:`resolved`,rawClip:`Maul_Struck_SpinLeftDown`,timing:{secondsPerFrame:.03333299979567528,lastFrame:45,durationSeconds:1.4999849908053875}},{id:`blacksmith.standard:primary:Struck_SpinRight`,semantic:`Struck_SpinRight`,status:`resolved`,rawClip:`Maul_Struck_SpinRight`,timing:{secondsPerFrame:.03333299979567528,lastFrame:45,durationSeconds:1.4999849908053875}},{id:`blacksmith.standard:primary:Struck_SpinRightDown`,semantic:`Struck_SpinRightDown`,status:`resolved`,rawClip:`Maul_Struck_SpinRightDown`,timing:{secondsPerFrame:.03333299979567528,lastFrame:45,durationSeconds:1.4999849908053875}},{id:`blacksmith.standard:primary:Struck_StabBack`,semantic:`Struck_StabBack`,status:`resolved`,rawClip:`Maul_Struck_StabBack`,timing:{secondsPerFrame:.03333299979567528,lastFrame:23,durationSeconds:.7666589953005314}},{id:`blacksmith.standard:primary:Struck_StabBackDown`,semantic:`Struck_StabBackDown`,status:`resolved`,rawClip:`Maul_Struck_StabBackDown`,timing:{secondsPerFrame:.03333299979567528,lastFrame:44,durationSeconds:1.4666519910097122}},{id:`blacksmith.standard:primary:Struck_StabFront`,semantic:`Struck_StabFront`,status:`resolved`,rawClip:`Maul_Struck_StabFront`,timing:{secondsPerFrame:.03333299979567528,lastFrame:23,durationSeconds:.7666589953005314}},{id:`blacksmith.standard:primary:Struck_StabFrontDown`,semantic:`Struck_StabFrontDown`,status:`resolved`,rawClip:`Maul_Struck_StabFrontDown`,timing:{secondsPerFrame:.03333299979567528,lastFrame:49,durationSeconds:1.6333169899880886}},{id:`blacksmith.standard:primary:Struck_Stab_Ninja`,semantic:`Struck_Stab_Ninja`,status:`resolved`,rawClip:`Maul_Struck_Stab_Ninja`,timing:{secondsPerFrame:.03333299979567528,lastFrame:59,durationSeconds:1.9666469879448414}},{id:`blacksmith.standard:primary:Struck_UpSlide`,semantic:`Struck_UpSlide`,status:`resolved`,rawClip:`Maul_Struck_UpSlide`,timing:{secondsPerFrame:.03333299979567528,lastFrame:23,durationSeconds:.7666589953005314}},{id:`blacksmith.standard:primary:Swing_Rising`,semantic:`Swing_Rising`,status:`resolved`,rawClip:`Swing_Rising`,timing:{secondsPerFrame:.03333299979567528,lastFrame:19,durationSeconds:.6333269961178303}}]},{id:`secondary`,slot:2,resolutions:[{id:`blacksmith.standard:secondary:FallDown`,semantic:`FallDown`,status:`resolved`,rawClip:`Axe_FallDown`,timing:{secondsPerFrame:.03333299979567528,lastFrame:48,durationSeconds:1.5999839901924133}},{id:`blacksmith.standard:secondary:Rise`,semantic:`Rise`,status:`resolved`,rawClip:`Axe_Rise`,timing:{secondsPerFrame:.03333299979567528,lastFrame:10,durationSeconds:.3333299979567528}},{id:`blacksmith.standard:secondary:RollBack`,semantic:`RollBack`,status:`resolved`,rawClip:`Axe_RollBack`,timing:{secondsPerFrame:.03333299979567528,lastFrame:17,durationSeconds:.5666609965264797}},{id:`blacksmith.standard:secondary:RollFront`,semantic:`RollFront`,status:`resolved`,rawClip:`Axe_RollFront`,timing:{secondsPerFrame:.03333299979567528,lastFrame:17,durationSeconds:.5666609965264797}},{id:`blacksmith.standard:secondary:Struck_Back`,semantic:`Struck_Back`,status:`absent`,rawClip:null,timing:null},{id:`blacksmith.standard:secondary:Struck_BackDown`,semantic:`Struck_BackDown`,status:`resolved`,rawClip:`Axe_Struck_BackDown`,timing:{secondsPerFrame:.03333299979567528,lastFrame:32,durationSeconds:1.0666559934616089}},{id:`blacksmith.standard:secondary:Struck_DownSlide`,semantic:`Struck_DownSlide`,status:`resolved`,rawClip:`Axe_Struck_DownSlide`,timing:{secondsPerFrame:.03333299979567528,lastFrame:23,durationSeconds:.7666589953005314}},{id:`blacksmith.standard:secondary:Struck_Fly_HoldFront_Blacksmith`,semantic:`Struck_Fly_HoldFront_Blacksmith`,status:`resolved`,rawClip:`Axe_Struck_Fly_HoldFront_Blacksmith`,timing:{secondsPerFrame:.03333299979567528,lastFrame:43,durationSeconds:1.433318991214037}},{id:`blacksmith.standard:secondary:Struck_Front`,semantic:`Struck_Front`,status:`absent`,rawClip:null,timing:null},{id:`blacksmith.standard:secondary:Struck_FrontDown`,semantic:`Struck_FrontDown`,status:`resolved`,rawClip:`Axe_Struck_FrontDown`,timing:{secondsPerFrame:.03333299979567528,lastFrame:37,durationSeconds:1.2333209924399853}},{id:`blacksmith.standard:secondary:Struck_Guard`,semantic:`Struck_Guard`,status:`resolved`,rawClip:`Struck_Guard`,timing:{secondsPerFrame:.03333299979567528,lastFrame:10,durationSeconds:.3333299979567528}},{id:`blacksmith.standard:secondary:Struck_HoldBack_Battlebow`,semantic:`Struck_HoldBack_Battlebow`,status:`resolved`,rawClip:`Axe_Struck_HoldBack_Battlebow`,timing:{secondsPerFrame:.03333299979567528,lastFrame:85,durationSeconds:2.8333049826323986}},{id:`blacksmith.standard:secondary:Struck_HoldBack_Blacksmith`,semantic:`Struck_HoldBack_Blacksmith`,status:`resolved`,rawClip:`Axe_Struck_HoldBack_Blacksmith`,timing:{secondsPerFrame:.03333299979567528,lastFrame:65,durationSeconds:2.166644986718893}},{id:`blacksmith.standard:secondary:Struck_HoldBack_Mage`,semantic:`Struck_HoldBack_Mage`,status:`resolved`,rawClip:`Axe_Struck_HoldBack_Mage`,timing:{secondsPerFrame:.03333299979567528,lastFrame:92,durationSeconds:3.0666359812021255}},{id:`blacksmith.standard:secondary:Struck_HoldBack_Ninja`,semantic:`Struck_HoldBack_Ninja`,status:`resolved`,rawClip:`Axe_Struck_HoldBack_Ninja`,timing:{secondsPerFrame:.03333299979567528,lastFrame:150,durationSeconds:4.999949969351292}},{id:`blacksmith.standard:secondary:Struck_HoldBack_Swordman`,semantic:`Struck_HoldBack_Swordman`,status:`resolved`,rawClip:`Axe_Struck_HoldBack_Swordman`,timing:{secondsPerFrame:.03333299979567528,lastFrame:91,durationSeconds:3.0333029814064503}},{id:`blacksmith.standard:secondary:Struck_HoldFront_Battlebow`,semantic:`Struck_HoldFront_Battlebow`,status:`resolved`,rawClip:`Axe_Struck_HoldFront_Battlebow`,timing:{secondsPerFrame:.03333299979567528,lastFrame:90,durationSeconds:2.999969981610775}},{id:`blacksmith.standard:secondary:Struck_HoldFront_Blacksmith`,semantic:`Struck_HoldFront_Blacksmith`,status:`resolved`,rawClip:`Axe_Struck_HoldFront_Blacksmith`,timing:{secondsPerFrame:.03333299979567528,lastFrame:57,durationSeconds:1.8999809883534908}},{id:`blacksmith.standard:secondary:Struck_HoldFront_Ninja`,semantic:`Struck_HoldFront_Ninja`,status:`resolved`,rawClip:`Axe_Struck_HoldFront_Ninja`,timing:{secondsPerFrame:.03333299979567528,lastFrame:119,durationSeconds:3.966626975685358}},{id:`blacksmith.standard:secondary:Struck_HoldFront_Swordman`,semantic:`Struck_HoldFront_Swordman`,status:`resolved`,rawClip:`Axe_Struck_HoldFront_Swordman`,timing:{secondsPerFrame:.03333299979567528,lastFrame:100,durationSeconds:3.3332999795675278}},{id:`blacksmith.standard:secondary:Struck_Left`,semantic:`Struck_Left`,status:`resolved`,rawClip:`Axe_Struck_Left`,timing:{secondsPerFrame:.03333299979567528,lastFrame:23,durationSeconds:.7666589953005314}},{id:`blacksmith.standard:secondary:Struck_Raise`,semantic:`Struck_Raise`,status:`resolved`,rawClip:`Axe_Struck_Raise`,timing:{secondsPerFrame:.03333299979567528,lastFrame:48,durationSeconds:1.5999839901924133}},{id:`blacksmith.standard:secondary:Struck_Range`,semantic:`Struck_Range`,status:`resolved`,rawClip:`Axe_Struck_Range`,timing:{secondsPerFrame:.03333299979567528,lastFrame:19,durationSeconds:.6333269961178303}},{id:`blacksmith.standard:secondary:Struck_Right`,semantic:`Struck_Right`,status:`resolved`,rawClip:`Axe_Struck_Right`,timing:{secondsPerFrame:.03333299979567528,lastFrame:23,durationSeconds:.7666589953005314}},{id:`blacksmith.standard:secondary:Struck_SpinLeft`,semantic:`Struck_SpinLeft`,status:`resolved`,rawClip:`Axe_Struck_SpinLeft`,timing:{secondsPerFrame:.03333299979567528,lastFrame:42,durationSeconds:1.3999859914183617}},{id:`blacksmith.standard:secondary:Struck_SpinLeftDown`,semantic:`Struck_SpinLeftDown`,status:`resolved`,rawClip:`Axe_Struck_SpinLeftDown`,timing:{secondsPerFrame:.03333299979567528,lastFrame:45,durationSeconds:1.4999849908053875}},{id:`blacksmith.standard:secondary:Struck_SpinRight`,semantic:`Struck_SpinRight`,status:`resolved`,rawClip:`Axe_Struck_SpinRight`,timing:{secondsPerFrame:.03333299979567528,lastFrame:42,durationSeconds:1.3999859914183617}},{id:`blacksmith.standard:secondary:Struck_SpinRightDown`,semantic:`Struck_SpinRightDown`,status:`resolved`,rawClip:`Axe_Struck_SpinRightDown`,timing:{secondsPerFrame:.03333299979567528,lastFrame:45,durationSeconds:1.4999849908053875}},{id:`blacksmith.standard:secondary:Struck_StabBack`,semantic:`Struck_StabBack`,status:`resolved`,rawClip:`Axe_Struck_StabBack`,timing:{secondsPerFrame:.03333299979567528,lastFrame:23,durationSeconds:.7666589953005314}},{id:`blacksmith.standard:secondary:Struck_StabBackDown`,semantic:`Struck_StabBackDown`,status:`resolved`,rawClip:`Axe_Struck_StabBackDown`,timing:{secondsPerFrame:.03333299979567528,lastFrame:44,durationSeconds:1.4666519910097122}},{id:`blacksmith.standard:secondary:Struck_StabFront`,semantic:`Struck_StabFront`,status:`resolved`,rawClip:`Axe_Struck_StabFront`,timing:{secondsPerFrame:.03333299979567528,lastFrame:23,durationSeconds:.7666589953005314}},{id:`blacksmith.standard:secondary:Struck_StabFrontDown`,semantic:`Struck_StabFrontDown`,status:`resolved`,rawClip:`Axe_Struck_StabFrontDown`,timing:{secondsPerFrame:.03333299979567528,lastFrame:49,durationSeconds:1.6333169899880886}},{id:`blacksmith.standard:secondary:Struck_Stab_Ninja`,semantic:`Struck_Stab_Ninja`,status:`resolved`,rawClip:`Axe_Struck_Stab_Ninja`,timing:{secondsPerFrame:.03333299979567528,lastFrame:59,durationSeconds:1.9666469879448414}},{id:`blacksmith.standard:secondary:Struck_UpSlide`,semantic:`Struck_UpSlide`,status:`resolved`,rawClip:`Axe_Struck_UpSlide`,timing:{secondsPerFrame:.03333299979567528,lastFrame:23,durationSeconds:.7666589953005314}},{id:`blacksmith.standard:secondary:Swing_Rising`,semantic:`Swing_Rising`,status:`resolved`,rawClip:`Swing_Rising`,timing:{secondsPerFrame:.03333299979567528,lastFrame:19,durationSeconds:.6333269961178303}}]}]},{id:`mage.standard`,classKey:`mage`,form:`standard`,stances:[{id:`primary`,slot:1,resolutions:[{id:`mage.standard:primary:FallDown`,semantic:`FallDown`,status:`resolved`,rawClip:`Wand_FallDown`,timing:{secondsPerFrame:.03333299979567528,lastFrame:48,durationSeconds:1.5999839901924133}},{id:`mage.standard:primary:Rise`,semantic:`Rise`,status:`resolved`,rawClip:`Wand_Rise`,timing:{secondsPerFrame:.03333299979567528,lastFrame:10,durationSeconds:.3333299979567528}},{id:`mage.standard:primary:RollBack`,semantic:`RollBack`,status:`resolved`,rawClip:`Wand_RollBack`,timing:{secondsPerFrame:.03333299979567528,lastFrame:17,durationSeconds:.5666609965264797}},{id:`mage.standard:primary:RollFront`,semantic:`RollFront`,status:`resolved`,rawClip:`Wand_RollFront`,timing:{secondsPerFrame:.03333299979567528,lastFrame:17,durationSeconds:.5666609965264797}},{id:`mage.standard:primary:Struck_Back`,semantic:`Struck_Back`,status:`absent`,rawClip:null,timing:null},{id:`mage.standard:primary:Struck_BackDown`,semantic:`Struck_BackDown`,status:`resolved`,rawClip:`Wand_Struck_BackDown`,timing:{secondsPerFrame:.03333299979567528,lastFrame:32,durationSeconds:1.0666559934616089}},{id:`mage.standard:primary:Struck_DownSlide`,semantic:`Struck_DownSlide`,status:`resolved`,rawClip:`Wand_Struck_DownSlide`,timing:{secondsPerFrame:.03333299979567528,lastFrame:23,durationSeconds:.7666589953005314}},{id:`mage.standard:primary:Struck_Fly_HoldFront_Blacksmith`,semantic:`Struck_Fly_HoldFront_Blacksmith`,status:`resolved`,rawClip:`Wand_Struck_Fly_HoldFront_Blacksmith`,timing:{secondsPerFrame:.03333299979567528,lastFrame:45,durationSeconds:1.4999849908053875}},{id:`mage.standard:primary:Struck_Front`,semantic:`Struck_Front`,status:`absent`,rawClip:null,timing:null},{id:`mage.standard:primary:Struck_FrontDown`,semantic:`Struck_FrontDown`,status:`resolved`,rawClip:`Wand_Struck_FrontDown`,timing:{secondsPerFrame:.03333299979567528,lastFrame:37,durationSeconds:1.2333209924399853}},{id:`mage.standard:primary:Struck_Guard`,semantic:`Struck_Guard`,status:`resolved`,rawClip:`Struck_Guard`,timing:{secondsPerFrame:.03333299979567528,lastFrame:9,durationSeconds:.2999969981610775}},{id:`mage.standard:primary:Struck_HoldBack_Battlebow`,semantic:`Struck_HoldBack_Battlebow`,status:`resolved`,rawClip:`Wand_Struck_HoldBack_Battlebow`,timing:{secondsPerFrame:.03333299979567528,lastFrame:85,durationSeconds:2.8333049826323986}},{id:`mage.standard:primary:Struck_HoldBack_Blacksmith`,semantic:`Struck_HoldBack_Blacksmith`,status:`resolved`,rawClip:`Wand_Struck_HoldBack_Blacksmith`,timing:{secondsPerFrame:.03333299979567528,lastFrame:65,durationSeconds:2.166644986718893}},{id:`mage.standard:primary:Struck_HoldBack_Mage`,semantic:`Struck_HoldBack_Mage`,status:`resolved`,rawClip:`Wand_Struck_HoldBack_Mage`,timing:{secondsPerFrame:.03333299979567528,lastFrame:92,durationSeconds:3.0666359812021255}},{id:`mage.standard:primary:Struck_HoldBack_Ninja`,semantic:`Struck_HoldBack_Ninja`,status:`resolved`,rawClip:`Wand_Struck_HoldBack_Ninja`,timing:{secondsPerFrame:.03333299979567528,lastFrame:150,durationSeconds:4.999949969351292}},{id:`mage.standard:primary:Struck_HoldBack_Swordman`,semantic:`Struck_HoldBack_Swordman`,status:`resolved`,rawClip:`Wand_Struck_HoldBack_Swordman`,timing:{secondsPerFrame:.03333299979567528,lastFrame:91,durationSeconds:3.0333029814064503}},{id:`mage.standard:primary:Struck_HoldFront_Battlebow`,semantic:`Struck_HoldFront_Battlebow`,status:`resolved`,rawClip:`Wand_Struck_HoldFront_Battlebow`,timing:{secondsPerFrame:.03333299979567528,lastFrame:90,durationSeconds:2.999969981610775}},{id:`mage.standard:primary:Struck_HoldFront_Blacksmith`,semantic:`Struck_HoldFront_Blacksmith`,status:`resolved`,rawClip:`Wand_Struck_HoldFront_Blacksmith`,timing:{secondsPerFrame:.03333299979567528,lastFrame:57,durationSeconds:1.8999809883534908}},{id:`mage.standard:primary:Struck_HoldFront_Ninja`,semantic:`Struck_HoldFront_Ninja`,status:`resolved`,rawClip:`Wand_Struck_HoldFront_Ninja`,timing:{secondsPerFrame:.03333299979567528,lastFrame:119,durationSeconds:3.966626975685358}},{id:`mage.standard:primary:Struck_HoldFront_Swordman`,semantic:`Struck_HoldFront_Swordman`,status:`resolved`,rawClip:`Wand_Struck_HoldFront_Swordman`,timing:{secondsPerFrame:.03333299979567528,lastFrame:100,durationSeconds:3.3332999795675278}},{id:`mage.standard:primary:Struck_Left`,semantic:`Struck_Left`,status:`resolved`,rawClip:`Wand_Struck_Left`,timing:{secondsPerFrame:.03333299979567528,lastFrame:23,durationSeconds:.7666589953005314}},{id:`mage.standard:primary:Struck_Raise`,semantic:`Struck_Raise`,status:`resolved`,rawClip:`Wand_Struck_Raise`,timing:{secondsPerFrame:.03333299979567528,lastFrame:48,durationSeconds:1.5999839901924133}},{id:`mage.standard:primary:Struck_Range`,semantic:`Struck_Range`,status:`resolved`,rawClip:`Wand_Struck_Range`,timing:{secondsPerFrame:.03333299979567528,lastFrame:19,durationSeconds:.6333269961178303}},{id:`mage.standard:primary:Struck_Right`,semantic:`Struck_Right`,status:`resolved`,rawClip:`Wand_Struck_Right`,timing:{secondsPerFrame:.03333299979567528,lastFrame:23,durationSeconds:.7666589953005314}},{id:`mage.standard:primary:Struck_SpinLeft`,semantic:`Struck_SpinLeft`,status:`resolved`,rawClip:`Wand_Struck_SpinLeft`,timing:{secondsPerFrame:.03333299979567528,lastFrame:42,durationSeconds:1.3999859914183617}},{id:`mage.standard:primary:Struck_SpinLeftDown`,semantic:`Struck_SpinLeftDown`,status:`resolved`,rawClip:`Wand_Struck_SpinLeftDown`,timing:{secondsPerFrame:.03333299979567528,lastFrame:45,durationSeconds:1.4999849908053875}},{id:`mage.standard:primary:Struck_SpinRight`,semantic:`Struck_SpinRight`,status:`resolved`,rawClip:`Wand_Struck_SpinRight`,timing:{secondsPerFrame:.03333299979567528,lastFrame:42,durationSeconds:1.3999859914183617}},{id:`mage.standard:primary:Struck_SpinRightDown`,semantic:`Struck_SpinRightDown`,status:`resolved`,rawClip:`Wand_Struck_SpinRightDown`,timing:{secondsPerFrame:.03333299979567528,lastFrame:45,durationSeconds:1.4999849908053875}},{id:`mage.standard:primary:Struck_StabBack`,semantic:`Struck_StabBack`,status:`resolved`,rawClip:`Wand_Struck_StabBack`,timing:{secondsPerFrame:.03333299979567528,lastFrame:23,durationSeconds:.7666589953005314}},{id:`mage.standard:primary:Struck_StabBackDown`,semantic:`Struck_StabBackDown`,status:`resolved`,rawClip:`Wand_Struck_StabBackDown`,timing:{secondsPerFrame:.03333299979567528,lastFrame:44,durationSeconds:1.4666519910097122}},{id:`mage.standard:primary:Struck_StabFront`,semantic:`Struck_StabFront`,status:`resolved`,rawClip:`Wand_Struck_StabFront`,timing:{secondsPerFrame:.03333299979567528,lastFrame:23,durationSeconds:.7666589953005314}},{id:`mage.standard:primary:Struck_StabFrontDown`,semantic:`Struck_StabFrontDown`,status:`resolved`,rawClip:`Wand_Struck_StabFrontDown`,timing:{secondsPerFrame:.03333299979567528,lastFrame:49,durationSeconds:1.6333169899880886}},{id:`mage.standard:primary:Struck_Stab_Ninja`,semantic:`Struck_Stab_Ninja`,status:`resolved`,rawClip:`Wand_Struck_Stab_Ninja`,timing:{secondsPerFrame:.03333299979567528,lastFrame:59,durationSeconds:1.9666469879448414}},{id:`mage.standard:primary:Struck_UpSlide`,semantic:`Struck_UpSlide`,status:`resolved`,rawClip:`Wand_Struck_UpSlide`,timing:{secondsPerFrame:.03333299979567528,lastFrame:23,durationSeconds:.7666589953005314}},{id:`mage.standard:primary:Swing_Rising`,semantic:`Swing_Rising`,status:`resolved`,rawClip:`Swing_Rising`,timing:{secondsPerFrame:.03333299979567528,lastFrame:19,durationSeconds:.6333269961178303}}]},{id:`secondary`,slot:2,resolutions:[{id:`mage.standard:secondary:FallDown`,semantic:`FallDown`,status:`resolved`,rawClip:`Mace_FallDown`,timing:{secondsPerFrame:.03333299979567528,lastFrame:48,durationSeconds:1.5999839901924133}},{id:`mage.standard:secondary:Rise`,semantic:`Rise`,status:`resolved`,rawClip:`Mace_Rise`,timing:{secondsPerFrame:.03333299979567528,lastFrame:10,durationSeconds:.3333299979567528}},{id:`mage.standard:secondary:RollBack`,semantic:`RollBack`,status:`resolved`,rawClip:`Mace_RollBack`,timing:{secondsPerFrame:.03333299979567528,lastFrame:17,durationSeconds:.5666609965264797}},{id:`mage.standard:secondary:RollFront`,semantic:`RollFront`,status:`resolved`,rawClip:`Mace_RollFront`,timing:{secondsPerFrame:.03333299979567528,lastFrame:17,durationSeconds:.5666609965264797}},{id:`mage.standard:secondary:Struck_Back`,semantic:`Struck_Back`,status:`absent`,rawClip:null,timing:null},{id:`mage.standard:secondary:Struck_BackDown`,semantic:`Struck_BackDown`,status:`resolved`,rawClip:`Mace_Struck_BackDown`,timing:{secondsPerFrame:.03333299979567528,lastFrame:32,durationSeconds:1.0666559934616089}},{id:`mage.standard:secondary:Struck_DownSlide`,semantic:`Struck_DownSlide`,status:`resolved`,rawClip:`Mace_Struck_DownSlide`,timing:{secondsPerFrame:.03333299979567528,lastFrame:23,durationSeconds:.7666589953005314}},{id:`mage.standard:secondary:Struck_Fly_HoldFront_Blacksmith`,semantic:`Struck_Fly_HoldFront_Blacksmith`,status:`resolved`,rawClip:`Mace_Struck_Fly_HoldFront_Blacksmith`,timing:{secondsPerFrame:.03333299979567528,lastFrame:45,durationSeconds:1.4999849908053875}},{id:`mage.standard:secondary:Struck_Front`,semantic:`Struck_Front`,status:`absent`,rawClip:null,timing:null},{id:`mage.standard:secondary:Struck_FrontDown`,semantic:`Struck_FrontDown`,status:`resolved`,rawClip:`Mace_Struck_FrontDown`,timing:{secondsPerFrame:.03333299979567528,lastFrame:37,durationSeconds:1.2333209924399853}},{id:`mage.standard:secondary:Struck_Guard`,semantic:`Struck_Guard`,status:`resolved`,rawClip:`Struck_Guard`,timing:{secondsPerFrame:.03333299979567528,lastFrame:9,durationSeconds:.2999969981610775}},{id:`mage.standard:secondary:Struck_HoldBack_Battlebow`,semantic:`Struck_HoldBack_Battlebow`,status:`resolved`,rawClip:`Mace_Struck_HoldBack_Battlebow`,timing:{secondsPerFrame:.03333299979567528,lastFrame:85,durationSeconds:2.8333049826323986}},{id:`mage.standard:secondary:Struck_HoldBack_Blacksmith`,semantic:`Struck_HoldBack_Blacksmith`,status:`resolved`,rawClip:`Mace_Struck_HoldBack_Blacksmith`,timing:{secondsPerFrame:.03333299979567528,lastFrame:65,durationSeconds:2.166644986718893}},{id:`mage.standard:secondary:Struck_HoldBack_Mage`,semantic:`Struck_HoldBack_Mage`,status:`resolved`,rawClip:`Mace_Struck_HoldBack_Mage`,timing:{secondsPerFrame:.03333299979567528,lastFrame:92,durationSeconds:3.0666359812021255}},{id:`mage.standard:secondary:Struck_HoldBack_Ninja`,semantic:`Struck_HoldBack_Ninja`,status:`resolved`,rawClip:`Mace_Struck_HoldBack_Ninja`,timing:{secondsPerFrame:.03333299979567528,lastFrame:150,durationSeconds:4.999949969351292}},{id:`mage.standard:secondary:Struck_HoldBack_Swordman`,semantic:`Struck_HoldBack_Swordman`,status:`resolved`,rawClip:`Mace_Struck_HoldBack_Swordman`,timing:{secondsPerFrame:.03333299979567528,lastFrame:91,durationSeconds:3.0333029814064503}},{id:`mage.standard:secondary:Struck_HoldFront_Battlebow`,semantic:`Struck_HoldFront_Battlebow`,status:`resolved`,rawClip:`Mace_Struck_HoldFront_Battlebow`,timing:{secondsPerFrame:.03333299979567528,lastFrame:90,durationSeconds:2.999969981610775}},{id:`mage.standard:secondary:Struck_HoldFront_Blacksmith`,semantic:`Struck_HoldFront_Blacksmith`,status:`resolved`,rawClip:`Mace_Struck_HoldFront_Blacksmith`,timing:{secondsPerFrame:.03333299979567528,lastFrame:57,durationSeconds:1.8999809883534908}},{id:`mage.standard:secondary:Struck_HoldFront_Ninja`,semantic:`Struck_HoldFront_Ninja`,status:`resolved`,rawClip:`Mace_Struck_HoldFront_Ninja`,timing:{secondsPerFrame:.03333299979567528,lastFrame:119,durationSeconds:3.966626975685358}},{id:`mage.standard:secondary:Struck_HoldFront_Swordman`,semantic:`Struck_HoldFront_Swordman`,status:`resolved`,rawClip:`Mace_Struck_HoldFront_Swordman`,timing:{secondsPerFrame:.03333299979567528,lastFrame:100,durationSeconds:3.3332999795675278}},{id:`mage.standard:secondary:Struck_Left`,semantic:`Struck_Left`,status:`resolved`,rawClip:`Mace_Struck_Left`,timing:{secondsPerFrame:.03333299979567528,lastFrame:23,durationSeconds:.7666589953005314}},{id:`mage.standard:secondary:Struck_Raise`,semantic:`Struck_Raise`,status:`resolved`,rawClip:`Mace_Struck_Raise`,timing:{secondsPerFrame:.03333299979567528,lastFrame:48,durationSeconds:1.5999839901924133}},{id:`mage.standard:secondary:Struck_Range`,semantic:`Struck_Range`,status:`resolved`,rawClip:`Mace_Struck_Range`,timing:{secondsPerFrame:.03333299979567528,lastFrame:19,durationSeconds:.6333269961178303}},{id:`mage.standard:secondary:Struck_Right`,semantic:`Struck_Right`,status:`resolved`,rawClip:`Mace_Struck_Right`,timing:{secondsPerFrame:.03333299979567528,lastFrame:23,durationSeconds:.7666589953005314}},{id:`mage.standard:secondary:Struck_SpinLeft`,semantic:`Struck_SpinLeft`,status:`resolved`,rawClip:`Mace_Struck_SpinLeft`,timing:{secondsPerFrame:.03333299979567528,lastFrame:42,durationSeconds:1.3999859914183617}},{id:`mage.standard:secondary:Struck_SpinLeftDown`,semantic:`Struck_SpinLeftDown`,status:`resolved`,rawClip:`Mace_Struck_SpinLeftDown`,timing:{secondsPerFrame:.03333299979567528,lastFrame:45,durationSeconds:1.4999849908053875}},{id:`mage.standard:secondary:Struck_SpinRight`,semantic:`Struck_SpinRight`,status:`resolved`,rawClip:`Mace_Struck_SpinRight`,timing:{secondsPerFrame:.03333299979567528,lastFrame:42,durationSeconds:1.3999859914183617}},{id:`mage.standard:secondary:Struck_SpinRightDown`,semantic:`Struck_SpinRightDown`,status:`resolved`,rawClip:`Mace_Struck_SpinRightDown`,timing:{secondsPerFrame:.03333299979567528,lastFrame:45,durationSeconds:1.4999849908053875}},{id:`mage.standard:secondary:Struck_StabBack`,semantic:`Struck_StabBack`,status:`resolved`,rawClip:`Mace_Struck_StabBack`,timing:{secondsPerFrame:.03333299979567528,lastFrame:23,durationSeconds:.7666589953005314}},{id:`mage.standard:secondary:Struck_StabBackDown`,semantic:`Struck_StabBackDown`,status:`resolved`,rawClip:`Mace_Struck_StabBackDown`,timing:{secondsPerFrame:.03333299979567528,lastFrame:44,durationSeconds:1.4666519910097122}},{id:`mage.standard:secondary:Struck_StabFront`,semantic:`Struck_StabFront`,status:`resolved`,rawClip:`Mace_Struck_StabFront`,timing:{secondsPerFrame:.03333299979567528,lastFrame:23,durationSeconds:.7666589953005314}},{id:`mage.standard:secondary:Struck_StabFrontDown`,semantic:`Struck_StabFrontDown`,status:`resolved`,rawClip:`Mace_Struck_StabFrontDown`,timing:{secondsPerFrame:.03333299979567528,lastFrame:49,durationSeconds:1.6333169899880886}},{id:`mage.standard:secondary:Struck_Stab_Ninja`,semantic:`Struck_Stab_Ninja`,status:`resolved`,rawClip:`Mace_Struck_Stab_Ninja`,timing:{secondsPerFrame:.03333299979567528,lastFrame:59,durationSeconds:1.9666469879448414}},{id:`mage.standard:secondary:Struck_UpSlide`,semantic:`Struck_UpSlide`,status:`resolved`,rawClip:`Mace_Struck_UpSlide`,timing:{secondsPerFrame:.03333299979567528,lastFrame:23,durationSeconds:.7666589953005314}},{id:`mage.standard:secondary:Swing_Rising`,semantic:`Swing_Rising`,status:`resolved`,rawClip:`Swing_Rising`,timing:{secondsPerFrame:.03333299979567528,lastFrame:19,durationSeconds:.6333269961178303}}]}]},{id:`ninja.standard`,classKey:`ninja`,form:`standard`,stances:[{id:`primary`,slot:1,resolutions:[{id:`ninja.standard:primary:FallDown`,semantic:`FallDown`,status:`resolved`,rawClip:`FallDown`,timing:{secondsPerFrame:.03333299979567528,lastFrame:48,durationSeconds:1.5999839901924133}},{id:`ninja.standard:primary:Rise`,semantic:`Rise`,status:`resolved`,rawClip:`Rise`,timing:{secondsPerFrame:.03333299979567528,lastFrame:10,durationSeconds:.3333299979567528}},{id:`ninja.standard:primary:RollBack`,semantic:`RollBack`,status:`resolved`,rawClip:`RollBack`,timing:{secondsPerFrame:.03333299979567528,lastFrame:17,durationSeconds:.5666609965264797}},{id:`ninja.standard:primary:RollFront`,semantic:`RollFront`,status:`resolved`,rawClip:`RollFront`,timing:{secondsPerFrame:.03333299979567528,lastFrame:17,durationSeconds:.5666609965264797}},{id:`ninja.standard:primary:Struck_Back`,semantic:`Struck_Back`,status:`absent`,rawClip:null,timing:null},{id:`ninja.standard:primary:Struck_BackDown`,semantic:`Struck_BackDown`,status:`resolved`,rawClip:`Struck_BackDown`,timing:{secondsPerFrame:.03333299979567528,lastFrame:32,durationSeconds:1.0666559934616089}},{id:`ninja.standard:primary:Struck_DownSlide`,semantic:`Struck_DownSlide`,status:`resolved`,rawClip:`Struck_DownSlide`,timing:{secondsPerFrame:.03333299979567528,lastFrame:23,durationSeconds:.7666589953005314}},{id:`ninja.standard:primary:Struck_Fly_HoldFront_Blacksmith`,semantic:`Struck_Fly_HoldFront_Blacksmith`,status:`resolved`,rawClip:`Struck_Fly_HoldFront_Blacksmith`,timing:{secondsPerFrame:.03333299979567528,lastFrame:43,durationSeconds:1.433318991214037}},{id:`ninja.standard:primary:Struck_Front`,semantic:`Struck_Front`,status:`absent`,rawClip:null,timing:null},{id:`ninja.standard:primary:Struck_FrontDown`,semantic:`Struck_FrontDown`,status:`resolved`,rawClip:`Struck_FrontDown`,timing:{secondsPerFrame:.03333299979567528,lastFrame:37,durationSeconds:1.2333209924399853}},{id:`ninja.standard:primary:Struck_Guard`,semantic:`Struck_Guard`,status:`resolved`,rawClip:`Struck_Guard`,timing:{secondsPerFrame:.03333299979567528,lastFrame:10,durationSeconds:.3333299979567528}},{id:`ninja.standard:primary:Struck_HoldBack_Battlebow`,semantic:`Struck_HoldBack_Battlebow`,status:`resolved`,rawClip:`Struck_HoldBack_Battlebow`,timing:{secondsPerFrame:.03333299979567528,lastFrame:85,durationSeconds:2.8333049826323986}},{id:`ninja.standard:primary:Struck_HoldBack_Blacksmith`,semantic:`Struck_HoldBack_Blacksmith`,status:`resolved`,rawClip:`Struck_HoldBack_Blacksmith`,timing:{secondsPerFrame:.03333299979567528,lastFrame:65,durationSeconds:2.166644986718893}},{id:`ninja.standard:primary:Struck_HoldBack_Mage`,semantic:`Struck_HoldBack_Mage`,status:`resolved`,rawClip:`Struck_HoldBack_Mage`,timing:{secondsPerFrame:.03333299979567528,lastFrame:92,durationSeconds:3.0666359812021255}},{id:`ninja.standard:primary:Struck_HoldBack_Ninja`,semantic:`Struck_HoldBack_Ninja`,status:`resolved`,rawClip:`Struck_HoldBack_Ninja`,timing:{secondsPerFrame:.03333299979567528,lastFrame:150,durationSeconds:4.999949969351292}},{id:`ninja.standard:primary:Struck_HoldBack_Swordman`,semantic:`Struck_HoldBack_Swordman`,status:`resolved`,rawClip:`Struck_HoldBack_Swordman`,timing:{secondsPerFrame:.03333299979567528,lastFrame:91,durationSeconds:3.0333029814064503}},{id:`ninja.standard:primary:Struck_HoldFront_Battlebow`,semantic:`Struck_HoldFront_Battlebow`,status:`resolved`,rawClip:`Struck_HoldFront_Battlebow`,timing:{secondsPerFrame:.03333299979567528,lastFrame:90,durationSeconds:2.999969981610775}},{id:`ninja.standard:primary:Struck_HoldFront_Blacksmith`,semantic:`Struck_HoldFront_Blacksmith`,status:`resolved`,rawClip:`Struck_HoldFront_Blacksmith`,timing:{secondsPerFrame:.03333299979567528,lastFrame:57,durationSeconds:1.8999809883534908}},{id:`ninja.standard:primary:Struck_HoldFront_Ninja`,semantic:`Struck_HoldFront_Ninja`,status:`resolved`,rawClip:`Struck_HoldFront_Ninja`,timing:{secondsPerFrame:.03333299979567528,lastFrame:119,durationSeconds:3.966626975685358}},{id:`ninja.standard:primary:Struck_HoldFront_Swordman`,semantic:`Struck_HoldFront_Swordman`,status:`resolved`,rawClip:`Struck_HoldFront_Swordman`,timing:{secondsPerFrame:.03333299979567528,lastFrame:100,durationSeconds:3.3332999795675278}},{id:`ninja.standard:primary:Struck_Left`,semantic:`Struck_Left`,status:`resolved`,rawClip:`Struck_Left`,timing:{secondsPerFrame:.03333299979567528,lastFrame:23,durationSeconds:.7666589953005314}},{id:`ninja.standard:primary:Struck_Raise`,semantic:`Struck_Raise`,status:`resolved`,rawClip:`Struck_Raise`,timing:{secondsPerFrame:.03333299979567528,lastFrame:48,durationSeconds:1.5999839901924133}},{id:`ninja.standard:primary:Struck_Range`,semantic:`Struck_Range`,status:`resolved`,rawClip:`Struck_Range`,timing:{secondsPerFrame:.03333299979567528,lastFrame:19,durationSeconds:.6333269961178303}},{id:`ninja.standard:primary:Struck_Right`,semantic:`Struck_Right`,status:`resolved`,rawClip:`Struck_Right`,timing:{secondsPerFrame:.03333299979567528,lastFrame:23,durationSeconds:.7666589953005314}},{id:`ninja.standard:primary:Struck_SpinLeft`,semantic:`Struck_SpinLeft`,status:`resolved`,rawClip:`Struck_SpinLeft`,timing:{secondsPerFrame:.03333299979567528,lastFrame:42,durationSeconds:1.3999859914183617}},{id:`ninja.standard:primary:Struck_SpinLeftDown`,semantic:`Struck_SpinLeftDown`,status:`resolved`,rawClip:`Struck_SpinLeftDown`,timing:{secondsPerFrame:.03333299979567528,lastFrame:45,durationSeconds:1.4999849908053875}},{id:`ninja.standard:primary:Struck_SpinRight`,semantic:`Struck_SpinRight`,status:`resolved`,rawClip:`Struck_SpinRight`,timing:{secondsPerFrame:.03333299979567528,lastFrame:42,durationSeconds:1.3999859914183617}},{id:`ninja.standard:primary:Struck_SpinRightDown`,semantic:`Struck_SpinRightDown`,status:`resolved`,rawClip:`Struck_SpinRightDown`,timing:{secondsPerFrame:.03333299979567528,lastFrame:45,durationSeconds:1.4999849908053875}},{id:`ninja.standard:primary:Struck_StabBack`,semantic:`Struck_StabBack`,status:`resolved`,rawClip:`Struck_StabBack`,timing:{secondsPerFrame:.03333299979567528,lastFrame:23,durationSeconds:.7666589953005314}},{id:`ninja.standard:primary:Struck_StabBackDown`,semantic:`Struck_StabBackDown`,status:`resolved`,rawClip:`Struck_StabBackDown`,timing:{secondsPerFrame:.03333299979567528,lastFrame:44,durationSeconds:1.4666519910097122}},{id:`ninja.standard:primary:Struck_StabFront`,semantic:`Struck_StabFront`,status:`resolved`,rawClip:`Struck_StabFront`,timing:{secondsPerFrame:.03333299979567528,lastFrame:23,durationSeconds:.7666589953005314}},{id:`ninja.standard:primary:Struck_StabFrontDown`,semantic:`Struck_StabFrontDown`,status:`resolved`,rawClip:`Struck_StabFrontDown`,timing:{secondsPerFrame:.03333299979567528,lastFrame:49,durationSeconds:1.6333169899880886}},{id:`ninja.standard:primary:Struck_Stab_Ninja`,semantic:`Struck_Stab_Ninja`,status:`resolved`,rawClip:`Struck_Stab_Ninja`,timing:{secondsPerFrame:.03333299979567528,lastFrame:59,durationSeconds:1.9666469879448414}},{id:`ninja.standard:primary:Struck_UpSlide`,semantic:`Struck_UpSlide`,status:`resolved`,rawClip:`Struck_UpSlide`,timing:{secondsPerFrame:.03333299979567528,lastFrame:23,durationSeconds:.7666589953005314}},{id:`ninja.standard:primary:Swing_Rising`,semantic:`Swing_Rising`,status:`resolved`,rawClip:`Swing_Rising`,timing:{secondsPerFrame:.03333299979567528,lastFrame:19,durationSeconds:.6333269961178303}}]},{id:`secondary`,slot:2,resolutions:[{id:`ninja.standard:secondary:FallDown`,semantic:`FallDown`,status:`resolved`,rawClip:`FallDown`,timing:{secondsPerFrame:.03333299979567528,lastFrame:48,durationSeconds:1.5999839901924133}},{id:`ninja.standard:secondary:Rise`,semantic:`Rise`,status:`resolved`,rawClip:`Rise`,timing:{secondsPerFrame:.03333299979567528,lastFrame:10,durationSeconds:.3333299979567528}},{id:`ninja.standard:secondary:RollBack`,semantic:`RollBack`,status:`resolved`,rawClip:`RollBack`,timing:{secondsPerFrame:.03333299979567528,lastFrame:17,durationSeconds:.5666609965264797}},{id:`ninja.standard:secondary:RollFront`,semantic:`RollFront`,status:`resolved`,rawClip:`RollFront`,timing:{secondsPerFrame:.03333299979567528,lastFrame:17,durationSeconds:.5666609965264797}},{id:`ninja.standard:secondary:Struck_Back`,semantic:`Struck_Back`,status:`absent`,rawClip:null,timing:null},{id:`ninja.standard:secondary:Struck_BackDown`,semantic:`Struck_BackDown`,status:`resolved`,rawClip:`Struck_BackDown`,timing:{secondsPerFrame:.03333299979567528,lastFrame:32,durationSeconds:1.0666559934616089}},{id:`ninja.standard:secondary:Struck_DownSlide`,semantic:`Struck_DownSlide`,status:`resolved`,rawClip:`Struck_DownSlide`,timing:{secondsPerFrame:.03333299979567528,lastFrame:23,durationSeconds:.7666589953005314}},{id:`ninja.standard:secondary:Struck_Fly_HoldFront_Blacksmith`,semantic:`Struck_Fly_HoldFront_Blacksmith`,status:`resolved`,rawClip:`Struck_Fly_HoldFront_Blacksmith`,timing:{secondsPerFrame:.03333299979567528,lastFrame:43,durationSeconds:1.433318991214037}},{id:`ninja.standard:secondary:Struck_Front`,semantic:`Struck_Front`,status:`absent`,rawClip:null,timing:null},{id:`ninja.standard:secondary:Struck_FrontDown`,semantic:`Struck_FrontDown`,status:`resolved`,rawClip:`Struck_FrontDown`,timing:{secondsPerFrame:.03333299979567528,lastFrame:37,durationSeconds:1.2333209924399853}},{id:`ninja.standard:secondary:Struck_Guard`,semantic:`Struck_Guard`,status:`resolved`,rawClip:`Struck_Guard`,timing:{secondsPerFrame:.03333299979567528,lastFrame:10,durationSeconds:.3333299979567528}},{id:`ninja.standard:secondary:Struck_HoldBack_Battlebow`,semantic:`Struck_HoldBack_Battlebow`,status:`resolved`,rawClip:`Struck_HoldBack_Battlebow`,timing:{secondsPerFrame:.03333299979567528,lastFrame:85,durationSeconds:2.8333049826323986}},{id:`ninja.standard:secondary:Struck_HoldBack_Blacksmith`,semantic:`Struck_HoldBack_Blacksmith`,status:`resolved`,rawClip:`Struck_HoldBack_Blacksmith`,timing:{secondsPerFrame:.03333299979567528,lastFrame:65,durationSeconds:2.166644986718893}},{id:`ninja.standard:secondary:Struck_HoldBack_Mage`,semantic:`Struck_HoldBack_Mage`,status:`resolved`,rawClip:`Struck_HoldBack_Mage`,timing:{secondsPerFrame:.03333299979567528,lastFrame:92,durationSeconds:3.0666359812021255}},{id:`ninja.standard:secondary:Struck_HoldBack_Ninja`,semantic:`Struck_HoldBack_Ninja`,status:`resolved`,rawClip:`Struck_HoldBack_Ninja`,timing:{secondsPerFrame:.03333299979567528,lastFrame:150,durationSeconds:4.999949969351292}},{id:`ninja.standard:secondary:Struck_HoldBack_Swordman`,semantic:`Struck_HoldBack_Swordman`,status:`resolved`,rawClip:`Struck_HoldBack_Swordman`,timing:{secondsPerFrame:.03333299979567528,lastFrame:91,durationSeconds:3.0333029814064503}},{id:`ninja.standard:secondary:Struck_HoldFront_Battlebow`,semantic:`Struck_HoldFront_Battlebow`,status:`resolved`,rawClip:`Struck_HoldFront_Battlebow`,timing:{secondsPerFrame:.03333299979567528,lastFrame:90,durationSeconds:2.999969981610775}},{id:`ninja.standard:secondary:Struck_HoldFront_Blacksmith`,semantic:`Struck_HoldFront_Blacksmith`,status:`resolved`,rawClip:`Struck_HoldFront_Blacksmith`,timing:{secondsPerFrame:.03333299979567528,lastFrame:57,durationSeconds:1.8999809883534908}},{id:`ninja.standard:secondary:Struck_HoldFront_Ninja`,semantic:`Struck_HoldFront_Ninja`,status:`resolved`,rawClip:`Struck_HoldFront_Ninja`,timing:{secondsPerFrame:.03333299979567528,lastFrame:119,durationSeconds:3.966626975685358}},{id:`ninja.standard:secondary:Struck_HoldFront_Swordman`,semantic:`Struck_HoldFront_Swordman`,status:`resolved`,rawClip:`Struck_HoldFront_Swordman`,timing:{secondsPerFrame:.03333299979567528,lastFrame:100,durationSeconds:3.3332999795675278}},{id:`ninja.standard:secondary:Struck_Left`,semantic:`Struck_Left`,status:`resolved`,rawClip:`Struck_Left`,timing:{secondsPerFrame:.03333299979567528,lastFrame:23,durationSeconds:.7666589953005314}},{id:`ninja.standard:secondary:Struck_Raise`,semantic:`Struck_Raise`,status:`resolved`,rawClip:`Struck_Raise`,timing:{secondsPerFrame:.03333299979567528,lastFrame:48,durationSeconds:1.5999839901924133}},{id:`ninja.standard:secondary:Struck_Range`,semantic:`Struck_Range`,status:`resolved`,rawClip:`Struck_Range`,timing:{secondsPerFrame:.03333299979567528,lastFrame:19,durationSeconds:.6333269961178303}},{id:`ninja.standard:secondary:Struck_Right`,semantic:`Struck_Right`,status:`resolved`,rawClip:`Struck_Right`,timing:{secondsPerFrame:.03333299979567528,lastFrame:23,durationSeconds:.7666589953005314}},{id:`ninja.standard:secondary:Struck_SpinLeft`,semantic:`Struck_SpinLeft`,status:`resolved`,rawClip:`Struck_SpinLeft`,timing:{secondsPerFrame:.03333299979567528,lastFrame:42,durationSeconds:1.3999859914183617}},{id:`ninja.standard:secondary:Struck_SpinLeftDown`,semantic:`Struck_SpinLeftDown`,status:`resolved`,rawClip:`Struck_SpinLeftDown`,timing:{secondsPerFrame:.03333299979567528,lastFrame:45,durationSeconds:1.4999849908053875}},{id:`ninja.standard:secondary:Struck_SpinRight`,semantic:`Struck_SpinRight`,status:`resolved`,rawClip:`Struck_SpinRight`,timing:{secondsPerFrame:.03333299979567528,lastFrame:42,durationSeconds:1.3999859914183617}},{id:`ninja.standard:secondary:Struck_SpinRightDown`,semantic:`Struck_SpinRightDown`,status:`resolved`,rawClip:`Struck_SpinRightDown`,timing:{secondsPerFrame:.03333299979567528,lastFrame:45,durationSeconds:1.4999849908053875}},{id:`ninja.standard:secondary:Struck_StabBack`,semantic:`Struck_StabBack`,status:`resolved`,rawClip:`Struck_StabBack`,timing:{secondsPerFrame:.03333299979567528,lastFrame:23,durationSeconds:.7666589953005314}},{id:`ninja.standard:secondary:Struck_StabBackDown`,semantic:`Struck_StabBackDown`,status:`resolved`,rawClip:`Struck_StabBackDown`,timing:{secondsPerFrame:.03333299979567528,lastFrame:44,durationSeconds:1.4666519910097122}},{id:`ninja.standard:secondary:Struck_StabFront`,semantic:`Struck_StabFront`,status:`resolved`,rawClip:`Struck_StabFront`,timing:{secondsPerFrame:.03333299979567528,lastFrame:23,durationSeconds:.7666589953005314}},{id:`ninja.standard:secondary:Struck_StabFrontDown`,semantic:`Struck_StabFrontDown`,status:`resolved`,rawClip:`Struck_StabFrontDown`,timing:{secondsPerFrame:.03333299979567528,lastFrame:49,durationSeconds:1.6333169899880886}},{id:`ninja.standard:secondary:Struck_Stab_Ninja`,semantic:`Struck_Stab_Ninja`,status:`resolved`,rawClip:`Struck_Stab_Ninja`,timing:{secondsPerFrame:.03333299979567528,lastFrame:59,durationSeconds:1.9666469879448414}},{id:`ninja.standard:secondary:Struck_UpSlide`,semantic:`Struck_UpSlide`,status:`resolved`,rawClip:`Struck_UpSlide`,timing:{secondsPerFrame:.03333299979567528,lastFrame:23,durationSeconds:.7666589953005314}},{id:`ninja.standard:secondary:Swing_Rising`,semantic:`Swing_Rising`,status:`resolved`,rawClip:`Swing_Rising`,timing:{secondsPerFrame:.03333299979567528,lastFrame:19,durationSeconds:.6333269961178303}}]}]},{id:`sword.chaos`,classKey:`swordman`,form:`chaos`,stances:[{id:`chaos`,slot:1,resolutions:[{id:`sword.chaos:chaos:FallDown`,semantic:`FallDown`,status:`resolved`,rawClip:`FallDown`,timing:{secondsPerFrame:.03333299979567528,lastFrame:24,durationSeconds:.7999919950962067}},{id:`sword.chaos:chaos:Rise`,semantic:`Rise`,status:`absent`,rawClip:null,timing:null},{id:`sword.chaos:chaos:RollBack`,semantic:`RollBack`,status:`absent`,rawClip:null,timing:null},{id:`sword.chaos:chaos:RollFront`,semantic:`RollFront`,status:`absent`,rawClip:null,timing:null},{id:`sword.chaos:chaos:Struck_Back`,semantic:`Struck_Back`,status:`absent`,rawClip:null,timing:null},{id:`sword.chaos:chaos:Struck_BackDown`,semantic:`Struck_BackDown`,status:`absent`,rawClip:null,timing:null},{id:`sword.chaos:chaos:Struck_DownSlide`,semantic:`Struck_DownSlide`,status:`resolved`,rawClip:`Struck_DownSlide`,timing:{secondsPerFrame:.03333299979567528,lastFrame:11,durationSeconds:.36666299775242805}},{id:`sword.chaos:chaos:Struck_Fly_HoldFront_Blacksmith`,semantic:`Struck_Fly_HoldFront_Blacksmith`,status:`absent`,rawClip:null,timing:null},{id:`sword.chaos:chaos:Struck_Front`,semantic:`Struck_Front`,status:`absent`,rawClip:null,timing:null},{id:`sword.chaos:chaos:Struck_FrontDown`,semantic:`Struck_FrontDown`,status:`absent`,rawClip:null,timing:null},{id:`sword.chaos:chaos:Struck_Guard`,semantic:`Struck_Guard`,status:`resolved`,rawClip:`Struck_Guard`,timing:{secondsPerFrame:.03333299979567528,lastFrame:6,durationSeconds:.19999799877405167}},{id:`sword.chaos:chaos:Struck_HoldBack_Battlebow`,semantic:`Struck_HoldBack_Battlebow`,status:`absent`,rawClip:null,timing:null},{id:`sword.chaos:chaos:Struck_HoldBack_Blacksmith`,semantic:`Struck_HoldBack_Blacksmith`,status:`absent`,rawClip:null,timing:null},{id:`sword.chaos:chaos:Struck_HoldBack_Mage`,semantic:`Struck_HoldBack_Mage`,status:`absent`,rawClip:null,timing:null},{id:`sword.chaos:chaos:Struck_HoldBack_Ninja`,semantic:`Struck_HoldBack_Ninja`,status:`absent`,rawClip:null,timing:null},{id:`sword.chaos:chaos:Struck_HoldBack_Swordman`,semantic:`Struck_HoldBack_Swordman`,status:`absent`,rawClip:null,timing:null},{id:`sword.chaos:chaos:Struck_HoldFront_Battlebow`,semantic:`Struck_HoldFront_Battlebow`,status:`absent`,rawClip:null,timing:null},{id:`sword.chaos:chaos:Struck_HoldFront_Blacksmith`,semantic:`Struck_HoldFront_Blacksmith`,status:`absent`,rawClip:null,timing:null},{id:`sword.chaos:chaos:Struck_HoldFront_Ninja`,semantic:`Struck_HoldFront_Ninja`,status:`absent`,rawClip:null,timing:null},{id:`sword.chaos:chaos:Struck_HoldFront_Swordman`,semantic:`Struck_HoldFront_Swordman`,status:`absent`,rawClip:null,timing:null},{id:`sword.chaos:chaos:Struck_Left`,semantic:`Struck_Left`,status:`resolved`,rawClip:`Struck_Left`,timing:{secondsPerFrame:.03333299979567528,lastFrame:11,durationSeconds:.36666299775242805}},{id:`sword.chaos:chaos:Struck_Raise`,semantic:`Struck_Raise`,status:`absent`,rawClip:null,timing:null},{id:`sword.chaos:chaos:Struck_Range`,semantic:`Struck_Range`,status:`resolved`,rawClip:`Struck_Range`,timing:{secondsPerFrame:.03333299979567528,lastFrame:11,durationSeconds:.36666299775242805}},{id:`sword.chaos:chaos:Struck_Right`,semantic:`Struck_Right`,status:`resolved`,rawClip:`Struck_Right`,timing:{secondsPerFrame:.03333299979567528,lastFrame:11,durationSeconds:.36666299775242805}},{id:`sword.chaos:chaos:Struck_SpinLeft`,semantic:`Struck_SpinLeft`,status:`absent`,rawClip:null,timing:null},{id:`sword.chaos:chaos:Struck_SpinLeftDown`,semantic:`Struck_SpinLeftDown`,status:`absent`,rawClip:null,timing:null},{id:`sword.chaos:chaos:Struck_SpinRight`,semantic:`Struck_SpinRight`,status:`absent`,rawClip:null,timing:null},{id:`sword.chaos:chaos:Struck_SpinRightDown`,semantic:`Struck_SpinRightDown`,status:`absent`,rawClip:null,timing:null},{id:`sword.chaos:chaos:Struck_StabBack`,semantic:`Struck_StabBack`,status:`resolved`,rawClip:`Struck_StabBack`,timing:{secondsPerFrame:.03333299979567528,lastFrame:11,durationSeconds:.36666299775242805}},{id:`sword.chaos:chaos:Struck_StabBackDown`,semantic:`Struck_StabBackDown`,status:`absent`,rawClip:null,timing:null},{id:`sword.chaos:chaos:Struck_StabFront`,semantic:`Struck_StabFront`,status:`resolved`,rawClip:`Struck_StabFront`,timing:{secondsPerFrame:.03333299979567528,lastFrame:11,durationSeconds:.36666299775242805}},{id:`sword.chaos:chaos:Struck_StabFrontDown`,semantic:`Struck_StabFrontDown`,status:`absent`,rawClip:null,timing:null},{id:`sword.chaos:chaos:Struck_Stab_Ninja`,semantic:`Struck_Stab_Ninja`,status:`absent`,rawClip:null,timing:null},{id:`sword.chaos:chaos:Struck_UpSlide`,semantic:`Struck_UpSlide`,status:`resolved`,rawClip:`Struck_UpSlide`,timing:{secondsPerFrame:.03333299979567528,lastFrame:11,durationSeconds:.36666299775242805}},{id:`sword.chaos:chaos:Swing_Rising`,semantic:`Swing_Rising`,status:`absent`,rawClip:null,timing:null}]}]},{id:`battlebow.chaos`,classKey:`archer`,form:`chaos`,stances:[{id:`chaos`,slot:2,resolutions:[{id:`battlebow.chaos:chaos:FallDown`,semantic:`FallDown`,status:`resolved`,rawClip:`Bow_FallDown`,timing:{secondsPerFrame:.03333299979567528,lastFrame:20,durationSeconds:.6666599959135056}},{id:`battlebow.chaos:chaos:Rise`,semantic:`Rise`,status:`absent`,rawClip:null,timing:null},{id:`battlebow.chaos:chaos:RollBack`,semantic:`RollBack`,status:`absent`,rawClip:null,timing:null},{id:`battlebow.chaos:chaos:RollFront`,semantic:`RollFront`,status:`absent`,rawClip:null,timing:null},{id:`battlebow.chaos:chaos:Struck_Back`,semantic:`Struck_Back`,status:`absent`,rawClip:null,timing:null},{id:`battlebow.chaos:chaos:Struck_BackDown`,semantic:`Struck_BackDown`,status:`absent`,rawClip:null,timing:null},{id:`battlebow.chaos:chaos:Struck_DownSlide`,semantic:`Struck_DownSlide`,status:`resolved`,rawClip:`Bow_Struck_DownSlide`,timing:{secondsPerFrame:.03333299979567528,lastFrame:11,durationSeconds:.36666299775242805}},{id:`battlebow.chaos:chaos:Struck_Fly_HoldFront_Blacksmith`,semantic:`Struck_Fly_HoldFront_Blacksmith`,status:`absent`,rawClip:null,timing:null},{id:`battlebow.chaos:chaos:Struck_Front`,semantic:`Struck_Front`,status:`absent`,rawClip:null,timing:null},{id:`battlebow.chaos:chaos:Struck_FrontDown`,semantic:`Struck_FrontDown`,status:`absent`,rawClip:null,timing:null},{id:`battlebow.chaos:chaos:Struck_Guard`,semantic:`Struck_Guard`,status:`resolved`,rawClip:`Struck_Guard`,timing:{secondsPerFrame:.03333299979567528,lastFrame:10,durationSeconds:.3333299979567528}},{id:`battlebow.chaos:chaos:Struck_HoldBack_Battlebow`,semantic:`Struck_HoldBack_Battlebow`,status:`absent`,rawClip:null,timing:null},{id:`battlebow.chaos:chaos:Struck_HoldBack_Blacksmith`,semantic:`Struck_HoldBack_Blacksmith`,status:`absent`,rawClip:null,timing:null},{id:`battlebow.chaos:chaos:Struck_HoldBack_Mage`,semantic:`Struck_HoldBack_Mage`,status:`absent`,rawClip:null,timing:null},{id:`battlebow.chaos:chaos:Struck_HoldBack_Ninja`,semantic:`Struck_HoldBack_Ninja`,status:`absent`,rawClip:null,timing:null},{id:`battlebow.chaos:chaos:Struck_HoldBack_Swordman`,semantic:`Struck_HoldBack_Swordman`,status:`absent`,rawClip:null,timing:null},{id:`battlebow.chaos:chaos:Struck_HoldFront_Battlebow`,semantic:`Struck_HoldFront_Battlebow`,status:`absent`,rawClip:null,timing:null},{id:`battlebow.chaos:chaos:Struck_HoldFront_Blacksmith`,semantic:`Struck_HoldFront_Blacksmith`,status:`absent`,rawClip:null,timing:null},{id:`battlebow.chaos:chaos:Struck_HoldFront_Ninja`,semantic:`Struck_HoldFront_Ninja`,status:`absent`,rawClip:null,timing:null},{id:`battlebow.chaos:chaos:Struck_HoldFront_Swordman`,semantic:`Struck_HoldFront_Swordman`,status:`absent`,rawClip:null,timing:null},{id:`battlebow.chaos:chaos:Struck_Left`,semantic:`Struck_Left`,status:`resolved`,rawClip:`Bow_Struck_Left`,timing:{secondsPerFrame:.03333299979567528,lastFrame:11,durationSeconds:.36666299775242805}},{id:`battlebow.chaos:chaos:Struck_Raise`,semantic:`Struck_Raise`,status:`absent`,rawClip:null,timing:null},{id:`battlebow.chaos:chaos:Struck_Range`,semantic:`Struck_Range`,status:`resolved`,rawClip:`Bow_Struck_Range`,timing:{secondsPerFrame:.03333299979567528,lastFrame:11,durationSeconds:.36666299775242805}},{id:`battlebow.chaos:chaos:Struck_Right`,semantic:`Struck_Right`,status:`resolved`,rawClip:`Bow_Struck_Right`,timing:{secondsPerFrame:.03333299979567528,lastFrame:11,durationSeconds:.36666299775242805}},{id:`battlebow.chaos:chaos:Struck_SpinLeft`,semantic:`Struck_SpinLeft`,status:`absent`,rawClip:null,timing:null},{id:`battlebow.chaos:chaos:Struck_SpinLeftDown`,semantic:`Struck_SpinLeftDown`,status:`absent`,rawClip:null,timing:null},{id:`battlebow.chaos:chaos:Struck_SpinRight`,semantic:`Struck_SpinRight`,status:`absent`,rawClip:null,timing:null},{id:`battlebow.chaos:chaos:Struck_SpinRightDown`,semantic:`Struck_SpinRightDown`,status:`absent`,rawClip:null,timing:null},{id:`battlebow.chaos:chaos:Struck_StabBack`,semantic:`Struck_StabBack`,status:`resolved`,rawClip:`Bow_Struck_StabBack`,timing:{secondsPerFrame:.03333299979567528,lastFrame:11,durationSeconds:.36666299775242805}},{id:`battlebow.chaos:chaos:Struck_StabBackDown`,semantic:`Struck_StabBackDown`,status:`absent`,rawClip:null,timing:null},{id:`battlebow.chaos:chaos:Struck_StabFront`,semantic:`Struck_StabFront`,status:`resolved`,rawClip:`Bow_Struck_StabFront`,timing:{secondsPerFrame:.03333299979567528,lastFrame:11,durationSeconds:.36666299775242805}},{id:`battlebow.chaos:chaos:Struck_StabFrontDown`,semantic:`Struck_StabFrontDown`,status:`absent`,rawClip:null,timing:null},{id:`battlebow.chaos:chaos:Struck_Stab_Ninja`,semantic:`Struck_Stab_Ninja`,status:`absent`,rawClip:null,timing:null},{id:`battlebow.chaos:chaos:Struck_UpSlide`,semantic:`Struck_UpSlide`,status:`resolved`,rawClip:`Bow_Struck_UpSlide`,timing:{secondsPerFrame:.03333299979567528,lastFrame:11,durationSeconds:.36666299775242805}},{id:`battlebow.chaos:chaos:Swing_Rising`,semantic:`Swing_Rising`,status:`absent`,rawClip:null,timing:null}]}]},{id:`blacksmith.chaos`,classKey:`blacksmith`,form:`chaos`,stances:[{id:`chaos`,slot:1,resolutions:[{id:`blacksmith.chaos:chaos:FallDown`,semantic:`FallDown`,status:`resolved`,rawClip:`Maul_FallDown`,timing:{secondsPerFrame:.03333299979567528,lastFrame:20,durationSeconds:.6666599959135056}},{id:`blacksmith.chaos:chaos:Rise`,semantic:`Rise`,status:`absent`,rawClip:null,timing:null},{id:`blacksmith.chaos:chaos:RollBack`,semantic:`RollBack`,status:`absent`,rawClip:null,timing:null},{id:`blacksmith.chaos:chaos:RollFront`,semantic:`RollFront`,status:`absent`,rawClip:null,timing:null},{id:`blacksmith.chaos:chaos:Struck_Back`,semantic:`Struck_Back`,status:`absent`,rawClip:null,timing:null},{id:`blacksmith.chaos:chaos:Struck_BackDown`,semantic:`Struck_BackDown`,status:`absent`,rawClip:null,timing:null},{id:`blacksmith.chaos:chaos:Struck_DownSlide`,semantic:`Struck_DownSlide`,status:`resolved`,rawClip:`Maul_Struck_DownSlide`,timing:{secondsPerFrame:.03333299979567528,lastFrame:11,durationSeconds:.36666299775242805}},{id:`blacksmith.chaos:chaos:Struck_Fly_HoldFront_Blacksmith`,semantic:`Struck_Fly_HoldFront_Blacksmith`,status:`absent`,rawClip:null,timing:null},{id:`blacksmith.chaos:chaos:Struck_Front`,semantic:`Struck_Front`,status:`absent`,rawClip:null,timing:null},{id:`blacksmith.chaos:chaos:Struck_FrontDown`,semantic:`Struck_FrontDown`,status:`absent`,rawClip:null,timing:null},{id:`blacksmith.chaos:chaos:Struck_Guard`,semantic:`Struck_Guard`,status:`resolved`,rawClip:`Struck_Guard`,timing:{secondsPerFrame:.03333299979567528,lastFrame:10,durationSeconds:.3333299979567528}},{id:`blacksmith.chaos:chaos:Struck_HoldBack_Battlebow`,semantic:`Struck_HoldBack_Battlebow`,status:`absent`,rawClip:null,timing:null},{id:`blacksmith.chaos:chaos:Struck_HoldBack_Blacksmith`,semantic:`Struck_HoldBack_Blacksmith`,status:`absent`,rawClip:null,timing:null},{id:`blacksmith.chaos:chaos:Struck_HoldBack_Mage`,semantic:`Struck_HoldBack_Mage`,status:`absent`,rawClip:null,timing:null},{id:`blacksmith.chaos:chaos:Struck_HoldBack_Ninja`,semantic:`Struck_HoldBack_Ninja`,status:`absent`,rawClip:null,timing:null},{id:`blacksmith.chaos:chaos:Struck_HoldBack_Swordman`,semantic:`Struck_HoldBack_Swordman`,status:`absent`,rawClip:null,timing:null},{id:`blacksmith.chaos:chaos:Struck_HoldFront_Battlebow`,semantic:`Struck_HoldFront_Battlebow`,status:`absent`,rawClip:null,timing:null},{id:`blacksmith.chaos:chaos:Struck_HoldFront_Blacksmith`,semantic:`Struck_HoldFront_Blacksmith`,status:`absent`,rawClip:null,timing:null},{id:`blacksmith.chaos:chaos:Struck_HoldFront_Ninja`,semantic:`Struck_HoldFront_Ninja`,status:`absent`,rawClip:null,timing:null},{id:`blacksmith.chaos:chaos:Struck_HoldFront_Swordman`,semantic:`Struck_HoldFront_Swordman`,status:`absent`,rawClip:null,timing:null},{id:`blacksmith.chaos:chaos:Struck_Left`,semantic:`Struck_Left`,status:`resolved`,rawClip:`Maul_Struck_Left`,timing:{secondsPerFrame:.03333299979567528,lastFrame:11,durationSeconds:.36666299775242805}},{id:`blacksmith.chaos:chaos:Struck_Raise`,semantic:`Struck_Raise`,status:`absent`,rawClip:null,timing:null},{id:`blacksmith.chaos:chaos:Struck_Range`,semantic:`Struck_Range`,status:`resolved`,rawClip:`Maul_Struck_Range`,timing:{secondsPerFrame:.03333299979567528,lastFrame:11,durationSeconds:.36666299775242805}},{id:`blacksmith.chaos:chaos:Struck_Right`,semantic:`Struck_Right`,status:`resolved`,rawClip:`Maul_Struck_Right`,timing:{secondsPerFrame:.03333299979567528,lastFrame:11,durationSeconds:.36666299775242805}},{id:`blacksmith.chaos:chaos:Struck_SpinLeft`,semantic:`Struck_SpinLeft`,status:`absent`,rawClip:null,timing:null},{id:`blacksmith.chaos:chaos:Struck_SpinLeftDown`,semantic:`Struck_SpinLeftDown`,status:`absent`,rawClip:null,timing:null},{id:`blacksmith.chaos:chaos:Struck_SpinRight`,semantic:`Struck_SpinRight`,status:`absent`,rawClip:null,timing:null},{id:`blacksmith.chaos:chaos:Struck_SpinRightDown`,semantic:`Struck_SpinRightDown`,status:`absent`,rawClip:null,timing:null},{id:`blacksmith.chaos:chaos:Struck_StabBack`,semantic:`Struck_StabBack`,status:`resolved`,rawClip:`Maul_Struck_StabBack`,timing:{secondsPerFrame:.03333299979567528,lastFrame:11,durationSeconds:.36666299775242805}},{id:`blacksmith.chaos:chaos:Struck_StabBackDown`,semantic:`Struck_StabBackDown`,status:`absent`,rawClip:null,timing:null},{id:`blacksmith.chaos:chaos:Struck_StabFront`,semantic:`Struck_StabFront`,status:`resolved`,rawClip:`Maul_Struck_StabFront`,timing:{secondsPerFrame:.03333299979567528,lastFrame:11,durationSeconds:.36666299775242805}},{id:`blacksmith.chaos:chaos:Struck_StabFrontDown`,semantic:`Struck_StabFrontDown`,status:`absent`,rawClip:null,timing:null},{id:`blacksmith.chaos:chaos:Struck_Stab_Ninja`,semantic:`Struck_Stab_Ninja`,status:`absent`,rawClip:null,timing:null},{id:`blacksmith.chaos:chaos:Struck_UpSlide`,semantic:`Struck_UpSlide`,status:`resolved`,rawClip:`Maul_Struck_UpSlide`,timing:{secondsPerFrame:.03333299979567528,lastFrame:11,durationSeconds:.36666299775242805}},{id:`blacksmith.chaos:chaos:Swing_Rising`,semantic:`Swing_Rising`,status:`absent`,rawClip:null,timing:null}]}]},{id:`mage.chaos`,classKey:`mage`,form:`chaos`,stances:[{id:`chaos`,slot:1,resolutions:[{id:`mage.chaos:chaos:FallDown`,semantic:`FallDown`,status:`resolved`,rawClip:`Wand_FallDown`,timing:{secondsPerFrame:.03333299979567528,lastFrame:19,durationSeconds:.6333269961178303}},{id:`mage.chaos:chaos:Rise`,semantic:`Rise`,status:`absent`,rawClip:null,timing:null},{id:`mage.chaos:chaos:RollBack`,semantic:`RollBack`,status:`absent`,rawClip:null,timing:null},{id:`mage.chaos:chaos:RollFront`,semantic:`RollFront`,status:`absent`,rawClip:null,timing:null},{id:`mage.chaos:chaos:Struck_Back`,semantic:`Struck_Back`,status:`absent`,rawClip:null,timing:null},{id:`mage.chaos:chaos:Struck_BackDown`,semantic:`Struck_BackDown`,status:`absent`,rawClip:null,timing:null},{id:`mage.chaos:chaos:Struck_DownSlide`,semantic:`Struck_DownSlide`,status:`resolved`,rawClip:`Wand_Struck_DownSlide`,timing:{secondsPerFrame:.03333299979567528,lastFrame:11,durationSeconds:.36666299775242805}},{id:`mage.chaos:chaos:Struck_Fly_HoldFront_Blacksmith`,semantic:`Struck_Fly_HoldFront_Blacksmith`,status:`absent`,rawClip:null,timing:null},{id:`mage.chaos:chaos:Struck_Front`,semantic:`Struck_Front`,status:`absent`,rawClip:null,timing:null},{id:`mage.chaos:chaos:Struck_FrontDown`,semantic:`Struck_FrontDown`,status:`absent`,rawClip:null,timing:null},{id:`mage.chaos:chaos:Struck_Guard`,semantic:`Struck_Guard`,status:`resolved`,rawClip:`Struck_Guard`,timing:{secondsPerFrame:.03333299979567528,lastFrame:10,durationSeconds:.3333299979567528}},{id:`mage.chaos:chaos:Struck_HoldBack_Battlebow`,semantic:`Struck_HoldBack_Battlebow`,status:`absent`,rawClip:null,timing:null},{id:`mage.chaos:chaos:Struck_HoldBack_Blacksmith`,semantic:`Struck_HoldBack_Blacksmith`,status:`absent`,rawClip:null,timing:null},{id:`mage.chaos:chaos:Struck_HoldBack_Mage`,semantic:`Struck_HoldBack_Mage`,status:`absent`,rawClip:null,timing:null},{id:`mage.chaos:chaos:Struck_HoldBack_Ninja`,semantic:`Struck_HoldBack_Ninja`,status:`absent`,rawClip:null,timing:null},{id:`mage.chaos:chaos:Struck_HoldBack_Swordman`,semantic:`Struck_HoldBack_Swordman`,status:`absent`,rawClip:null,timing:null},{id:`mage.chaos:chaos:Struck_HoldFront_Battlebow`,semantic:`Struck_HoldFront_Battlebow`,status:`absent`,rawClip:null,timing:null},{id:`mage.chaos:chaos:Struck_HoldFront_Blacksmith`,semantic:`Struck_HoldFront_Blacksmith`,status:`absent`,rawClip:null,timing:null},{id:`mage.chaos:chaos:Struck_HoldFront_Ninja`,semantic:`Struck_HoldFront_Ninja`,status:`absent`,rawClip:null,timing:null},{id:`mage.chaos:chaos:Struck_HoldFront_Swordman`,semantic:`Struck_HoldFront_Swordman`,status:`absent`,rawClip:null,timing:null},{id:`mage.chaos:chaos:Struck_Left`,semantic:`Struck_Left`,status:`resolved`,rawClip:`Wand_Struck_Left`,timing:{secondsPerFrame:.03333299979567528,lastFrame:11,durationSeconds:.36666299775242805}},{id:`mage.chaos:chaos:Struck_Raise`,semantic:`Struck_Raise`,status:`absent`,rawClip:null,timing:null},{id:`mage.chaos:chaos:Struck_Range`,semantic:`Struck_Range`,status:`resolved`,rawClip:`Wand_Struck_Range`,timing:{secondsPerFrame:.03333299979567528,lastFrame:11,durationSeconds:.36666299775242805}},{id:`mage.chaos:chaos:Struck_Right`,semantic:`Struck_Right`,status:`resolved`,rawClip:`Wand_Struck_Right`,timing:{secondsPerFrame:.03333299979567528,lastFrame:11,durationSeconds:.36666299775242805}},{id:`mage.chaos:chaos:Struck_SpinLeft`,semantic:`Struck_SpinLeft`,status:`absent`,rawClip:null,timing:null},{id:`mage.chaos:chaos:Struck_SpinLeftDown`,semantic:`Struck_SpinLeftDown`,status:`absent`,rawClip:null,timing:null},{id:`mage.chaos:chaos:Struck_SpinRight`,semantic:`Struck_SpinRight`,status:`absent`,rawClip:null,timing:null},{id:`mage.chaos:chaos:Struck_SpinRightDown`,semantic:`Struck_SpinRightDown`,status:`absent`,rawClip:null,timing:null},{id:`mage.chaos:chaos:Struck_StabBack`,semantic:`Struck_StabBack`,status:`resolved`,rawClip:`Wand_Struck_StabBack`,timing:{secondsPerFrame:.03333299979567528,lastFrame:11,durationSeconds:.36666299775242805}},{id:`mage.chaos:chaos:Struck_StabBackDown`,semantic:`Struck_StabBackDown`,status:`absent`,rawClip:null,timing:null},{id:`mage.chaos:chaos:Struck_StabFront`,semantic:`Struck_StabFront`,status:`resolved`,rawClip:`Wand_Struck_StabFront`,timing:{secondsPerFrame:.03333299979567528,lastFrame:11,durationSeconds:.36666299775242805}},{id:`mage.chaos:chaos:Struck_StabFrontDown`,semantic:`Struck_StabFrontDown`,status:`absent`,rawClip:null,timing:null},{id:`mage.chaos:chaos:Struck_Stab_Ninja`,semantic:`Struck_Stab_Ninja`,status:`absent`,rawClip:null,timing:null},{id:`mage.chaos:chaos:Struck_UpSlide`,semantic:`Struck_UpSlide`,status:`resolved`,rawClip:`Wand_Struck_UpSlide`,timing:{secondsPerFrame:.03333299979567528,lastFrame:11,durationSeconds:.36666299775242805}},{id:`mage.chaos:chaos:Swing_Rising`,semantic:`Swing_Rising`,status:`absent`,rawClip:null,timing:null}]}]},{id:`ninja.chaos`,classKey:`ninja`,form:`chaos`,stances:[{id:`chaos`,slot:1,resolutions:[{id:`ninja.chaos:chaos:FallDown`,semantic:`FallDown`,status:`resolved`,rawClip:`FallDown`,timing:{secondsPerFrame:.03333299979567528,lastFrame:24,durationSeconds:.7999919950962067}},{id:`ninja.chaos:chaos:Rise`,semantic:`Rise`,status:`absent`,rawClip:null,timing:null},{id:`ninja.chaos:chaos:RollBack`,semantic:`RollBack`,status:`absent`,rawClip:null,timing:null},{id:`ninja.chaos:chaos:RollFront`,semantic:`RollFront`,status:`absent`,rawClip:null,timing:null},{id:`ninja.chaos:chaos:Struck_Back`,semantic:`Struck_Back`,status:`absent`,rawClip:null,timing:null},{id:`ninja.chaos:chaos:Struck_BackDown`,semantic:`Struck_BackDown`,status:`absent`,rawClip:null,timing:null},{id:`ninja.chaos:chaos:Struck_DownSlide`,semantic:`Struck_DownSlide`,status:`resolved`,rawClip:`Struck_DownSlide`,timing:{secondsPerFrame:.03333299979567528,lastFrame:11,durationSeconds:.36666299775242805}},{id:`ninja.chaos:chaos:Struck_Fly_HoldFront_Blacksmith`,semantic:`Struck_Fly_HoldFront_Blacksmith`,status:`absent`,rawClip:null,timing:null},{id:`ninja.chaos:chaos:Struck_Front`,semantic:`Struck_Front`,status:`absent`,rawClip:null,timing:null},{id:`ninja.chaos:chaos:Struck_FrontDown`,semantic:`Struck_FrontDown`,status:`absent`,rawClip:null,timing:null},{id:`ninja.chaos:chaos:Struck_Guard`,semantic:`Struck_Guard`,status:`resolved`,rawClip:`Struck_Guard`,timing:{secondsPerFrame:.03333299979567528,lastFrame:11,durationSeconds:.36666299775242805}},{id:`ninja.chaos:chaos:Struck_HoldBack_Battlebow`,semantic:`Struck_HoldBack_Battlebow`,status:`absent`,rawClip:null,timing:null},{id:`ninja.chaos:chaos:Struck_HoldBack_Blacksmith`,semantic:`Struck_HoldBack_Blacksmith`,status:`absent`,rawClip:null,timing:null},{id:`ninja.chaos:chaos:Struck_HoldBack_Mage`,semantic:`Struck_HoldBack_Mage`,status:`absent`,rawClip:null,timing:null},{id:`ninja.chaos:chaos:Struck_HoldBack_Ninja`,semantic:`Struck_HoldBack_Ninja`,status:`absent`,rawClip:null,timing:null},{id:`ninja.chaos:chaos:Struck_HoldBack_Swordman`,semantic:`Struck_HoldBack_Swordman`,status:`absent`,rawClip:null,timing:null},{id:`ninja.chaos:chaos:Struck_HoldFront_Battlebow`,semantic:`Struck_HoldFront_Battlebow`,status:`absent`,rawClip:null,timing:null},{id:`ninja.chaos:chaos:Struck_HoldFront_Blacksmith`,semantic:`Struck_HoldFront_Blacksmith`,status:`absent`,rawClip:null,timing:null},{id:`ninja.chaos:chaos:Struck_HoldFront_Ninja`,semantic:`Struck_HoldFront_Ninja`,status:`absent`,rawClip:null,timing:null},{id:`ninja.chaos:chaos:Struck_HoldFront_Swordman`,semantic:`Struck_HoldFront_Swordman`,status:`absent`,rawClip:null,timing:null},{id:`ninja.chaos:chaos:Struck_Left`,semantic:`Struck_Left`,status:`resolved`,rawClip:`Struck_Left`,timing:{secondsPerFrame:.03333299979567528,lastFrame:11,durationSeconds:.36666299775242805}},{id:`ninja.chaos:chaos:Struck_Raise`,semantic:`Struck_Raise`,status:`absent`,rawClip:null,timing:null},{id:`ninja.chaos:chaos:Struck_Range`,semantic:`Struck_Range`,status:`resolved`,rawClip:`Struck_Range`,timing:{secondsPerFrame:.03333299979567528,lastFrame:11,durationSeconds:.36666299775242805}},{id:`ninja.chaos:chaos:Struck_Right`,semantic:`Struck_Right`,status:`resolved`,rawClip:`Struck_Right`,timing:{secondsPerFrame:.03333299979567528,lastFrame:11,durationSeconds:.36666299775242805}},{id:`ninja.chaos:chaos:Struck_SpinLeft`,semantic:`Struck_SpinLeft`,status:`absent`,rawClip:null,timing:null},{id:`ninja.chaos:chaos:Struck_SpinLeftDown`,semantic:`Struck_SpinLeftDown`,status:`absent`,rawClip:null,timing:null},{id:`ninja.chaos:chaos:Struck_SpinRight`,semantic:`Struck_SpinRight`,status:`absent`,rawClip:null,timing:null},{id:`ninja.chaos:chaos:Struck_SpinRightDown`,semantic:`Struck_SpinRightDown`,status:`absent`,rawClip:null,timing:null},{id:`ninja.chaos:chaos:Struck_StabBack`,semantic:`Struck_StabBack`,status:`resolved`,rawClip:`Struck_StabBack`,timing:{secondsPerFrame:.03333299979567528,lastFrame:11,durationSeconds:.36666299775242805}},{id:`ninja.chaos:chaos:Struck_StabBackDown`,semantic:`Struck_StabBackDown`,status:`absent`,rawClip:null,timing:null},{id:`ninja.chaos:chaos:Struck_StabFront`,semantic:`Struck_StabFront`,status:`resolved`,rawClip:`Struck_StabFront`,timing:{secondsPerFrame:.03333299979567528,lastFrame:11,durationSeconds:.36666299775242805}},{id:`ninja.chaos:chaos:Struck_StabFrontDown`,semantic:`Struck_StabFrontDown`,status:`absent`,rawClip:null,timing:null},{id:`ninja.chaos:chaos:Struck_Stab_Ninja`,semantic:`Struck_Stab_Ninja`,status:`absent`,rawClip:null,timing:null},{id:`ninja.chaos:chaos:Struck_UpSlide`,semantic:`Struck_UpSlide`,status:`resolved`,rawClip:`Struck_UpSlide`,timing:{secondsPerFrame:.03333299979567528,lastFrame:11,durationSeconds:.36666299775242805}},{id:`ninja.chaos:chaos:Swing_Rising`,semantic:`Swing_Rising`,status:`absent`,rawClip:null,timing:null}]}]}]};function He(e){if(e?.available!==!0||e.fsmIntegrated!==!0||[`schema`,`schemaVersion`,`sourceBuild`,`catalogSchema`,`catalogSchemaVersion`,`contentSha256`,`sourceSetSha256`,`inventoryContentSha256`].some(t=>e[t]!==J.capability[t]))throw TypeError(`Reaction prediction catalog differs from the match authority`);let t=e=>(e&&typeof e==`object`&&(Object.values(e).forEach(t),Object.freeze(e)),e),n=t(structuredClone(J)),r=new Map(n.variants.map(e=>[e.id,e])),i=new Map(n.semantics.map(e=>[e.id,e])),a=(e,t)=>r.get(e)?.stances.find(e=>typeof t==`string`?e.id===t:Number.isSafeInteger(t)&&e.slot===t)??null,o=Object.freeze({sourceBuild:n.capability.sourceBuild,variant:e=>r.get(e)??null,semantic:e=>i.get(e)??null,stance:a,resolveRequired(e,t,n){let r=a(e,t)?.resolutions.find(e=>e.semantic===n);if(r?.status!==`resolved`)throw new f(`REACTION_ABSENT`,`Required reaction has no exact native clip.`);return r}});return u({catalog:o},{isPvpReactionTimingCatalog:e=>e===o,pvpReactionTimingPublicCapability:()=>Object.freeze({...n.capability,serverPrivate:!1,rowsSerialized:!0})})}var Y={schema:`rakion-player-secondary-forward-bindings`,schemaVersion:1,sourceBuild:1026,sources:{poseSha256:`a2d3f648045a7d4beef23dbff29e0d67efc3586d3e0f08202d19e4cf774c6c1f`,signalSha256:`98649d1b8755fd58c9585e494f6f98e590bafad6abde50a2bc9fadb722258d17`,entitiesSectionSha256:`d344a79100cc828d901a3753ef156e496765f36ced623e86e15f762b148bc59e`,verifierSha256:`3536f5f98700dbb6762aa50554e1e375508d45693ef341e344cf33725d32463b`,generatorSha256:`163c40d088849c432f7bc5b428440e328c9f79788a5e84545b95e6bcd7836bcd`},definitions:[{classKey:`swordman`,variantId:`sword.standard`,attackDefinitionId:`sword.standard.Stab_R`,nativeAttackState:9,nativeIdleState:30,clipId:`Stab_R`,archiveEntry:`modelssv/players/swordman/standard/01_body/body_00/swordman.ba`,animationFileSha256:`d8db165485957bba56694390fe6605b9e80b7345792c6a07804c56ed6b36f704`,animationFileBytes:2940002,animationCursorExact:!0,frameCount:47,lastFrame:46,secondsPerFrame:.03333299979567528,durationSeconds:1.5333179906010628,durationTicks:62,activeWindowsInclusive:[[11,16]],hasNoDamageWindow:!1,rootTranslationKeys:[[0,0,0,0],[1,0,0,-.11777099967002869],[2,0,0,-.4282580018043518],[3,0,0,-.867222011089325],[4,0,0,-1.3704249858856201],[5,0,0,-1.873626947402954],[6,0,0,-2.312591075897217],[7,0,0,-2.6230781078338623],[8,0,0,-2.740849018096924],[22,0,0,-2.740849018096924],[24,0,0,-2.742849111557007],[25,0,0,-2.7484939098358154],[26,0,0,-2.7574620246887207],[27,0,0,-2.7690720558166504],[28,0,0,-2.7831509113311768],[30,0,0,-2.816222906112671],[34,0,0,-2.8896400928497314],[36,0,0,-2.922823905944824],[37,0,0,-2.936821937561035],[38,0,0,-2.9484469890594482],[39,0,0,-2.957387924194336],[40,0,0,-2.9631259441375732],[46,0,0,-2.9651260375976562]],signalKeys:{HIT_Flag:[[0,-1.2000000476837158,-.10000000149011612,0],[10,-1.2000000476837158,-.10000000149011612,0],[11,-1.2000000476837158,.10000000149011612,0],[12,-1.2000000476837158,.10000000149011612,0],[16,-1.2000000476837158,.10000000149011612,0],[17,-1.2000000476837158,-.09875000268220901,0],[18,-1.2000000476837158,-.10000000149011612,0],[46,-1.2000000476837158,-.10000000149011612,0]],BLADE_Flag:[[0,-1.600000023841858,-.10000000149011612,0],[9,-1.600000023841858,-.10000000149011612,0],[10,-1.600000023841858,.10000000149011612,0],[26,-1.600000023841858,.10000000149011612,0],[27,-1.600000023841858,-.09875000268220901,0],[28,-1.600000023841858,-.10000000149011612,0],[46,-1.600000023841858,-.10000000149011612,0]],NoDamage_Switch:[[0,3.299999952316284,-.10000000149011612,0],[46,3.299999952316284,-.10000000149011612,0]],TransLock_Switch:[[0,1.7000000476837158,.10000000149011612,0],[45,1.7000000476837158,.10000000149011612,0],[46,1.7000000476837158,-.09875000268220901,0]],RotationLock_Switch:[[0,2.0999999046325684,.10000000149011612,0],[42,2.0999999046325684,.10000000149011612,0],[43,2.0999999046325684,-.09875000268220901,0],[44,2.0999999046325684,-.10000000149011612,0],[46,2.0999999046325684,-.10000000149011612,0]]},sources:{model:{url:`/assets/models/swordman_current.glb`,sha256:`f79d77a95f8255c3520eb4a98c04141a98505f566ce1ae8112e0b4ac5303669a`}}},{classKey:`blacksmith`,variantId:`blacksmith.standard`,attackDefinitionId:`blacksmith.standard.Stab_R`,nativeAttackState:9,nativeIdleState:30,clipId:`Stab_R`,archiveEntry:`modelssv/players/blacksmith/standard/01_body/body_00/blacksmith.ba`,animationFileSha256:`76230a271f29dea33a6afa64e538f3baf97d8a09048eba40efed3dd8b6ff89f4`,animationFileBytes:4834427,animationCursorExact:!0,frameCount:56,lastFrame:55,secondsPerFrame:.03333299979567528,durationSeconds:1.8333149887621403,durationTicks:74,activeWindowsInclusive:[[15,20]],hasNoDamageWindow:!1,rootTranslationKeys:[[0,0,0,.0021230001002550125],[1,0,0,-.38517799973487854],[2,0,0,-.9980000257492065],[3,0,0,-1.4208149909973145],[4,0,0,-1.792132019996643],[5,0,0,-2.1193830966949463],[6,0,0,-2.4100000858306885],[7,0,0,-2.6573588848114014],[8,0,0,-2.85774302482605],[9,0,0,-3.0229480266571045],[10,0,0,-3.1647679805755615],[11,0,0,-3.2950000762939453],[12,0,0,-3.410959005355835],[13,0,0,-3.503887891769409],[14,0,0,-3.5764689445495605],[15,0,0,-3.631387948989868],[16,0,0,-3.671325922012329],[17,0,0,-3.698828935623169],[18,0,0,-3.7170000076293945],[19,0,0,-3.720139980316162],[20,0,0,-3.710019111633301],[21,0,0,-3.7000350952148438],[22,0,0,-3.6945090293884277],[26,0,0,-3.6730000972747803],[30,0,0,-3.647308111190796],[36,0,0,-3.6040821075439453],[38,0,0,-3.5914089679718018],[40,0,0,-3.5807418823242188],[42,0,0,-3.5729470252990723],[44,0,0,-3.568666934967041],[55,0,0,-3.5680999755859375]],signalKeys:{HIT_Flag:[[0,-1.2000000476837158,-.10000000149011612,0],[14,-1.2000000476837158,-.10000000149011612,0],[15,-1.2000000476837158,.10000000149011612,0],[16,-1.2000000476837158,.10000000149011612,0],[20,-1.2000000476837158,.10000000149011612,0],[21,-1.2000000476837158,-.09875000268220901,0],[22,-1.2000000476837158,-.10000000149011612,0],[55,-1.2000000476837158,-.10000000149011612,0]],BLADE_Flag:[[0,-1.600000023841858,-.10000000149011612,0],[10,-1.600000023841858,-.10000000149011612,0],[11,-1.600000023841858,.10000000149011612,0],[12,-1.600000023841858,.10000000149011612,0],[26,-1.600000023841858,.10000000149011612,0],[27,-1.600000023841858,-.09875000268220901,0],[28,-1.600000023841858,-.10000000149011612,0],[55,-1.600000023841858,-.10000000149011612,0]],NoDamage_Switch:[[0,3.299999952316284,-.10000000149011612,0],[55,3.299999952316284,-.10000000149011612,0]],TransLock_Switch:[[0,1.7000000476837158,.10000000149011612,0],[54,1.7000000476837158,.10000000149011612,0],[55,1.7000000476837158,-.10000000149011612,0]],RotationLock_Switch:[[0,2.5,.10000000149011612,0],[49,2.5,.10000000149011612,0],[50,2.5,-.09997700154781342,0],[55,2.5,-.10000000149011612,0]]},sources:{model:{url:`/assets/models/blacksmith_current.glb`,sha256:`6f0b423466542e1efac88344d374d0db6d4d37fa6159c2429e383cd900820560`}}}],tracks:[{schemaVersion:1,classKey:`swordman`,variantId:`sword.standard`,attackDefinitionId:`sword.standard.Stab_R`,clip:`Stab_R`,bone:`TRANS_Root`,lastFrame:46,authoredFrameRate:30,combatTickSeconds:.025,deltas:[[0,0],[0,-.08832824975252151],[0,-.18468625098466873],[0,-.26498450338840485],[0,-.32922300696372986],[0,-.3774022310972214],[0,-.3774017244577408],[0,-.36134201288223267],[0,-.329223096370697],[0,-.23286527395248413],[0,-.13650721311569214],[0,-.05888545513153076],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,-.0005000829696655273],[0,-.0007500648498535156],[0,-.0007499456405639648],[0,-.004233598709106445],[0,-.005895256996154785],[0,-.007386565208435059],[0,-.008707523345947266],[0,-.010559141635894775],[0,-.011787712574005127],[0,-.012401998043060303],[0,-.012401998043060303],[0,-.013765811920166016],[0,-.013765692710876465],[0,-.013765692710876465],[0,-.013765811920166016],[0,-.01376563310623169],[0,-.012884557247161865],[0,-.012443959712982178],[0,-.012443840503692627],[0,-.010498523712158203],[0,-.009312033653259277],[0,-.008047759532928467],[0,-.0067057013511657715],[0,-.0043035149574279785],[0,-.0016011595726013184],[0,-.0002499818801879883],[0,-.0002499818801879883],[0,-.00025016069412231445],[0,-.00025004148483276367],[0,-.0002499818801879883],[0,0],[0,0],[0,0]]},{schemaVersion:1,classKey:`blacksmith`,variantId:`blacksmith.standard`,attackDefinitionId:`blacksmith.standard.Stab_R`,clip:`Stab_R`,bone:`TRANS_Root`,lastFrame:55,authoredFrameRate:30,combatTickSeconds:.025,deltas:[[0,0],[0,-.29047574987635016],[0,-.4032362629659474],[0,-.412114754319191],[0,-.31711122393608093],[0,-.27848777174949646],[0,-.25645479559898376],[0,-.23627978563308716],[0,-.21796274185180664],[0,-.18551909923553467],[0,-.16203176975250244],[0,-.1414933204650879],[0,-.12390375137329102],[0,-.10636496543884277],[0,-.10057103633880615],[0,-.0941057801246643],[0,-.08696919679641724],[0,-.06969666481018066],[0,-.05952274799346924],[0,-.05002027750015259],[0,-.04118925333023071],[0,-.029953479766845703],[0,-.023736000061035156],[0,-.01829427480697632],[0,-.01362830400466919],[0,-.0023549795150756836],[0,.0042754411697387695],[0,.007556438446044922],[0,.0074880123138427734],[0,.004144549369812012],[0,.004070162773132324],[0,.0040329694747924805],[0,.0040329694747924805],[0,.004032790660858154],[0,.004032909870147705],[0,.004294395446777344],[0,.00481724739074707],[0,.00481724739074707],[0,.00481724739074707],[0,.00481724739074707],[0,.00481724739074707],[0,.0054032206535339355],[0,.0054032206535339355],[0,.005403280258178711],[0,.005403399467468262],[0,.0054032206535339355],[0,.0054032206535339355],[0,.0054032206535339355],[0,.0054032206535339355],[0,.00475233793258667],[0,.004752457141876221],[0,.004501700401306152],[0,.004000067710876465],[0,.004000246524810791],[0,.0032821297645568848],[0,.0029230713844299316],[0,.0029230713844299316],[0,.0016050338745117188],[0,.0016050338745117188],[0,.0010828971862792969],[0,38623809814453125e-21],[0,38623809814453125e-21],[0,38743019104003906e-21],[0,38743019104003906e-21],[0,38623809814453125e-21],[0,38623809814453125e-21],[0,38623809814453125e-21],[0,38623809814453125e-21],[0,38623809814453125e-21],[0,38623809814453125e-21],[0,38743019104003906e-21],[0,38743019104003906e-21],[0,0],[0,0],[0,0]]}],authorityBoundary:{offensiveAuthority:!1,contactGeometry:!1,nativeContactManifold:!1,productionDeployed:!1,requiresVersionedGameplayRelease:!0},contentSha256:`49cceb1ea2a509ce3a907a35a13afc04d6887a7225ef8ee0cf3a9561ea94f02b`},X=e=>e&&[`x`,`y`,`z`].every(t=>Number.isFinite(e[t])),Z=e=>(e&&typeof e==`object`&&(Object.values(e).forEach(Z),Object.freeze(e)),e),Ue=e=>[`melee.startup`,`melee.active`,`melee.authored-tail`].includes(e?.fsm?.state),We=.09;function Ge({tracks:e,collision:t,includeSecondary:n=!1}){let i=n?c:Object.values(d);if(typeof n!=`boolean`||!Array.isArray(e)||e.length!==i.length||typeof t?.resolve!=`function`||typeof t?.probeGround!=`function`)throw TypeError(`Forward motion requires all four authored tracks and native collision`);let o=new Map;for(let t of e){let e=r(t),n=l(e.attackDefinitionId);if(!n||!i.includes(n)||n.classKey!==e.classKey||o.has(e.attackDefinitionId)||e.schemaVersion!==1||e.variantId!==n.variantId||e.attackDefinitionId!==n.attackDefinitionId||e.lastFrame!==n.lastFrame||e.authoredFrameRate!==30||e.combatTickSeconds!==.025||e.bone!==`TRANS_Root`||typeof e.clip!=`string`||!e.clip||!Array.isArray(e.deltas)||e.deltas.length!==(n.durationTicks??Math.ceil((e.lastFrame+1)/.75))+1||e.deltas.some(e=>!Array.isArray(e)||e.length!==2||!e.every(Number.isFinite))||e.deltas[0].some(e=>e!==0))throw TypeError(`Invalid authored forward-motion track`);o.set(e.attackDefinitionId,Z(e))}let s=new Map,u=(e,t)=>{let[n,r]=e,i=Math.cos(t),a=Math.sin(t);return{x:n*i+r*a,y:0,z:-n*a+r*i}},f=(e,n,r)=>{let i=t.resolve({position:{...e},displacement:n,classKey:r.classKey});if(!X(i?.position))throw TypeError(`Invalid forward capsule collision result`);return i},p=(e,n)=>{let r=t.probeGround({x:e.x,z:e.z,preferredY:n});if(r!==null&&!Number.isFinite(r))throw TypeError(`Invalid forward ground result`);return r};return Object.freeze({attackIds:Object.freeze([...o.keys()]),poseAtTick({attackDefinitionId:e,executionPose:t,elapsedTicks:n}){let r=o.get(e);if(!r||!X(t?.position)||!Number.isFinite(t?.yaw)||!Number.isSafeInteger(n)||n<0)throw TypeError(`Invalid forward execution pose or clock`);let i=JSON.stringify([e,t.position,t.yaw]),a=s.get(i);if(!a){a=[{position:{...t.position},yaw:t.yaw}];for(let e of r.deltas.slice(1)){let n=f(a.at(-1).position,u(e,t.yaw),r),i=p(n.position,n.position.y);a.push({position:{...n.position,y:i??n.position.y},yaw:t.yaw})}Z(a),s.size>=64&&s.delete(s.keys().next().value),s.set(i,a)}return a[Math.min(n,a.length-1)]},advanceState({state:e,player:t,tick:n}){let i=r(e),s=i.forwardMotion;if(!Number.isSafeInteger(n)||n<0||t?.classKey!==i.classKey||t.form!==`standard`||typeof t.alive!=`boolean`||i.chaos!==!1||!X(i)||!Number.isFinite(i.rotationY)||!Number.isFinite(i.verticalVelocity)||!Number.isFinite(i.lastGroundY)||typeof i.grounded!=`boolean`)throw TypeError(`Invalid forward body state or combat clock`);if(s!=null){let e=[`attackId`,`attackDefinitionId`,`startedAtTick`,`lastAppliedTick`],t=o.get(s.attackDefinitionId);if(!s||Object.keys(s).length!==e.length||!e.every(e=>Object.hasOwn(s,e))||typeof s.attackId!=`string`||!s.attackId||s.attackId.length>256||t?.classKey!==i.classKey||!Number.isSafeInteger(s.startedAtTick)||s.startedAtTick<0||!Number.isSafeInteger(s.lastAppliedTick)||s.lastAppliedTick<s.startedAtTick||s.lastAppliedTick>n||s.lastAppliedTick-s.startedAtTick>=t.deltas.length)throw TypeError(`Invalid retained forward body clock`)}let c=t.meleeAttack,l=o.get(c?.attackDefinitionId);if(!t.alive||!Ue(t)||!l)return s!==void 0&&(i.forwardMotion=null),i;if(l.classKey!==t.classKey||l.variantId!==t.variantId||typeof c.attackId!=`string`||!c.attackId||c.attackId.length>256||!Number.isSafeInteger(c.startedAtTick)||c.startedAtTick<0||c.startedAtTick>n)throw TypeError(`Invalid admitted forward body attack`);let d=n-c.startedAtTick;if(d===0)return i;if(d>=l.deltas.length)throw TypeError(`Forward body outlived its authored attack`);let m=s?.attackId===c.attackId;if(m&&(s.attackDefinitionId!==l.attackDefinitionId||s.startedAtTick!==c.startedAtTick))throw TypeError(`Forward body attack identity changed its definition or start`);if(m&&s.lastAppliedTick===n)return i;if(m?s.lastAppliedTick!==n-1:d!==1)throw TypeError(`Forward body quanta must be contiguous; blocked motion cannot be banked`);let h=f(i,u(l.deltas[d],i.rotationY),l);if(Object.assign(i,h.position),i.grounded){let e=p(i,i.lastGroundY);if(e===null||i.y-.09-e>.12){i.grounded=!1,i.verticalVelocity=Math.min(0,i.verticalVelocity);let e=new a;e.restoreState(i.fallRecovery),e.active?e.sampleHeight(i.y):e.beginUnsupportedFall(i.y),i.fallRecovery=e.captureState()}else i.lastGroundY=e,i.y=e+We}return i.locomotion&&(i.locomotion.grounded=i.grounded),i.forwardMotion={attackId:c.attackId,attackDefinitionId:l.attackDefinitionId,startedAtTick:c.startedAtTick,lastAppliedTick:n},i}})}function Ke({expectedSources:e,collision:t,controlSources:n=null}){let r=n===null?h:L(`melee`,n),i=r.forwardMotion;if(!i||!e||Object.keys(e).length!==Object.keys(i.sources).length||Object.entries(i.sources).some(([t,n])=>e[t]!==n))throw TypeError(`Forward movement projection differs from authoritative sources`);let a=[`2.0.0-overlay.9`].includes(r.meleeTimings.sources.mechanics.artifactVersion);if(a&&(Y.schema!==`rakion-player-secondary-forward-bindings`||Y.schemaVersion!==1||Y.sources.poseSha256!==i.sources.poseSha256||Y.sources.signalSha256!==i.sources.signalSha256))throw TypeError(`Secondary forward projection differs from authoritative original sources`);return Ge({tracks:i.tracks,collision:t,includeSecondary:a})}function qe({controls:e,speedForPlayer:n,recoveryForPlayer:r,allowChaos:i=!1}){if(typeof e?.permissionsForCombatPlayer!=`function`||typeof n!=`function`||typeof r!=`function`)throw TypeError(`Movement policy requires trusted controls, speed and recovery adapters`);if(typeof i!=`boolean`||i&&e.allowChaos!==!0)throw TypeError(`Chaos movement requires an explicitly bound form-aware control policy`);return({player:o,tick:s,state:c,input:l})=>{let u=t(l),d=o?.form===`chaos`;if(![`standard`,`chaos`].includes(o?.form)||d&&!i||o.classKey!==c?.classKey||c.chaos!==d)throw TypeError(`Unbound movement character/form`);let f=new a;f.restoreState(c.fallRecovery);let p=e.permissionsForCombatPlayer({player:o,tick:s,grounded:c.grounded,recovering:f.active}),m=n(o),h=r({player:o,tick:s,state:structuredClone(c)});if(!Number.isFinite(m)||m<=0||![`enabled`,`actionComplete`,`hasRise`].every(e=>typeof h?.[e]==`boolean`))throw TypeError(`Unresolved authoritative speed/recovery policy`);let g=ve(m,d),_=V[o.classKey];if(!_&&![`mage`,`archer`].includes(o.classKey))throw TypeError(`Unknown movement class`);let v=_e(u.forward,u.right,{backPercent:_?.moveBackPct??70,sidePercent:_?.moveSidePct??75,guardPercent:_?.guardMovePct??null,guarding:o.fsm.state===`guard.active`});return{...p,speedNative:g,localForward:-1,axisScale:v,recovery:{enabled:h.enabled,actionComplete:h.actionComplete,hasRise:h.hasRise}}}}var Je=.002,Ye=1e-10,Xe=e=>(e.chaos||e.form===`chaos`?ce:z)[e.classKey];function Ze(e,t,n,r){let i=Xe(n);if(!i||n.alive===!1)return{x:t.x,z:t.z};let a=e.x,o=e.z,s=t.x-a,c=t.z-o;for(let l=0;l<4;l++){let l=s*s+c*c;if(l<Ye)break;let u=null;for(let d of r){if(d.alive===!1||d.playerId===n.playerId)continue;let r=Xe(d),f=d.pose?.position??d;if(!r||Math.max(e.y,t.y)+i.top<=f.y+r.bottom||Math.min(e.y,t.y)+i.bottom>=f.y+r.top)continue;let p=a-f.x,m=o-f.z,h=p*s+m*c;if(h>=-1e-10)continue;let g=i.radius+r.radius+Je,_=p*p+m*m-g*g,v=h*h-l*_;if(v<0)continue;let y=_<=0?0:(-h-Math.sqrt(v))/l;if(y<-1e-10||y>1.0000000001)continue;let b=Math.max(0,Math.min(1,y));if(u&&b>=u.t)continue;let x=p+s*b,S=m+c*b,C=Math.hypot(x,S);C>Ye&&(u={t:b,nx:x/C,nz:S/C})}if(!u){a+=s,o+=c;break}a+=s*u.t,o+=c*u.t,s*=1-u.t,c*=1-u.t;let d=Math.min(0,s*u.nx+c*u.nz);s-=d*u.nx,c-=d*u.nz}return{x:a,z:o}}function Qe(e,t,n,r){let i={...t,...t.combatPolicy?.player};if(!n?.length||i.alive===!1)return t;let a=t;for(let o=0;o<4;o++){let o=Ze(e,a,i,n);if(Math.hypot(o.x-a.x,o.z-a.z)<1e-9)return a;let s=r({position:{x:e.x,y:t.y,z:e.z},displacement:{x:o.x-e.x,y:0,z:o.z-e.z},classKey:t.classKey,chaos:t.chaos});if(a={...t,x:s.position.x,z:s.position.z},Math.hypot(a.x-o.x,a.z-o.z)<1e-9)return a}return{...t,x:e.x,z:e.z}}function $e(e,n,{collision:i,policy:c}){let l=t(n),u=r(e),d=new a;if(d.restoreState(u.fallRecovery),![u.x,u.y,u.z,u.rotationY,u.verticalVelocity,u.lastGroundY].every(Number.isFinite)||typeof u.grounded!=`boolean`||typeof u.chaos!=`boolean`||!Object.hasOwn(z,u.classKey))throw TypeError(`Invalid locomotion state`);if(!c||![`movementAllowed`,`rotationAllowed`,`jumpAllowed`].every(e=>typeof c[e]==`boolean`)||!Number.isFinite(c.speedNative)||c.speedNative<0||![-1,1].includes(c.localForward)||typeof c.recovery?.actionComplete!=`boolean`||typeof c.recovery?.hasRise!=`boolean`||typeof c.recovery?.enabled!=`boolean`||typeof i?.resolve!=`function`||typeof i?.probeGround!=`function`)throw TypeError(`Locomotion needs trusted movement policy and world queries`);let f=l.jump&&c.jumpAllowed&&u.grounded&&!d.active;f&&(u.grounded=!1,u.verticalVelocity=o,d.beginJump(u.y));let p=l.forward!==0||l.right!==0,m=null,h={x:0,y:0,z:0};if(p&&c.movementAllowed&&!d.active){let e=ye({forwardInput:l.forward,rightInput:l.right,cameraForward:{x:-Math.sin(l.aimYaw),z:-Math.cos(l.aimYaw)},rotationY:u.rotationY,localForward:c.localForward,speedNative:c.speedNative,axisScale:c.axisScale??null,rotationAllowed:c.rotationAllowed},s);u.rotationY=e.rotationY,h={...e.displacementNative};let t={x:u.x,y:u.y,z:u.z};m=i.resolve({position:t,displacement:e.displacementNative,classKey:u.classKey,chaos:u.chaos}),u.x=m.position.x,u.y=m.position.y,u.z=m.position.z;let n=Te({position:t,displacement:e.displacementNative,collided:m.collided,contacts:m.contacts,verticalVelocity:u.verticalVelocity,tickSeconds:s,resolve:(e,t)=>i.resolve({position:e,displacement:t,classKey:u.classKey,chaos:u.chaos}).position,probeGround:e=>i.probeGround(e)});n&&Object.assign(u,n)}let g=Ee(i,u),_=u.kickActive===!0?Se(u,i,g===null?void 0:{gravity:g}):we(u,e=>i.probeGround(e),{resolveUpwardMotion:e=>i.resolve({...e,classKey:u.classKey,chaos:u.chaos}),...typeof i.probeGroundContact==`function`?{probeGroundContact:e=>i.probeGroundContact(e)}:{},...g===null?{}:{gravity:g}});if(_.beganFall){let e=_.displacedHeightNative??u.y;d.active?d.sampleHeight(e):d.beginUnsupportedFall(e)}for(let e of _.sampledHeights??[])d.sampleHeight(e);Object.assign(u,_.state),_.landed&&d.land(u.y,_.impactSpeedNative);let v=_.landingContact?{..._.landingContact,intendedMoveNative:{x:h.x+_.landingContact.intendedMoveNative.x,y:h.y+_.landingContact.intendedMoveNative.y,z:h.z+_.landingContact.intendedMoveNative.z}}:null,y=c.recovery.enabled?d.advance(s,{...c.recovery,grounded:u.grounded}):`none`;u.fallRecovery=d.captureState();let b=p&&c.movementAllowed&&!d.active&&u.kickActive!==!0;return u.locomotion={moving:b,moveName:b?B(l.forward,l.right):`Stand`,grounded:u.grounded},{state:r(u),moving:p,moveName:B(l.forward,l.right),events:{jumped:f,beganFall:_.beganFall,landed:_.landed,impactSpeedNative:_.impactSpeedNative,recoveryCommand:y,...v?{landing:v}:{}},collision:m||_.motion?{collided:!!(m?.collided||_.motion?.collided),truncatedSweep:!!(m?.truncatedSweep||_.motion?.truncatedSweep)}:null}}function et({playerId:t,collision:n,policyForPlayer:i,beforeCombatTick:a,afterCombatTick:o,forwardMotion:s=null,detachPhaseResults:c=!0}){if(typeof t!=`string`||!t||[i,a,o].some(e=>typeof e!=`function`)||typeof n?.resolve!=`function`||typeof n?.probeGround!=`function`||s!==null&&typeof s?.advanceState!=`function`||typeof c!=`boolean`)throw TypeError(`Movement replay requires collision and both combat phases`);let u=(e,n)=>C(e.combatPolicy,{playerId:t,classKey:e.classKey,tick:n}),d=e=>c?r(e):e;return(t,f)=>{let p=e(f),m=r(t),h=m.combatPolicy?.tick;u(m,h);let g=(Math.floor(h/2)+1)*2;if(!Number.isSafeInteger(g))throw RangeError(`Movement replay clock exhausted`);for(let e=h+1;e<=g;e++){m=d(a(m,e));let t=m,c=null;if(e===g){let t=i({player:m.combatPolicy.player,tick:e,state:r(m),input:{...p.input}}),a={x:m.x,y:m.y,z:m.z},o=$e(m,p.input,{collision:n,policy:t});m=o.state,c={command:structuredClone(p),jumped:o.events.jumped,launchPosition:a},ie(m.combatPolicy.player,p.input,(p.sequence-1)*9+1)}let u=m.combatPolicy.player;if(s)m=d(s.advanceState({state:m,player:u,tick:e}));else if([`melee.startup`,`melee.active`,`melee.authored-tail`].includes(u.fsm.state)&&l(u.meleeAttack.attackDefinitionId)?.classKey===u.classKey)throw TypeError(`Movement replay requires its authored Stab body-motion adapter`);m=Qe(t,m,m.combatPolicy.interactionTargets?.players,e=>n.resolve(e)),m.combatPolicy=Pe(m.combatPolicy,m.grounded),w(m),m=d(o(m,e,c))}return u(m,g),c?m:r(m)}}var Q=e=>({accepted:!0,duplicate:!1,outcome:`receipt-only`,reason:e});function $(e,t,n,r){if(!e||t?.command!==n||![`pressed`,`released`].includes(t.phase)||!Number.isSafeInteger(r)||r<0||typeof e.fsm?.state!=`string`)throw TypeError(`Invalid simulation-owned combat control`)}function tt(e,t,n){$(e,t,`forward`,n);let r=e.forwardCommand;if(!r||typeof r.held!=`boolean`)throw TypeError(`Missing native forward gesture state`);return t.phase===`pressed`&&!r.held?(r.held=!0,r.lastReleaseTick!==null&&n-r.lastReleaseTick<12&&(r.armedUntilTick=n+12)):t.phase===`released`&&r.held&&(r.held=!1,r.lastReleaseTick=n),Q(`forward-edge`)}function nt(e,t,n){return $(e,t,`guard`,n),e.inputHeld.guard=t.phase===`pressed`,t.phase===`pressed`&&e.fsm.state===`idle`?(m(e,`guard.active`,n,{reason:`guard-combat-input-active`}),{accepted:!0,duplicate:!1,outcome:`guard-started`}):t.phase===`released`&&e.fsm.state===`guard.active`?(m(e,`idle`,n,{reason:`guard-combat-input-released`}),{accepted:!0,duplicate:!1,outcome:`guard-released`}):Q(`guard-transition-blocked-by-authoritative-fsm`)}function rt(e,t,n){if($(e,t,`switch`,n),![1,2].includes(t.weaponSlot))throw TypeError(`Invalid native weapon slot`);return t.phase===`pressed`?!e.alive||e.fsm.state===`dead`?Q(`weapon-switch-blocked-player-dead`):e.form===`standard`?e.fsm.state!==`idle`||e.grip?.active===!0?Q(`weapon-switch-blocked-by-authoritative-fsm`):t.weaponSlot===e.weaponSlot?{...Q(`weapon-switch-already-synchronized`),weaponSlot:e.weaponSlot}:{accepted:!0,duplicate:!1,outcome:`weapon-switch-accepted`,weaponSlot:t.weaponSlot}:Q(`weapon-switch-blocked-form`):Q(`weapon-switch-release-edge-no-effect`)}function it(e,t,n){if(!n)return null;let r=n.restore(e.reactionState);return r.damageState===0&&r.attackState===0?null:([`primary`,`secondary`,`guard`].includes(t.command)&&(e.inputHeld[t.command]=t.phase===`pressed`),Q(t.command===`primary`?`reaction-recovery-primary-retained`:`input-blocked-by-authoritative-reaction`))}var at=e=>({accepted:!0,duplicate:!1,outcome:`receipt-only`,reason:e});function ot(t,n,{reactionRuntime:i=null,onAttackInput:a=null,onInputReceipt:o=null}={}){let s=r(t),c={playerId:s.combatPolicy?.player?.playerId,classKey:s.classKey,tick:s.combatPolicy?.tick};C(s.combatPolicy,c),s.combatPolicy=Ie(s.combatPolicy,n);let l=[];if(n===null)return{state:s,decisions:l};let u=e(n.command),d=(u.sequence-1)*9+1;for(let[e,n]of(u.actions??[]).entries()){let u=s.combatPolicy.player,f=d+1+e,p={schemaVersion:2,inputSequence:f,...n},m;if(!u.alive&&[`primary`,`secondary`].includes(p.command))m={accepted:!1,duplicate:!1,code:`PLAYER_DEAD`,message:`A dead player cannot start or release an attack.`};else if(p.weaponSlot!==u.weaponSlot&&p.command!==`switch`)m={accepted:!1,duplicate:!1,code:`WEAPON_SLOT_CONFLICT`,message:`Edge weaponSlot conflicts with server state.`};else if(m=it(u,p,i),m===null)if(p.command===`forward`)m=tt(u,p,c.tick);else if(p.command===`guard`)m=nt(u,p,c.tick);else if(p.command===`switch`)m=rt(u,p,c.tick),m.outcome===`weapon-switch-accepted`&&(u.weaponSlot=m.weaponSlot,i&&(u.reactionState=i.snapshot(i.create({variantId:u.variantId,stance:u.weaponSlot,tick:c.tick}))));else if(p.command===`both`)m=at(`command-not-authorized-for-damage`);else{if(typeof a!=`function`)throw TypeError(`Movement replay requires its attack admission adapter`);let e=a({state:s,combatInput:p});if(!e?.state||typeof e.result?.accepted!=`boolean`)throw TypeError(`Invalid predicted attack admission result`);s=r(e.state),m=e.result}if(o!==null){if(typeof o!=`function`)throw TypeError(`Invalid own control receipt adapter`);s=r(o({state:s,combatInput:p,result:m}))}v(s,p),C(s.combatPolicy,c);let h=s.combatPolicy.player,g=t.combatPolicy.player;if(h.health!==g.health||h.alive!==g.alive)throw TypeError(`Movement input replay cannot predict authoritative vitality`);l.push({inputSequence:f,combatInput:structuredClone(p),result:structuredClone(m)})}return{state:s,decisions:l}}export{He as a,ze as c,Ke as i,Re as l,et as n,Ve as o,qe as r,Be as s,ot as t,Me as u};