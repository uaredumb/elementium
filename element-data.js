// Extended element properties: electron shells, electronegativity (Pauling), 
// atomic radius (pm), first ionization energy (kJ/mol), magnetic class, radioactive flag, isotopes
// Magnetic: 'ferro', 'para', 'dia', 'none' (none = unknown/not applicable)
// Isotopes: array of {a: mass#, abundance: '%' or 'trace' or 'synthetic', halflife: 'stable' or text}

const EXT = {
  1: {shells:[1], en:2.20, radius:53, ie:1312, magnetic:'dia', radioactive:false, isotopes:[
    {a:1, abundance:'99.985%', halflife:'stable', note:'Protium'},
    {a:2, abundance:'0.015%', halflife:'stable', note:'Deuterium'},
    {a:3, abundance:'trace', halflife:'12.3 yr', note:'Tritium'}]},
  2: {shells:[2], en:null, radius:31, ie:2372, magnetic:'dia', radioactive:false, isotopes:[
    {a:3, abundance:'0.0002%', halflife:'stable'},
    {a:4, abundance:'99.9998%', halflife:'stable'}]},
  3: {shells:[2,1], en:0.98, radius:167, ie:520, magnetic:'para', radioactive:false, isotopes:[
    {a:6, abundance:'7.5%', halflife:'stable'},
    {a:7, abundance:'92.5%', halflife:'stable'}]},
  4: {shells:[2,2], en:1.57, radius:112, ie:899, magnetic:'dia', radioactive:false, isotopes:[
    {a:9, abundance:'100%', halflife:'stable'},
    {a:10, abundance:'trace', halflife:'1.39 Myr', note:'cosmogenic'}]},
  5: {shells:[2,3], en:2.04, radius:87, ie:801, magnetic:'dia', radioactive:false, isotopes:[
    {a:10, abundance:'19.9%', halflife:'stable'},
    {a:11, abundance:'80.1%', halflife:'stable'}]},
  6: {shells:[2,4], en:2.55, radius:67, ie:1086, magnetic:'dia', radioactive:false, isotopes:[
    {a:12, abundance:'98.93%', halflife:'stable'},
    {a:13, abundance:'1.07%', halflife:'stable'},
    {a:14, abundance:'trace', halflife:'5,730 yr', note:'radiocarbon dating'}]},
  7: {shells:[2,5], en:3.04, radius:56, ie:1402, magnetic:'dia', radioactive:false, isotopes:[
    {a:14, abundance:'99.636%', halflife:'stable'},
    {a:15, abundance:'0.364%', halflife:'stable'}]},
  8: {shells:[2,6], en:3.44, radius:48, ie:1314, magnetic:'para', radioactive:false, isotopes:[
    {a:16, abundance:'99.76%', halflife:'stable'},
    {a:17, abundance:'0.04%', halflife:'stable'},
    {a:18, abundance:'0.20%', halflife:'stable'}]},
  9: {shells:[2,7], en:3.98, radius:42, ie:1681, magnetic:'dia', radioactive:false, isotopes:[
    {a:19, abundance:'100%', halflife:'stable'}]},
  10: {shells:[2,8], en:null, radius:38, ie:2081, magnetic:'dia', radioactive:false, isotopes:[
    {a:20, abundance:'90.48%', halflife:'stable'},
    {a:21, abundance:'0.27%', halflife:'stable'},
    {a:22, abundance:'9.25%', halflife:'stable'}]},
  11: {shells:[2,8,1], en:0.93, radius:190, ie:496, magnetic:'para', radioactive:false, isotopes:[
    {a:23, abundance:'100%', halflife:'stable'}]},
  12: {shells:[2,8,2], en:1.31, radius:145, ie:738, magnetic:'para', radioactive:false, isotopes:[
    {a:24, abundance:'78.99%', halflife:'stable'},
    {a:25, abundance:'10.00%', halflife:'stable'},
    {a:26, abundance:'11.01%', halflife:'stable'}]},
  13: {shells:[2,8,3], en:1.61, radius:118, ie:577, magnetic:'para', radioactive:false, isotopes:[
    {a:27, abundance:'100%', halflife:'stable'}]},
  14: {shells:[2,8,4], en:1.90, radius:111, ie:786, magnetic:'dia', radioactive:false, isotopes:[
    {a:28, abundance:'92.23%', halflife:'stable'},
    {a:29, abundance:'4.68%', halflife:'stable'},
    {a:30, abundance:'3.09%', halflife:'stable'}]},
  15: {shells:[2,8,5], en:2.19, radius:98, ie:1012, magnetic:'dia', radioactive:false, isotopes:[
    {a:31, abundance:'100%', halflife:'stable'}]},
  16: {shells:[2,8,6], en:2.58, radius:88, ie:1000, magnetic:'dia', radioactive:false, isotopes:[
    {a:32, abundance:'94.99%', halflife:'stable'},
    {a:33, abundance:'0.75%', halflife:'stable'},
    {a:34, abundance:'4.25%', halflife:'stable'}]},
  17: {shells:[2,8,7], en:3.16, radius:79, ie:1251, magnetic:'dia', radioactive:false, isotopes:[
    {a:35, abundance:'75.76%', halflife:'stable'},
    {a:37, abundance:'24.24%', halflife:'stable'}]},
  18: {shells:[2,8,8], en:null, radius:71, ie:1521, magnetic:'dia', radioactive:false, isotopes:[
    {a:36, abundance:'0.334%', halflife:'stable'},
    {a:38, abundance:'0.063%', halflife:'stable'},
    {a:40, abundance:'99.604%', halflife:'stable'}]},
  19: {shells:[2,8,8,1], en:0.82, radius:243, ie:419, magnetic:'para', radioactive:false, isotopes:[
    {a:39, abundance:'93.26%', halflife:'stable'},
    {a:40, abundance:'0.012%', halflife:'1.25 Byr', note:'K-Ar dating'},
    {a:41, abundance:'6.73%', halflife:'stable'}]},
  20: {shells:[2,8,8,2], en:1.00, radius:194, ie:590, magnetic:'dia', radioactive:false, isotopes:[
    {a:40, abundance:'96.94%', halflife:'stable'},
    {a:42, abundance:'0.65%', halflife:'stable'},
    {a:44, abundance:'2.09%', halflife:'stable'}]},
  21: {shells:[2,8,9,2], en:1.36, radius:184, ie:633, magnetic:'para', radioactive:false, isotopes:[
    {a:45, abundance:'100%', halflife:'stable'}]},
  22: {shells:[2,8,10,2], en:1.54, radius:176, ie:659, magnetic:'para', radioactive:false, isotopes:[
    {a:46, abundance:'8.25%', halflife:'stable'},
    {a:47, abundance:'7.44%', halflife:'stable'},
    {a:48, abundance:'73.72%', halflife:'stable'}]},
  23: {shells:[2,8,11,2], en:1.63, radius:171, ie:651, magnetic:'para', radioactive:false, isotopes:[
    {a:50, abundance:'0.25%', halflife:'stable'},
    {a:51, abundance:'99.75%', halflife:'stable'}]},
  24: {shells:[2,8,13,1], en:1.66, radius:166, ie:653, magnetic:'para', radioactive:false, isotopes:[
    {a:52, abundance:'83.79%', halflife:'stable'},
    {a:53, abundance:'9.50%', halflife:'stable'}]},
  25: {shells:[2,8,13,2], en:1.55, radius:161, ie:717, magnetic:'para', radioactive:false, isotopes:[
    {a:55, abundance:'100%', halflife:'stable'}]},
  26: {shells:[2,8,14,2], en:1.83, radius:156, ie:763, magnetic:'ferro', radioactive:false, isotopes:[
    {a:54, abundance:'5.85%', halflife:'stable'},
    {a:56, abundance:'91.75%', halflife:'stable', note:'most stable nucleus'},
    {a:57, abundance:'2.12%', halflife:'stable'}]},
  27: {shells:[2,8,15,2], en:1.88, radius:152, ie:760, magnetic:'ferro', radioactive:false, isotopes:[
    {a:59, abundance:'100%', halflife:'stable'},
    {a:60, abundance:'synthetic', halflife:'5.27 yr', note:'cancer therapy'}]},
  28: {shells:[2,8,16,2], en:1.91, radius:149, ie:737, magnetic:'ferro', radioactive:false, isotopes:[
    {a:58, abundance:'68.08%', halflife:'stable'},
    {a:60, abundance:'26.22%', halflife:'stable'},
    {a:62, abundance:'3.63%', halflife:'stable'}]},
  29: {shells:[2,8,18,1], en:1.90, radius:145, ie:746, magnetic:'dia', radioactive:false, isotopes:[
    {a:63, abundance:'69.15%', halflife:'stable'},
    {a:65, abundance:'30.85%', halflife:'stable'}]},
  30: {shells:[2,8,18,2], en:1.65, radius:142, ie:906, magnetic:'dia', radioactive:false, isotopes:[
    {a:64, abundance:'48.63%', halflife:'stable'},
    {a:66, abundance:'27.90%', halflife:'stable'},
    {a:68, abundance:'18.75%', halflife:'stable'}]},
  31: {shells:[2,8,18,3], en:1.81, radius:136, ie:579, magnetic:'dia', radioactive:false, isotopes:[
    {a:69, abundance:'60.11%', halflife:'stable'},
    {a:71, abundance:'39.89%', halflife:'stable'}]},
  32: {shells:[2,8,18,4], en:2.01, radius:125, ie:762, magnetic:'dia', radioactive:false, isotopes:[
    {a:70, abundance:'20.52%', halflife:'stable'},
    {a:72, abundance:'27.45%', halflife:'stable'},
    {a:74, abundance:'36.50%', halflife:'stable'}]},
  33: {shells:[2,8,18,5], en:2.18, radius:114, ie:947, magnetic:'dia', radioactive:false, isotopes:[
    {a:75, abundance:'100%', halflife:'stable'}]},
  34: {shells:[2,8,18,6], en:2.55, radius:103, ie:941, magnetic:'dia', radioactive:false, isotopes:[
    {a:78, abundance:'23.77%', halflife:'stable'},
    {a:80, abundance:'49.61%', halflife:'stable'},
    {a:82, abundance:'8.73%', halflife:'stable'}]},
  35: {shells:[2,8,18,7], en:2.96, radius:94, ie:1140, magnetic:'dia', radioactive:false, isotopes:[
    {a:79, abundance:'50.69%', halflife:'stable'},
    {a:81, abundance:'49.31%', halflife:'stable'}]},
  36: {shells:[2,8,18,8], en:3.00, radius:88, ie:1351, magnetic:'dia', radioactive:false, isotopes:[
    {a:84, abundance:'56.99%', halflife:'stable'},
    {a:86, abundance:'17.28%', halflife:'stable'}]},
  37: {shells:[2,8,18,8,1], en:0.82, radius:265, ie:403, magnetic:'para', radioactive:false, isotopes:[
    {a:85, abundance:'72.17%', halflife:'stable'},
    {a:87, abundance:'27.83%', halflife:'49.2 Byr', note:'Rb-Sr dating'}]},
  38: {shells:[2,8,18,8,2], en:0.95, radius:219, ie:549, magnetic:'para', radioactive:false, isotopes:[
    {a:86, abundance:'9.86%', halflife:'stable'},
    {a:88, abundance:'82.58%', halflife:'stable'},
    {a:90, abundance:'synthetic', halflife:'28.8 yr', note:'fallout concern'}]},
  39: {shells:[2,8,18,9,2], en:1.22, radius:212, ie:600, magnetic:'para', radioactive:false, isotopes:[
    {a:89, abundance:'100%', halflife:'stable'},
    {a:90, abundance:'synthetic', halflife:'64.1 hr', note:'liver cancer therapy'}]},
  40: {shells:[2,8,18,10,2], en:1.33, radius:206, ie:640, magnetic:'para', radioactive:false, isotopes:[
    {a:90, abundance:'51.45%', halflife:'stable'},
    {a:91, abundance:'11.22%', halflife:'stable'},
    {a:94, abundance:'17.38%', halflife:'stable'}]},
  41: {shells:[2,8,18,12,1], en:1.6, radius:198, ie:652, magnetic:'para', radioactive:false, isotopes:[
    {a:93, abundance:'100%', halflife:'stable'}]},
  42: {shells:[2,8,18,13,1], en:2.16, radius:190, ie:684, magnetic:'para', radioactive:false, isotopes:[
    {a:95, abundance:'15.92%', halflife:'stable'},
    {a:98, abundance:'24.39%', halflife:'stable'},
    {a:99, abundance:'synthetic', halflife:'66 hr', note:'parent of Tc-99m'}]},
  43: {shells:[2,8,18,13,2], en:1.9, radius:183, ie:702, magnetic:'para', radioactive:true, isotopes:[
    {a:97, abundance:'synthetic', halflife:'4.21 Myr', note:'longest lived'},
    {a:99, abundance:'synthetic', halflife:'211,000 yr'},
    {a:'99m', abundance:'synthetic', halflife:'6 hr', note:'medical imaging'}]},
  44: {shells:[2,8,18,15,1], en:2.2, radius:178, ie:710, magnetic:'para', radioactive:false, isotopes:[
    {a:96, abundance:'5.54%', halflife:'stable'},
    {a:101, abundance:'17.06%', halflife:'stable'},
    {a:102, abundance:'31.55%', halflife:'stable'}]},
  45: {shells:[2,8,18,16,1], en:2.28, radius:173, ie:720, magnetic:'para', radioactive:false, isotopes:[
    {a:103, abundance:'100%', halflife:'stable'}]},
  46: {shells:[2,8,18,18], en:2.20, radius:169, ie:804, magnetic:'para', radioactive:false, isotopes:[
    {a:105, abundance:'22.33%', halflife:'stable'},
    {a:106, abundance:'27.33%', halflife:'stable'},
    {a:108, abundance:'26.46%', halflife:'stable'}]},
  47: {shells:[2,8,18,18,1], en:1.93, radius:165, ie:731, magnetic:'dia', radioactive:false, isotopes:[
    {a:107, abundance:'51.84%', halflife:'stable'},
    {a:109, abundance:'48.16%', halflife:'stable'}]},
  48: {shells:[2,8,18,18,2], en:1.69, radius:161, ie:868, magnetic:'dia', radioactive:false, isotopes:[
    {a:110, abundance:'12.49%', halflife:'stable'},
    {a:112, abundance:'24.13%', halflife:'stable'},
    {a:114, abundance:'28.73%', halflife:'stable'}]},
  49: {shells:[2,8,18,18,3], en:1.78, radius:156, ie:558, magnetic:'dia', radioactive:false, isotopes:[
    {a:113, abundance:'4.28%', halflife:'stable'},
    {a:115, abundance:'95.72%', halflife:'441 Tyr', note:'effectively stable'}]},
  50: {shells:[2,8,18,18,4], en:1.96, radius:145, ie:709, magnetic:'dia', radioactive:false, isotopes:[
    {a:116, abundance:'14.54%', halflife:'stable'},
    {a:118, abundance:'24.22%', halflife:'stable'},
    {a:120, abundance:'32.58%', halflife:'stable'}]},
  51: {shells:[2,8,18,18,5], en:2.05, radius:133, ie:834, magnetic:'dia', radioactive:false, isotopes:[
    {a:121, abundance:'57.21%', halflife:'stable'},
    {a:123, abundance:'42.79%', halflife:'stable'}]},
  52: {shells:[2,8,18,18,6], en:2.1, radius:123, ie:869, magnetic:'dia', radioactive:false, isotopes:[
    {a:128, abundance:'31.74%', halflife:'2.2e24 yr', note:'longest measured'},
    {a:130, abundance:'34.08%', halflife:'7.9e20 yr'}]},
  53: {shells:[2,8,18,18,7], en:2.66, radius:115, ie:1008, magnetic:'dia', radioactive:false, isotopes:[
    {a:127, abundance:'100%', halflife:'stable'},
    {a:131, abundance:'synthetic', halflife:'8.02 days', note:'thyroid therapy'}]},
  54: {shells:[2,8,18,18,8], en:2.6, radius:108, ie:1170, magnetic:'dia', radioactive:false, isotopes:[
    {a:129, abundance:'26.44%', halflife:'stable'},
    {a:131, abundance:'21.18%', halflife:'stable'},
    {a:132, abundance:'26.89%', halflife:'stable'}]},
  55: {shells:[2,8,18,18,8,1], en:0.79, radius:298, ie:376, magnetic:'para', radioactive:false, isotopes:[
    {a:133, abundance:'100%', halflife:'stable', note:'defines the second'},
    {a:137, abundance:'synthetic', halflife:'30.17 yr', note:'fallout concern'}]},
  56: {shells:[2,8,18,18,8,2], en:0.89, radius:253, ie:503, magnetic:'para', radioactive:false, isotopes:[
    {a:134, abundance:'2.42%', halflife:'stable'},
    {a:137, abundance:'11.23%', halflife:'stable'},
    {a:138, abundance:'71.70%', halflife:'stable'}]},
  57: {shells:[2,8,18,18,9,2], en:1.10, radius:226, ie:538, magnetic:'para', radioactive:false, isotopes:[
    {a:138, abundance:'0.09%', halflife:'105 Byr'},
    {a:139, abundance:'99.91%', halflife:'stable'}]},
  58: {shells:[2,8,18,19,9,2], en:1.12, radius:210, ie:534, magnetic:'para', radioactive:false, isotopes:[
    {a:140, abundance:'88.45%', halflife:'stable'},
    {a:142, abundance:'11.11%', halflife:'5e16 yr'}]},
  59: {shells:[2,8,18,21,8,2], en:1.13, radius:247, ie:527, magnetic:'para', radioactive:false, isotopes:[
    {a:141, abundance:'100%', halflife:'stable'}]},
  60: {shells:[2,8,18,22,8,2], en:1.14, radius:206, ie:533, magnetic:'para', radioactive:false, isotopes:[
    {a:142, abundance:'27.2%', halflife:'stable'},
    {a:144, abundance:'23.8%', halflife:'2.3e15 yr'},
    {a:146, abundance:'17.2%', halflife:'stable'}]},
  61: {shells:[2,8,18,23,8,2], en:1.13, radius:205, ie:540, magnetic:'para', radioactive:true, isotopes:[
    {a:145, abundance:'synthetic', halflife:'17.7 yr', note:'longest lived'},
    {a:147, abundance:'synthetic', halflife:'2.62 yr', note:'luminous paint'}]},
  62: {shells:[2,8,18,24,8,2], en:1.17, radius:238, ie:545, magnetic:'para', radioactive:false, isotopes:[
    {a:147, abundance:'14.99%', halflife:'106 Byr'},
    {a:152, abundance:'26.75%', halflife:'stable'},
    {a:154, abundance:'22.75%', halflife:'stable'}]},
  63: {shells:[2,8,18,25,8,2], en:1.2, radius:231, ie:547, magnetic:'para', radioactive:false, isotopes:[
    {a:151, abundance:'47.81%', halflife:'1.7e18 yr'},
    {a:153, abundance:'52.19%', halflife:'stable'}]},
  64: {shells:[2,8,18,25,9,2], en:1.20, radius:233, ie:593, magnetic:'ferro', radioactive:false, isotopes:[
    {a:155, abundance:'14.80%', halflife:'stable'},
    {a:157, abundance:'15.65%', halflife:'stable'},
    {a:158, abundance:'24.84%', halflife:'stable'}]},
  65: {shells:[2,8,18,27,8,2], en:1.2, radius:225, ie:566, magnetic:'para', radioactive:false, isotopes:[
    {a:159, abundance:'100%', halflife:'stable'}]},
  66: {shells:[2,8,18,28,8,2], en:1.22, radius:228, ie:573, magnetic:'para', radioactive:false, isotopes:[
    {a:161, abundance:'18.91%', halflife:'stable'},
    {a:162, abundance:'25.51%', halflife:'stable'},
    {a:164, abundance:'28.26%', halflife:'stable'}]},
  67: {shells:[2,8,18,29,8,2], en:1.23, radius:226, ie:581, magnetic:'para', radioactive:false, isotopes:[
    {a:165, abundance:'100%', halflife:'stable'}]},
  68: {shells:[2,8,18,30,8,2], en:1.24, radius:226, ie:589, magnetic:'para', radioactive:false, isotopes:[
    {a:166, abundance:'33.50%', halflife:'stable'},
    {a:167, abundance:'22.87%', halflife:'stable'},
    {a:168, abundance:'26.98%', halflife:'stable'}]},
  69: {shells:[2,8,18,31,8,2], en:1.25, radius:222, ie:597, magnetic:'para', radioactive:false, isotopes:[
    {a:169, abundance:'100%', halflife:'stable'}]},
  70: {shells:[2,8,18,32,8,2], en:1.1, radius:222, ie:603, magnetic:'para', radioactive:false, isotopes:[
    {a:172, abundance:'21.75%', halflife:'stable'},
    {a:173, abundance:'16.10%', halflife:'stable'},
    {a:174, abundance:'31.90%', halflife:'stable'}]},
  71: {shells:[2,8,18,32,9,2], en:1.27, radius:217, ie:524, magnetic:'para', radioactive:false, isotopes:[
    {a:175, abundance:'97.40%', halflife:'stable'},
    {a:176, abundance:'2.60%', halflife:'37.8 Byr'}]},
  72: {shells:[2,8,18,32,10,2], en:1.3, radius:208, ie:659, magnetic:'para', radioactive:false, isotopes:[
    {a:177, abundance:'18.60%', halflife:'stable'},
    {a:178, abundance:'27.28%', halflife:'stable'},
    {a:180, abundance:'35.08%', halflife:'stable'}]},
  73: {shells:[2,8,18,32,11,2], en:1.5, radius:200, ie:761, magnetic:'para', radioactive:false, isotopes:[
    {a:180, abundance:'0.012%', halflife:'stable'},
    {a:181, abundance:'99.988%', halflife:'stable'}]},
  74: {shells:[2,8,18,32,12,2], en:2.36, radius:193, ie:770, magnetic:'para', radioactive:false, isotopes:[
    {a:182, abundance:'26.50%', halflife:'stable'},
    {a:184, abundance:'30.64%', halflife:'stable'},
    {a:186, abundance:'28.43%', halflife:'stable'}]},
  75: {shells:[2,8,18,32,13,2], en:1.9, radius:188, ie:760, magnetic:'para', radioactive:false, isotopes:[
    {a:185, abundance:'37.4%', halflife:'stable'},
    {a:187, abundance:'62.6%', halflife:'41.2 Byr'}]},
  76: {shells:[2,8,18,32,14,2], en:2.2, radius:185, ie:840, magnetic:'para', radioactive:false, isotopes:[
    {a:189, abundance:'16.15%', halflife:'stable'},
    {a:190, abundance:'26.26%', halflife:'stable'},
    {a:192, abundance:'40.78%', halflife:'stable'}]},
  77: {shells:[2,8,18,32,15,2], en:2.20, radius:180, ie:880, magnetic:'para', radioactive:false, isotopes:[
    {a:191, abundance:'37.3%', halflife:'stable'},
    {a:193, abundance:'62.7%', halflife:'stable'}]},
  78: {shells:[2,8,18,32,17,1], en:2.28, radius:177, ie:870, magnetic:'para', radioactive:false, isotopes:[
    {a:194, abundance:'32.86%', halflife:'stable'},
    {a:195, abundance:'33.78%', halflife:'stable'},
    {a:196, abundance:'25.21%', halflife:'stable'}]},
  79: {shells:[2,8,18,32,18,1], en:2.54, radius:174, ie:890, magnetic:'dia', radioactive:false, isotopes:[
    {a:197, abundance:'100%', halflife:'stable'}]},
  80: {shells:[2,8,18,32,18,2], en:2.00, radius:171, ie:1007, magnetic:'dia', radioactive:false, isotopes:[
    {a:199, abundance:'16.87%', halflife:'stable'},
    {a:200, abundance:'23.10%', halflife:'stable'},
    {a:202, abundance:'29.86%', halflife:'stable'}]},
  81: {shells:[2,8,18,32,18,3], en:1.62, radius:156, ie:589, magnetic:'dia', radioactive:false, isotopes:[
    {a:203, abundance:'29.52%', halflife:'stable'},
    {a:205, abundance:'70.48%', halflife:'stable'}]},
  82: {shells:[2,8,18,32,18,4], en:2.33, radius:154, ie:716, magnetic:'dia', radioactive:false, isotopes:[
    {a:204, abundance:'1.4%', halflife:'stable'},
    {a:206, abundance:'24.1%', halflife:'stable'},
    {a:208, abundance:'52.4%', halflife:'stable', note:'heaviest stable nuclide'}]},
  83: {shells:[2,8,18,32,18,5], en:2.02, radius:143, ie:703, magnetic:'dia', radioactive:false, isotopes:[
    {a:209, abundance:'100%', halflife:'1.9e19 yr', note:'effectively stable'}]},
  84: {shells:[2,8,18,32,18,6], en:2.0, radius:135, ie:812, magnetic:'none', radioactive:true, isotopes:[
    {a:209, abundance:'synthetic', halflife:'124 yr', note:'longest lived'},
    {a:210, abundance:'trace', halflife:'138 days', note:'Litvinenko poison'}]},
  85: {shells:[2,8,18,32,18,7], en:2.2, radius:127, ie:899, magnetic:'none', radioactive:true, isotopes:[
    {a:210, abundance:'synthetic', halflife:'8.1 hr', note:'longest lived'},
    {a:211, abundance:'synthetic', halflife:'7.2 hr', note:'cancer therapy'}]},
  86: {shells:[2,8,18,32,18,8], en:2.2, radius:120, ie:1037, magnetic:'none', radioactive:true, isotopes:[
    {a:222, abundance:'trace', halflife:'3.82 days', note:'lung cancer risk'}]},
  87: {shells:[2,8,18,32,18,8,1], en:0.7, radius:348, ie:380, magnetic:'none', radioactive:true, isotopes:[
    {a:223, abundance:'trace', halflife:'22 min', note:'longest lived'}]},
  88: {shells:[2,8,18,32,18,8,2], en:0.9, radius:283, ie:509, magnetic:'none', radioactive:true, isotopes:[
    {a:226, abundance:'trace', halflife:'1,600 yr', note:'Curie discovery'},
    {a:228, abundance:'trace', halflife:'5.75 yr'}]},
  89: {shells:[2,8,18,32,18,9,2], en:1.1, radius:247, ie:499, magnetic:'none', radioactive:true, isotopes:[
    {a:225, abundance:'synthetic', halflife:'10 days', note:'targeted alpha therapy'},
    {a:227, abundance:'trace', halflife:'21.77 yr'}]},
  90: {shells:[2,8,18,32,18,10,2], en:1.3, radius:245, ie:587, magnetic:'para', radioactive:true, isotopes:[
    {a:230, abundance:'trace', halflife:'75,400 yr'},
    {a:232, abundance:'100%', halflife:'14.05 Byr', note:'Earth heat source'}]},
  91: {shells:[2,8,18,32,20,9,2], en:1.5, radius:243, ie:568, magnetic:'para', radioactive:true, isotopes:[
    {a:231, abundance:'100%', halflife:'32,760 yr', note:'parent of Ac'}]},
  92: {shells:[2,8,18,32,21,9,2], en:1.38, radius:241, ie:598, magnetic:'para', radioactive:true, isotopes:[
    {a:234, abundance:'0.0055%', halflife:'245,500 yr'},
    {a:235, abundance:'0.72%', halflife:'703.8 Myr', note:'fissile'},
    {a:238, abundance:'99.27%', halflife:'4.47 Byr'}]},
  93: {shells:[2,8,18,32,22,9,2], en:1.36, radius:239, ie:604, magnetic:'para', radioactive:true, isotopes:[
    {a:237, abundance:'synthetic', halflife:'2.14 Myr', note:'longest lived'}]},
  94: {shells:[2,8,18,32,24,8,2], en:1.28, radius:243, ie:585, magnetic:'para', radioactive:true, isotopes:[
    {a:238, abundance:'synthetic', halflife:'87.7 yr', note:'RTG fuel'},
    {a:239, abundance:'synthetic', halflife:'24,110 yr', note:'fissile'}]},
  95: {shells:[2,8,18,32,25,8,2], en:1.3, radius:244, ie:578, magnetic:'para', radioactive:true, isotopes:[
    {a:241, abundance:'synthetic', halflife:'432.2 yr', note:'smoke detectors'},
    {a:243, abundance:'synthetic', halflife:'7,370 yr'}]},
  96: {shells:[2,8,18,32,25,9,2], en:1.3, radius:245, ie:581, magnetic:'para', radioactive:true, isotopes:[
    {a:244, abundance:'synthetic', halflife:'18.1 yr'},
    {a:247, abundance:'synthetic', halflife:'15.6 Myr', note:'longest lived'}]},
  97: {shells:[2,8,18,32,27,8,2], en:1.3, radius:244, ie:601, magnetic:'para', radioactive:true, isotopes:[
    {a:247, abundance:'synthetic', halflife:'1,380 yr', note:'longest lived'},
    {a:249, abundance:'synthetic', halflife:'330 days', note:'Ts-117 target'}]},
  98: {shells:[2,8,18,32,28,8,2], en:1.3, radius:245, ie:608, magnetic:'para', radioactive:true, isotopes:[
    {a:251, abundance:'synthetic', halflife:'898 yr', note:'longest lived'},
    {a:252, abundance:'synthetic', halflife:'2.65 yr', note:'neutron source'}]},
  99: {shells:[2,8,18,32,29,8,2], en:1.3, radius:246, ie:619, magnetic:'para', radioactive:true, isotopes:[
    {a:252, abundance:'synthetic', halflife:'472 days', note:'longest lived'},
    {a:254, abundance:'synthetic', halflife:'276 days'}]},
  100: {shells:[2,8,18,32,30,8,2], en:1.3, radius:null, ie:627, magnetic:'none', radioactive:true, isotopes:[
    {a:257, abundance:'synthetic', halflife:'100.5 days', note:'longest lived'}]},
  101: {shells:[2,8,18,32,31,8,2], en:1.3, radius:null, ie:635, magnetic:'none', radioactive:true, isotopes:[
    {a:258, abundance:'synthetic', halflife:'51.5 days', note:'longest lived'}]},
  102: {shells:[2,8,18,32,32,8,2], en:1.3, radius:null, ie:642, magnetic:'none', radioactive:true, isotopes:[
    {a:259, abundance:'synthetic', halflife:'58 min', note:'longest lived'}]},
  103: {shells:[2,8,18,32,32,8,3], en:1.3, radius:null, ie:470, magnetic:'none', radioactive:true, isotopes:[
    {a:266, abundance:'synthetic', halflife:'11 hr', note:'longest lived'}]},
  104: {shells:[2,8,18,32,32,10,2], en:null, radius:null, ie:580, magnetic:'none', radioactive:true, isotopes:[
    {a:267, abundance:'synthetic', halflife:'1.3 hr', note:'longest lived'}]},
  105: {shells:[2,8,18,32,32,11,2], en:null, radius:null, ie:665, magnetic:'none', radioactive:true, isotopes:[
    {a:268, abundance:'synthetic', halflife:'30 hr', note:'longest lived'}]},
  106: {shells:[2,8,18,32,32,12,2], en:null, radius:null, ie:757, magnetic:'none', radioactive:true, isotopes:[
    {a:269, abundance:'synthetic', halflife:'14 min', note:'longest lived'}]},
  107: {shells:[2,8,18,32,32,13,2], en:null, radius:null, ie:740, magnetic:'none', radioactive:true, isotopes:[
    {a:270, abundance:'synthetic', halflife:'61 sec'},
    {a:274, abundance:'synthetic', halflife:'40 sec'}]},
  108: {shells:[2,8,18,32,32,14,2], en:null, radius:null, ie:730, magnetic:'none', radioactive:true, isotopes:[
    {a:269, abundance:'synthetic', halflife:'16 sec'},
    {a:270, abundance:'synthetic', halflife:'9 sec'}]},
  109: {shells:[2,8,18,32,32,15,2], en:null, radius:null, ie:800, magnetic:'none', radioactive:true, isotopes:[
    {a:278, abundance:'synthetic', halflife:'4.5 sec'}]},
  110: {shells:[2,8,18,32,32,16,2], en:null, radius:null, ie:960, magnetic:'none', radioactive:true, isotopes:[
    {a:281, abundance:'synthetic', halflife:'14 sec'}]},
  111: {shells:[2,8,18,32,32,17,2], en:null, radius:null, ie:1020, magnetic:'none', radioactive:true, isotopes:[
    {a:282, abundance:'synthetic', halflife:'2 min'}]},
  112: {shells:[2,8,18,32,32,18,2], en:null, radius:null, ie:1155, magnetic:'none', radioactive:true, isotopes:[
    {a:285, abundance:'synthetic', halflife:'29 sec'}]},
  113: {shells:[2,8,18,32,32,18,3], en:null, radius:null, ie:704, magnetic:'none', radioactive:true, isotopes:[
    {a:286, abundance:'synthetic', halflife:'9.5 sec'}]},
  114: {shells:[2,8,18,32,32,18,4], en:null, radius:null, ie:832, magnetic:'none', radioactive:true, isotopes:[
    {a:289, abundance:'synthetic', halflife:'2.6 sec'}]},
  115: {shells:[2,8,18,32,32,18,5], en:null, radius:null, ie:538, magnetic:'none', radioactive:true, isotopes:[
    {a:290, abundance:'synthetic', halflife:'0.65 sec'}]},
  116: {shells:[2,8,18,32,32,18,6], en:null, radius:null, ie:723, magnetic:'none', radioactive:true, isotopes:[
    {a:293, abundance:'synthetic', halflife:'53 ms'}]},
  117: {shells:[2,8,18,32,32,18,7], en:null, radius:null, ie:737, magnetic:'none', radioactive:true, isotopes:[
    {a:294, abundance:'synthetic', halflife:'78 ms'}]},
  118: {shells:[2,8,18,32,32,18,8], en:null, radius:null, ie:839, magnetic:'none', radioactive:true, isotopes:[
    {a:294, abundance:'synthetic', halflife:'0.7 ms'}]},
};
