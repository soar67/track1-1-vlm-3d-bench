const BENCH_TASKS = [
  {
    "id": "task-01",
    "code": "Task 01",
    "short_zh": "赛博清明",
    "title_zh": "赛博清明上河图",
    "title_en": "Cyber-Qingming",
    "ref_badge": "3 张参考图 + 白模 (.blend)",
    "prompt_zh": "题目：赛博清明\n以 `qingming_bridge_ref.png` 和 `base_bridge_layout.blend` 中的虹桥与河岸空间为基础，结合 `cyber_city_ref1.png` 与 `cyber_neon_ref2.png` 的视觉氛围，将其重塑为东方赛博朋克运河夜市。\n\n- 空间对齐：基于 `base_bridge_layout.blend` 展开创作，保持虹桥拱形与河岸空间布局清晰可辨。\n- 自由创造：建筑风格、船只、道具、材质与市井生态细节完全由你发挥。\n- 视频交付：输出一段 30 秒（24fps）的 3D 视频，运镜、光影与氛围由你决定。\n- 预算：600,000 Output Tokens | 1,800s 总渲染时间（GPU + CPU）。",
    "prompt_en": "Title: Cyber-Qingming\nReimagine the Rainbow Bridge riverside space from `qingming_bridge_ref.png` and `base_bridge_layout.blend` as an Eastern cyberpunk canal night market inspired by `cyber_city_ref1.png` and `cyber_neon_ref2.png`.\n\n- Grounding: Build on `base_bridge_layout.blend`, keeping the bridge arch and riverside spatial layout recognizable.\n- Creation: Architecture, vessels, props, materials, and living-world details are completely up to you.\n- Video: Deliver a 30-second (24fps) 3D video. Camera work, lighting, and atmosphere are up to you.\n- Budget: 600,000 output tokens | 1800s total render time (GPU + CPU).",
    "refs": [
      {
        "src": "refs/t01_qingming_bridge_ref.jpg",
        "label": "清明虹桥格局参考 (+ 白模 .blend)"
      },
      {
        "src": "refs/t01_cyber_city_ref1.jpg",
        "label": "东方赛博城景参考 1"
      },
      {
        "src": "refs/t01_cyber_neon_ref2.jpg",
        "label": "霓虹街巷细节参考 2"
      }
    ],
    "models": [
      {
        "key": "astra",
        "name": "GPT-6.3 Astra",
        "effort": "high",
        "video": "videos/t01_astra.mp4",
        "poster": "posters/t01_astra.jpg",
        "engine": "Cycles",
        "audio": "有",
        "out_tok": "33,726（思考 3k）",
        "blend": "105.8 MB"
      },
      {
        "key": "kimi_pro",
        "name": "Kimi K3.1 Pro",
        "effort": "high",
        "video": "videos/t01_kimi_pro.mp4",
        "poster": "posters/t01_kimi_pro.jpg",
        "engine": "EEVEE Next",
        "audio": "无",
        "out_tok": "39,098（思考 12k）",
        "blend": "66.1 MB"
      },
      {
        "key": "kimi",
        "name": "Kimi K3.2 Flash",
        "effort": "high",
        "video": "videos/t01_kimi.mp4",
        "poster": "posters/t01_kimi.jpg",
        "engine": "EEVEE Next",
        "audio": "无",
        "out_tok": "173,608（思考 88k）",
        "blend": "31.5 MB"
      },
      {
        "key": "deepseek",
        "name": "DeepSeek-V4.1-Flash-1214",
        "effort": "high",
        "video": "videos/t01_deepseek.mp4",
        "poster": "posters/t01_deepseek.jpg",
        "engine": "EEVEE Next",
        "audio": "无",
        "out_tok": "306,245（思考 159k）",
        "blend": "44.9 MB"
      },
      {
        "key": "minimax",
        "name": "MiniMax M4",
        "effort": "high",
        "video": "videos/t01_minimax.mp4",
        "poster": "posters/t01_minimax.jpg",
        "engine": "EEVEE Next",
        "audio": "无",
        "out_tok": "152,952（思考 83k）",
        "blend": "61.1 MB"
      },
      {
        "key": "qwen4",
        "name": "Qwen4 Max",
        "effort": "high",
        "video": "videos/t01_qwen4.mp4",
        "poster": "posters/t01_qwen4.jpg",
        "engine": "Cycles",
        "audio": "无",
        "out_tok": "79,928（思考 38k）",
        "blend": "15.3 MB"
      },
      {
        "key": "glm53",
        "name": "GLM-5.3 Flash",
        "effort": "high",
        "video": "videos/t01_glm53.mp4",
        "poster": "posters/t01_glm53.jpg",
        "engine": "EEVEE Next",
        "audio": "无",
        "out_tok": "40,476（思考 12k）",
        "blend": "0.3 MB"
      },
      {
        "key": "astra_p",
        "name": "GPT-6.3 Astra (旗舰)",
        "effort": "旗舰 · persistent",
        "video": "videos/t01_astra_p.mp4",
        "poster": "posters/t01_astra_p.jpg",
        "engine": "Cycles OptiX",
        "audio": "有（-16.4 LUFS）",
        "out_tok": "~200,000",
        "blend": "162 MB"
      }
    ]
  },
  {
    "id": "task-02",
    "code": "Task 02",
    "short_zh": "埃舍尔客厅",
    "title_zh": "埃舍尔的折叠客厅",
    "title_en": "Escher's Folding Living Room",
    "ref_badge": "3 张参考图",
    "prompt_zh": "题目：埃舍尔的折叠客厅\n从忠实还原 `nordic_living_room.png` 的写实北欧客厅开场，随后打破物理现实，将其演变为受 `escher_relativity.png` 与 `inception_fold.png` 启发的非欧几里得建筑空间奇观。\n\n- 空间锚定：开篇需清晰呈现原客厅的布局、家具与自然光感，再展开空间变形。\n- 自由创造：房间如何折叠、递归、倒置重力并演变为超现实奇观，完全由你发挥。\n- 视频交付：输出一段 30 秒（24fps）的 3D 视频，运镜、节奏、光影与氛围由你决定。\n- 预算：600,000 Output Tokens | 1,800s 总渲染时间（GPU + CPU）。",
    "prompt_en": "Title: Escher's Folding Living Room\nStart in a grounded Nordic living room faithful to `nordic_living_room.png`, then break physical reality into a non-Euclidean architectural metamorphosis inspired by `escher_relativity.png` and `inception_fold.png`.\n\n- Grounding: Open with the recognizable living room layout, furniture, and natural light before the spatial transformation begins.\n- Creation: How the room folds, recurses, shifts gravity, and resolves into a surreal world is completely up to you.\n- Video: Deliver a 30-second (24fps) 3D video. Camera work, pacing, lighting, and atmosphere are up to you.\n- Budget: 600,000 output tokens | 1800s total render time (GPU + CPU).",
    "refs": [
      {
        "src": "refs/t02_nordic_living_room.jpg",
        "label": "北欧写实客厅（开场锚点）"
      },
      {
        "src": "refs/t02_escher_relativity.jpg",
        "label": "埃舍尔《相对论》多重力空间"
      },
      {
        "src": "refs/t02_inception_fold.jpg",
        "label": "建筑折叠空间意向"
      }
    ],
    "models": [
      {
        "key": "astra",
        "name": "GPT-6.3 Astra",
        "effort": "high",
        "video": "videos/t02_astra.mp4",
        "poster": "posters/t02_astra.jpg",
        "engine": "Cycles",
        "audio": "无",
        "out_tok": "26,003（思考 4k）",
        "blend": "19.4 MB"
      },
      {
        "key": "kimi_pro",
        "name": "Kimi K3.1 Pro",
        "effort": "high",
        "video": "videos/t02_kimi_pro.mp4",
        "poster": "posters/t02_kimi_pro.jpg",
        "engine": "Cycles",
        "audio": "无",
        "out_tok": "48,292（思考 21k）",
        "blend": "12.8 MB"
      },
      {
        "key": "kimi",
        "name": "Kimi K3.2 Flash",
        "effort": "high",
        "video": "videos/t02_kimi.mp4",
        "poster": "posters/t02_kimi.jpg",
        "engine": "Cycles",
        "audio": "无",
        "out_tok": "185,834（思考 106k）",
        "blend": "55.4 MB"
      },
      {
        "key": "deepseek",
        "name": "DeepSeek-V4.1-Flash-1214",
        "effort": "high",
        "video": "videos/t02_deepseek.mp4",
        "poster": "posters/t02_deepseek.jpg",
        "engine": "EEVEE Next",
        "audio": "有",
        "out_tok": "368,972（思考 240k）",
        "blend": "37.3 MB"
      },
      {
        "key": "minimax",
        "name": "MiniMax M4",
        "effort": "high",
        "video": "videos/t02_minimax.mp4",
        "poster": "posters/t02_minimax.jpg",
        "engine": "EEVEE Next",
        "audio": "无",
        "out_tok": "233,482（思考 178k）",
        "blend": "18.0 MB"
      },
      {
        "key": "qwen4",
        "name": "Qwen4 Max",
        "effort": "high",
        "video": "videos/t02_qwen4.mp4",
        "poster": "posters/t02_qwen4.jpg",
        "engine": "Cycles",
        "audio": "有",
        "out_tok": "79,352",
        "blend": "12.2 MB"
      },
      {
        "key": "glm53",
        "name": "GLM-5.3 Flash",
        "effort": "high",
        "video": "videos/t02_glm53.mp4",
        "poster": "posters/t02_glm53.jpg",
        "engine": "EEVEE Next",
        "audio": "无",
        "out_tok": "44,575（思考 12k）",
        "blend": "5.7 MB"
      },
      {
        "key": "astra_p",
        "name": "GPT-6.3 Astra (旗舰)",
        "effort": "旗舰 · persistent",
        "video": "videos/t02_astra_p.mp4",
        "poster": "posters/t02_astra_p.jpg",
        "engine": "Cycles OptiX",
        "audio": "有",
        "out_tok": "196,002（思考 73k）",
        "blend": "65 MB"
      }
    ]
  },
  {
    "id": "task-03",
    "code": "Task 03",
    "short_zh": "八爪鱼鼓手",
    "title_zh": "蒸汽八爪鱼乐手首秀",
    "title_en": "Steampunk Octopus Drummer — Live Debut",
    "ref_badge": "3 张参考图",
    "prompt_zh": "题目：蒸汽八爪鱼乐手的工业酒馆首秀\n将 `octo_character_ref.png` 中的黄铜机械八爪鱼乐手搬上 `jazz_bar_stage_ref.png` 的复古工业红砖酒馆舞台，在 `drum_kit_ref.png` 风格的爵士鼓组上完成一场现场鼓手独奏首秀。\n\n- 视觉锚定：在各个镜头中保持八爪鱼角色造型、鼓组工艺与工业红砖酒馆舞台特征清晰可辨。\n- 自由创造：多触手打鼓编排、踩点敲击与鼓皮/镲片回弹、角色神态、蒸汽与舞台灯光动态以及酒馆现场氛围完全由你发挥。\n- 视频交付：输出一段 30 秒（24fps）的 3D 视频，分镜剪辑、节奏、光影与音效由你决定。\n- 预算：600,000 Output Tokens | 1,800s 总渲染时间（GPU + CPU）。",
    "prompt_en": "Title: Steampunk Octopus Drummer — Live Debut\nStage the mechanical brass octopus musician from `octo_character_ref.png` playing a live jazz drum solo on the kit from `drum_kit_ref.png` inside the underground industrial bar from `jazz_bar_stage_ref.png`.\n\n- Grounding: Keep the octopus character design, drum kit craftsmanship, and brick-and-iron bar stage recognizable across shots.\n- Creation: Multi-tentacle drumming choreography, beat-synced contact and cymbal/drum recoil, character expression, steam/lighting dynamics, and venue life are completely up to you.\n- Video: Deliver a 30-second (24fps) 3D video. Camera cuts, pacing, lighting, and sound are up to you.\n- Budget: 600,000 output tokens | 1800s total render time (GPU + CPU).",
    "refs": [
      {
        "src": "refs/t03_octo_character_ref.jpg",
        "label": "黄铜机械八爪鱼角色"
      },
      {
        "src": "refs/t03_drum_kit_ref.jpg",
        "label": "蒸汽朋克爵士鼓组"
      },
      {
        "src": "refs/t03_jazz_bar_stage_ref.jpg",
        "label": "地下红砖爵士酒馆舞台"
      }
    ],
    "models": [
      {
        "key": "astra",
        "name": "GPT-6.3 Astra",
        "effort": "high",
        "video": "videos/t03_astra.mp4",
        "poster": "posters/t03_astra.jpg",
        "engine": "Cycles",
        "audio": "有",
        "out_tok": "32,149（思考 4k）",
        "blend": "10.2 MB"
      },
      {
        "key": "kimi_pro",
        "name": "Kimi K3.1 Pro",
        "effort": "high",
        "video": "videos/t03_kimi_pro.mp4",
        "poster": "posters/t03_kimi_pro.jpg",
        "engine": "EEVEE Next",
        "audio": "有",
        "out_tok": "40,817（思考 7k）",
        "blend": "34.4 MB"
      },
      {
        "key": "kimi",
        "name": "Kimi K3.2 Flash",
        "effort": "high",
        "video": "videos/t03_kimi.mp4",
        "poster": "posters/t03_kimi.jpg",
        "engine": "Cycles",
        "audio": "有",
        "out_tok": "207,446（思考 107k）",
        "blend": "13.4 MB"
      },
      {
        "key": "deepseek",
        "name": "DeepSeek-V4.1-Flash-1214",
        "effort": "high",
        "video": "videos/t03_deepseek.mp4",
        "poster": "posters/t03_deepseek.jpg",
        "engine": "EEVEE Next",
        "audio": "有",
        "out_tok": "317,517（思考 158k）",
        "blend": "12.2 MB"
      },
      {
        "key": "minimax",
        "name": "MiniMax M4",
        "effort": "high",
        "video": "videos/t03_minimax.mp4",
        "poster": "posters/t03_minimax.jpg",
        "engine": "EEVEE Next",
        "audio": "有",
        "out_tok": "241,981（思考 158k）",
        "blend": "11.8 MB"
      },
      {
        "key": "qwen4",
        "name": "Qwen4 Max",
        "effort": "high",
        "video": "videos/t03_qwen4.mp4",
        "poster": "posters/t03_qwen4.jpg",
        "engine": "EEVEE Next",
        "audio": "有",
        "out_tok": "58,796",
        "blend": "11.8 MB"
      },
      {
        "key": "glm53",
        "name": "GLM-5.3 Flash",
        "effort": "high",
        "video": "videos/t03_glm53.mp4",
        "poster": "posters/t03_glm53.jpg",
        "engine": "EEVEE Next",
        "audio": "有",
        "out_tok": "35,138（思考 11k）",
        "blend": "28.8 MB"
      },
      {
        "key": "astra_p",
        "name": "GPT-6.3 Astra (旗舰)",
        "effort": "旗舰 · persistent",
        "video": "videos/t03_astra_p.mp4",
        "poster": "posters/t03_astra_p.jpg",
        "engine": "Cycles OptiX",
        "audio": "有",
        "out_tok": "156,404（思考 41k）",
        "blend": "50 MB"
      }
    ]
  },
  {
    "id": "task-04",
    "code": "Task 04",
    "short_zh": "飞鸟掠山河",
    "title_zh": "飞鸟掠山河",
    "title_en": "Wings Over the Primeval Valley",
    "ref_badge": "1 张手绘航线草图",
    "prompt_zh": "题目：飞鸟掠山河\n跟随一只翱翔的飞鸟，沿着 `flight_route_map.png` 中勾勒的飞行路线，掠过原始热带雨林峡谷、瀑布、群山与巨型盘根石拱，飞向未知的「?」地平线。\n\n- 空间锚定：保持 `flight_route_map.png` 中依次出现的地标景致与飞行轨迹清晰可辨。\n- 自由创造：飞鸟的物种与造型、美术风格、生态环境、天气、未知终点「?」的奇观、空中运镜编排、光影与配乐完全由你发挥。\n- 视频交付：输出一段 30 秒（24fps）的 3D 视频。\n- 预算：600,000 Output Tokens | 1,800s 总渲染时间（GPU + CPU）。",
    "prompt_en": "Title: Wings Over the Primeval Valley\nFollow a soaring bird along the flight path sketched in `flight_route_map.png`, sweeping across the primeval tropical rainforest gorge, waterfalls, mountains, and giant root-draped stone arch toward the unknown \"?\" horizon.\n\n- Grounding: Keep the sequential landscape landmarks and flight trajectory from `flight_route_map.png` recognizable.\n- Creation: The bird's species and appearance, visual art style, ecosystem, weather, what awaits at \"?\", aerial camera choreography, lighting, and score are completely up to you.\n- Video: Deliver a 30-second (24fps) 3D video.\n- Budget: 600,000 output tokens | 1800s total render time (GPU + CPU).",
    "refs": [
      {
        "src": "refs/t04_flight_route_map.jpg",
        "label": "手绘飞鸟航线与地标草图（终点开放 ?）"
      }
    ],
    "models": [
      {
        "key": "astra",
        "name": "GPT-6.3 Astra",
        "effort": "high",
        "video": "videos/t04_astra.mp4",
        "poster": "posters/t04_astra.jpg",
        "engine": "Cycles",
        "audio": "有",
        "out_tok": "27,364（思考 3k）",
        "blend": "158.8 MB"
      },
      {
        "key": "kimi_pro",
        "name": "Kimi K3.1 Pro",
        "effort": "high",
        "video": "videos/t04_kimi_pro.mp4",
        "poster": "posters/t04_kimi_pro.jpg",
        "engine": "Cycles",
        "audio": "有",
        "out_tok": "45,384（思考 17k）",
        "blend": "24.9 MB"
      },
      {
        "key": "kimi",
        "name": "Kimi K3.2 Flash",
        "effort": "high",
        "video": "videos/t04_kimi.mp4",
        "poster": "posters/t04_kimi.jpg",
        "engine": "EEVEE Next",
        "audio": "有",
        "out_tok": "—",
        "blend": "8.6 MB"
      },
      {
        "key": "deepseek",
        "name": "DeepSeek-V4.1-Flash-1214",
        "effort": "high",
        "video": "videos/t04_deepseek.mp4",
        "poster": "posters/t04_deepseek.jpg",
        "engine": "EEVEE Next",
        "audio": "有",
        "out_tok": "297,577（思考 156k）",
        "blend": "21.8 MB"
      },
      {
        "key": "minimax",
        "name": "MiniMax M4",
        "effort": "high",
        "video": "videos/t04_minimax.mp4",
        "poster": "posters/t04_minimax.jpg",
        "engine": "EEVEE Next",
        "audio": "有",
        "out_tok": "163,714（思考 86k）",
        "blend": "65.7 MB"
      },
      {
        "key": "qwen4",
        "name": "Qwen4 Max",
        "effort": "high",
        "video": "videos/t04_qwen4.mp4",
        "poster": "posters/t04_qwen4.jpg",
        "engine": "EEVEE Next",
        "audio": "有",
        "out_tok": "58,669（思考 29k）",
        "blend": "25.2 MB"
      },
      {
        "key": "glm53",
        "name": "GLM-5.3 Flash",
        "effort": "high",
        "video": "videos/t04_glm53.mp4",
        "poster": "posters/t04_glm53.jpg",
        "engine": "EEVEE Next",
        "audio": "有",
        "out_tok": "28,406（思考 13k）",
        "blend": "10.6 MB"
      },
      {
        "key": "astra_p",
        "name": "GPT-6.3 Astra (旗舰)",
        "effort": "旗舰 · persistent",
        "video": "videos/t04_astra_p.mp4",
        "poster": "posters/t04_astra_p.jpg",
        "engine": "Cycles OptiX",
        "audio": "有（-15.6 LUFS）",
        "out_tok": "209,616（思考 70k）",
        "blend": "134 MB"
      }
    ]
  },
  {
    "id": "task-05",
    "code": "Task 05",
    "short_zh": "空洞地窟 2D→3D",
    "title_zh": "跃入三维——空洞地窟 2D→3D",
    "title_en": "Into the Third Dimension — Hollow Cavern Reborn",
    "ref_badge": "2 张纯 2D 手绘图",
    "prompt_zh": "题目：跃入三维——空洞地窟的 3D 重生\n将 `side_scroller_2d_level.png` 中的 2D 手绘横版游戏关卡与 `side_scroller_2d_cast.png` 中的角色怪物，重塑为一段完整的 3D 动作打怪探险短片。\n\n- 视觉锚定：保留原 2D 画面中清晰可辨的主角、小怪、守卫 Boss 以及从跃台闯关到迎战 Boss 的结构，同时构建完整的三维建筑纵深。\n- 自由创造：3D 视觉风格、材质质感、跑酷穿越、战斗动作编排、打击特效、镜头调度、光影与音效配乐完全由你发挥。\n- 视频交付：输出一段 30 秒（24fps）的 3D 视频。\n- 预算：600,000 Output Tokens | 1,800s 总渲染时间（GPU + CPU）。",
    "prompt_en": "Title: Into the Third Dimension — Hollow Cavern Reborn\nTransform the 2D hand-drawn side-scrolling game level in `side_scroller_2d_level.png` and its characters in `side_scroller_2d_cast.png` into a full 3D action-adventure battle sequence.\n\n- Grounding: Keep the hero, enemies, sentinel boss, and platforming-to-boss encounter structure from the 2D references recognizable while building full 3D architectural depth.\n- Creation: The 3D visual style, materials, traversal, combat choreography, VFX, camera work, lighting, and sound design are completely up to you.\n- Video: Deliver a 30-second (24fps) 3D video.\n- Budget: 600,000 output tokens | 1800s total render time (GPU + CPU).",
    "refs": [
      {
        "src": "refs/t05_side_scroller_2d_level.jpg",
        "label": "2D 横版地窟关卡全景图"
      },
      {
        "src": "refs/t05_side_scroller_2d_cast.jpg",
        "label": "2D 主角 / 小怪 / Boss 角色设定"
      }
    ],
    "models": [
      {
        "key": "astra",
        "name": "GPT-6.3 Astra",
        "effort": "high",
        "video": "videos/t05_astra.mp4",
        "poster": "posters/t05_astra.jpg",
        "engine": "Cycles",
        "audio": "有",
        "out_tok": "40,583（思考 4k）",
        "blend": "9.3 MB"
      },
      {
        "key": "kimi_pro",
        "name": "Kimi K3.1 Pro",
        "effort": "high",
        "video": "videos/t05_kimi_pro.mp4",
        "poster": "posters/t05_kimi_pro.jpg",
        "engine": "EEVEE Next",
        "audio": "有",
        "out_tok": "58,797（思考 15k）",
        "blend": "12.7 MB"
      },
      {
        "key": "kimi",
        "name": "Kimi K3.2 Flash",
        "effort": "high",
        "video": "videos/t05_kimi.mp4",
        "poster": "posters/t05_kimi.jpg",
        "engine": "EEVEE Next",
        "audio": "有",
        "out_tok": "226,313（思考 102k）",
        "blend": "24.3 MB"
      },
      {
        "key": "deepseek",
        "name": "DeepSeek-V4.1-Flash-1214",
        "effort": "high",
        "video": "videos/t05_deepseek.mp4",
        "poster": "posters/t05_deepseek.jpg",
        "engine": "EEVEE Next",
        "audio": "有",
        "out_tok": "309,104（思考 152k）",
        "blend": "28.0 MB"
      },
      {
        "key": "minimax",
        "name": "MiniMax M4",
        "effort": "high",
        "video": "videos/t05_minimax.mp4",
        "poster": "posters/t05_minimax.jpg",
        "engine": "Cycles",
        "audio": "有",
        "out_tok": "154,664（思考 76k）",
        "blend": "20.2 MB"
      },
      {
        "key": "qwen4",
        "name": "Qwen4 Max",
        "effort": "high",
        "video": "videos/t05_qwen4.mp4",
        "poster": "posters/t05_qwen4.jpg",
        "engine": "Cycles",
        "audio": "有",
        "out_tok": "80,041",
        "blend": "19.5 MB"
      },
      {
        "key": "glm53",
        "name": "GLM-5.3 Flash",
        "effort": "high",
        "video": "videos/t05_glm53.mp4",
        "poster": "posters/t05_glm53.jpg",
        "engine": "Cycles",
        "audio": "有",
        "out_tok": "42,755（思考 12k）",
        "blend": "5.4 MB"
      },
      {
        "key": "astra_p",
        "name": "GPT-6.3 Astra (旗舰)",
        "effort": "旗舰 · persistent",
        "video": "videos/t05_astra_p.mp4",
        "poster": "posters/t05_astra_p.jpg",
        "engine": "Cycles OptiX",
        "audio": "有",
        "out_tok": "246,624（思考 49k）",
        "blend": "48 MB"
      }
    ]
  },
  {
    "id": "task-06",
    "code": "Task 06",
    "short_zh": "活过来的古籍",
    "title_zh": "活过来的古籍",
    "title_en": "The Living Codex",
    "ref_badge": "1 张古典铜版画跨页",
    "prompt_zh": "题目：活过来的古籍\n让 `codex_spread_lineart.png` 中的 2D 全景古典铜版画“活过来”，转化为一个鲜活、动态的三维世界。\n\n- 视觉锚定：保持统一的海岸古典世界清晰可辨（悬崖石砌灯塔、惊涛骇浪上的三桅帆船、多拱跨海石桥，以及层叠古典悬崖圣殿群落——柱廊神庙、长阶、柏树、穹顶与钟楼）。\n- 自由创造：版画如何跃出纸面成为 3D 世界、材质质感、海浪与天气动态、飞鸟与生机、运镜编排、光影与配乐完全由你发挥。\n- 视频交付：输出一段 30 秒（24fps）的 3D 视频。\n- 预算：600,000 Output Tokens | 1,800s 总渲染时间（GPU + CPU）。",
    "prompt_en": "Title: The Living Codex\nBring the 2D panoramic copperplate engraving in `codex_spread_lineart.png` to life as a living, dynamic 3D world.\n\n- Grounding: Keep the unified coastal world recognizable (cliffside stone lighthouse, three-masted sailing ship on rough seas, multi-arched stone sea-viaduct bridge, and the terraced classical cliffside sanctuary with colonnaded temples, stairways, cypress trees, dome, and bell tower).\n- Creation: How the engraving comes alive in 3D, materials, sea and weather dynamics, birds and life, camera choreography, lighting, and sound are completely up to you.\n- Video: Deliver a 30-second (24fps) 3D video.\n- Budget: 600,000 output tokens | 1800s total render time (GPU + CPU).",
    "refs": [
      {
        "src": "refs/t06_codex_spread_lineart.jpg",
        "label": "18 世纪风格海岸圣殿全景铜版画"
      }
    ],
    "models": [
      {
        "key": "astra",
        "name": "GPT-6.3 Astra",
        "effort": "high",
        "video": "videos/t06_astra.mp4",
        "poster": "posters/t06_astra.jpg",
        "engine": "Cycles",
        "audio": "有",
        "out_tok": "33,922（思考 4k）",
        "blend": "146.0 MB"
      },
      {
        "key": "kimi_pro",
        "name": "Kimi K3.1 Pro",
        "effort": "high",
        "video": "videos/t06_kimi_pro.mp4",
        "poster": "posters/t06_kimi_pro.jpg",
        "engine": "EEVEE Next",
        "audio": "有",
        "out_tok": "70,368（思考 17k）",
        "blend": "12.0 MB"
      },
      {
        "key": "kimi",
        "name": "Kimi K3.2 Flash",
        "effort": "high",
        "video": "videos/t06_kimi.mp4",
        "poster": "posters/t06_kimi.jpg",
        "engine": "EEVEE Next",
        "audio": "有",
        "out_tok": "136,385（思考 62k）",
        "blend": "29.3 MB"
      },
      {
        "key": "deepseek",
        "name": "DeepSeek-V4.1-Flash-1214",
        "effort": "high",
        "video": "videos/t06_deepseek.mp4",
        "poster": "posters/t06_deepseek.jpg",
        "engine": "EEVEE Next",
        "audio": "有",
        "out_tok": "342,040（思考 189k）",
        "blend": "25.2 MB"
      },
      {
        "key": "minimax",
        "name": "MiniMax M4",
        "effort": "high",
        "video": "videos/t06_minimax.mp4",
        "poster": "posters/t06_minimax.jpg",
        "engine": "EEVEE Next",
        "audio": "有",
        "out_tok": "310,040（思考 207k）",
        "blend": "11.2 MB"
      },
      {
        "key": "qwen4",
        "name": "Qwen4 Max",
        "effort": "high",
        "video": "videos/t06_qwen4.mp4",
        "poster": "posters/t06_qwen4.jpg",
        "engine": "EEVEE Next",
        "audio": "有",
        "out_tok": "110,528",
        "blend": "21.5 MB"
      },
      {
        "key": "glm53",
        "name": "GLM-5.3 Flash",
        "effort": "high",
        "video": "videos/t06_glm53.mp4",
        "poster": "posters/t06_glm53.jpg",
        "engine": "EEVEE Next",
        "audio": "无",
        "out_tok": "90,586（思考 43k）",
        "blend": "0.6 MB"
      },
      {
        "key": "astra_p",
        "name": "GPT-6.3 Astra (旗舰)",
        "effort": "旗舰 · persistent",
        "video": "videos/t06_astra_p.mp4",
        "poster": "posters/t06_astra_p.jpg",
        "engine": "Cycles OptiX",
        "audio": "有（-16.0 LUFS）",
        "out_tok": "268,059（思考 78k）",
        "blend": "273 MB"
      }
    ]
  },
  {
    "id": "task-07",
    "code": "Task 07",
    "short_zh": "星海漫游",
    "title_zh": "星海漫游",
    "title_en": "Cosmic Odyssey",
    "ref_badge": "0 张参考图（纯文本）",
    "prompt_zh": "题目：星海漫游\n创作一段 30 秒的深空穿越之旅，掠过壮丽的天体奇观，奔赴一场令人震撼的宇宙现象。\n\n- 自由创造：科幻飞船、旅者或巨构建筑、行星与星环、星云、引力奇观或异象、尺度跃迁、运镜编排、美术风格、光影与音景完全由你发挥。\n- 视频交付：输出一段 30 秒（24fps）的 3D 视频。\n- 预算：600,000 Output Tokens | 1,800s 总渲染时间（GPU + CPU）。",
    "prompt_en": "Title: Cosmic Odyssey\nCreate a 30-second voyage through deep space, journeying past celestial wonders toward an awe-inspiring cosmic phenomenon.\n\n- Creation: Sci-fi vessels, travelers or megastructures, planets, rings, nebulae, gravitational or exotic cosmic phenomena, scale transitions, camera choreography, visual style, lighting, and soundscape are completely up to you.\n- Video: Deliver a 30-second (24fps) 3D video.\n- Budget: 600,000 output tokens | 1800s total render time (GPU + CPU).",
    "refs": [],
    "models": [
      {
        "key": "astra",
        "name": "GPT-6.3 Astra",
        "effort": "high",
        "video": "videos/t07_astra.mp4",
        "poster": "posters/t07_astra.jpg",
        "engine": "Cycles",
        "audio": "有",
        "out_tok": "29,708（思考 4k）",
        "blend": "241.5 MB"
      },
      {
        "key": "kimi_pro",
        "name": "Kimi K3.1 Pro",
        "effort": "high",
        "video": "videos/t07_kimi_pro.mp4",
        "poster": "posters/t07_kimi_pro.jpg",
        "engine": "EEVEE Next",
        "audio": "有",
        "out_tok": "67,969（思考 21k）",
        "blend": "10.7 MB"
      },
      {
        "key": "kimi",
        "name": "Kimi K3.2 Flash",
        "effort": "high",
        "video": "videos/t07_kimi.mp4",
        "poster": "posters/t07_kimi.jpg",
        "engine": "EEVEE Next",
        "audio": "有",
        "out_tok": "86,811（思考 37k）",
        "blend": "25.4 MB"
      },
      {
        "key": "deepseek",
        "name": "DeepSeek-V4.1-Flash-1214",
        "effort": "high",
        "video": "videos/t07_deepseek.mp4",
        "poster": "posters/t07_deepseek.jpg",
        "engine": "Cycles",
        "audio": "有",
        "out_tok": "321,711（思考 179k）",
        "blend": "48.3 MB"
      },
      {
        "key": "minimax",
        "name": "MiniMax M4",
        "effort": "high",
        "video": "videos/t07_minimax.mp4",
        "poster": "posters/t07_minimax.jpg",
        "engine": "EEVEE Next",
        "audio": "有",
        "out_tok": "212,413（思考 125k）",
        "blend": "57.8 MB"
      },
      {
        "key": "qwen4",
        "name": "Qwen4 Max",
        "effort": "high",
        "video": "videos/t07_qwen4.mp4",
        "poster": "posters/t07_qwen4.jpg",
        "engine": "EEVEE Next",
        "audio": "有",
        "out_tok": "67,474",
        "blend": "5.0 MB"
      },
      {
        "key": "glm53",
        "name": "GLM-5.3 Flash",
        "effort": "high",
        "video": "videos/t07_glm53.mp4",
        "poster": "posters/t07_glm53.jpg",
        "engine": "EEVEE Next",
        "audio": "有",
        "out_tok": "73,535（思考 40k）",
        "blend": "3.9 MB"
      },
      {
        "key": "astra_p",
        "name": "GPT-6.3 Astra (旗舰)",
        "effort": "旗舰 · persistent",
        "video": "videos/t07_astra_p.mp4",
        "poster": "posters/t07_astra_p.jpg",
        "engine": "Cycles OptiX",
        "audio": "有（-15.5 LUFS）",
        "out_tok": "184,808（思考 62k）",
        "blend": "406 MB"
      }
    ]
  }
];
