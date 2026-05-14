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

// =====================================================
// TIMELINE_DATA — "Then vs. Now" milestones per element
// Each entry has three phases: discovery, commercial use, modern impact.
// year can be a number, 'ancient', or null (not yet reached).
// =====================================================
const TIMELINE_DATA = {
  1: { // Hydrogen
    discovery: { year: 1766, note: 'Henry Cavendish isolates "inflammable air" and recognizes it as distinct from common air.' },
    commercial: { year: 1909, note: 'Haber–Bosch process synthesizes ammonia from hydrogen — the foundation of modern fertilizer.' },
    modern: { year: 1958, note: 'NASA adopts liquid hydrogen as rocket fuel; today it powers fuel cells and green energy hopes.' },
  },
  2: { // Helium
    discovery: { year: 1868, note: 'Detected in the Sun\'s spectrum during an eclipse — a full 27 years before being found on Earth.' },
    commercial: { year: 1903, note: 'Texas natural gas wells yield extractable helium; used to lift early airships.' },
    modern: { year: 1957, note: 'Indispensable for MRI scanners, semiconductor manufacturing, and superconductor research.' },
  },
  3: { // Lithium
    discovery: { year: 1817, note: 'Johan August Arfwedson identifies it in the mineral petalite.' },
    commercial: { year: 1923, note: 'First commercial production by Metallgesellschaft AG for use in greases and alloys.' },
    modern: { year: 1991, note: 'Sony releases the first commercial lithium-ion battery — reshaping consumer electronics and EVs.' },
  },
  4: { // Beryllium
    discovery: { year: 1797, note: 'Louis-Nicolas Vauquelin discovers it in beryl and emerald gemstones.' },
    commercial: { year: 1932, note: 'Used in copper-beryllium alloys for non-sparking tools and aerospace springs.' },
    modern: { year: 1990, note: 'Mirrors of beryllium fly on the James Webb Space Telescope.' },
  },
  5: { // Boron
    discovery: { year: 1808, note: 'Davy and Gay-Lussac independently isolate elemental boron.' },
    commercial: { year: 1915, note: 'Pyrex borosilicate glass debuts — shock-resistant cookware revolutionizes kitchens.' },
    modern: { year: 1990, note: 'Boron compounds enable advanced ceramics, nuclear control rods, and semiconductor doping.' },
  },
  6: { // Carbon
    discovery: { year: 'ancient', note: 'Charcoal and soot have been used since prehistory; diamond and graphite known to antiquity.' },
    commercial: { year: 1709, note: 'Abraham Darby uses coke (purified carbon) to smelt iron — kickstarting the Industrial Revolution.' },
    modern: { year: 1985, note: 'Buckminsterfullerene discovered, opening the door to nanotubes and graphene.' },
  },
  7: { // Nitrogen
    discovery: { year: 1772, note: 'Daniel Rutherford isolates "noxious air" — air left after combustion and breathing.' },
    commercial: { year: 1909, note: 'Haber–Bosch fixes atmospheric nitrogen into ammonia — feeding billions through synthetic fertilizer.' },
    modern: { year: 1950, note: 'Liquid nitrogen revolutionizes cryogenics, food preservation, and IVF.' },
  },
  8: { // Oxygen
    discovery: { year: 1774, note: 'Joseph Priestley isolates oxygen by heating mercuric oxide.' },
    commercial: { year: 1903, note: 'Oxy-acetylene welding torches enter shipyards and construction sites worldwide.' },
    modern: { year: 1950, note: 'Medical oxygen therapy and basic oxygen steelmaking become industrial pillars.' },
  },
  9: { // Fluorine
    discovery: { year: 1886, note: 'Henri Moissan finally isolates pure fluorine after decades of failed and fatal attempts.' },
    commercial: { year: 1938, note: 'Teflon (PTFE) discovered accidentally by Roy Plunkett — non-stick coatings transform cookware.' },
    modern: { year: 1956, note: 'Fluoride toothpaste hits the mass market; later, fluorochemicals power semiconductors.' },
  },
  11: { // Sodium
    discovery: { year: 1807, note: 'Humphry Davy isolates sodium by electrolyzing molten lye.' },
    commercial: { year: 1892, note: 'Castner process makes sodium cheap, enabling soap and dye industries.' },
    modern: { year: 1933, note: 'Sodium-vapor street lamps light cities; today sodium is in batteries and reactors.' },
  },
  12: { // Magnesium
    discovery: { year: 1808, note: 'Davy isolates magnesium from magnesia.' },
    commercial: { year: 1916, note: 'WWI fuels demand for incendiary flares and lightweight alloys.' },
    modern: { year: 1936, note: 'Magnesium alloys reshape aircraft and consumer electronics housings.' },
  },
  13: { // Aluminium
    discovery: { year: 1825, note: 'Hans Christian Ørsted produces the first impure sample.' },
    commercial: { year: 1886, note: 'Hall–Héroult electrolytic process drops aluminium\'s price from precious-metal levels.' },
    modern: { year: 1903, note: 'Wright Flyer\'s engine uses aluminium; today it shells aircraft, cans, and skyscrapers.' },
  },
  14: { // Silicon
    discovery: { year: 1824, note: 'Jöns Jacob Berzelius prepares pure silicon for the first time.' },
    commercial: { year: 1947, note: 'Bell Labs invents the transistor — silicon\'s electronic destiny begins.' },
    modern: { year: 1971, note: 'Intel\'s 4004 microprocessor ushers in the modern computing era.' },
  },
  15: { // Phosphorus
    discovery: { year: 1669, note: 'Hennig Brand isolates phosphorus from boiled urine — the first chemically discovered element.' },
    commercial: { year: 1844, note: 'Safety matches commercialized in Sweden, replacing dangerous white phosphorus matches.' },
    modern: { year: 1913, note: 'Phosphate fertilizers boost crop yields globally — now central to food security.' },
  },
  16: { // Sulfur
    discovery: { year: 'ancient', note: 'Known since antiquity as "brimstone"; sulfur springs were exploited in ancient Rome.' },
    commercial: { year: 1839, note: 'Charles Goodyear vulcanizes rubber with sulfur — making it useful for tires and seals.' },
    modern: { year: 1900, note: 'Sulfuric acid becomes the most-produced industrial chemical — backbone of fertilizers, batteries, and refining.' },
  },
  17: { // Chlorine
    discovery: { year: 1774, note: 'Carl Wilhelm Scheele discovers it while studying manganese ores.' },
    commercial: { year: 1908, note: 'Jersey City begins chlorinating drinking water — saving millions of lives from waterborne disease.' },
    modern: { year: 1935, note: 'PVC plastic and chlorine-based disinfectants become household staples.' },
  },
  19: { // Potassium
    discovery: { year: 1807, note: 'Davy isolates potassium for the first time by electrolyzing potash.' },
    commercial: { year: 1861, note: 'Stassfurt potash mines open in Germany — fueling agricultural fertilizer demand.' },
    modern: { year: 1950, note: 'Potassium chloride salts replace sodium for low-blood-pressure diets and IV fluids.' },
  },
  20: { // Calcium
    discovery: { year: 1808, note: 'Davy isolates calcium by electrolysis of lime.' },
    commercial: { year: 1824, note: 'Portland cement patented — calcium-rich concrete becomes the most-used building material on Earth.' },
    modern: { year: 1960, note: 'Calcium supplements for osteoporosis prevention enter mainstream medicine.' },
  },
  22: { // Titanium
    discovery: { year: 1791, note: 'William Gregor identifies titanium in black sand from Cornwall.' },
    commercial: { year: 1948, note: 'Kroll process scales production — titanium becomes commercially viable.' },
    modern: { year: 1962, note: 'SR-71 Blackbird\'s titanium airframe pushes flight to Mach 3; today it\'s in implants, aircraft, and bikes.' },
  },
  24: { // Chromium
    discovery: { year: 1797, note: 'Vauquelin discovers chromium in Siberian red lead.' },
    commercial: { year: 1908, note: 'Harry Brearley patents stainless steel — chromium\'s defining application.' },
    modern: { year: 1924, note: 'Decorative chrome plating booms in the automotive industry, defining mid-century design.' },
  },
  25: { // Manganese
    discovery: { year: 1774, note: 'Johan Gottlieb Gahn isolates manganese.' },
    commercial: { year: 1882, note: 'Robert Hadfield invents Mn steel — used in railway tracks and helmets.' },
    modern: { year: 2010, note: 'Manganese-based cathodes enter mass-market EV batteries.' },
  },
  26: { // Iron
    discovery: { year: 'ancient', note: 'Iron Age begins around 1200 BC — early peoples smelt iron from meteorites and ores.' },
    commercial: { year: 1856, note: 'Henry Bessemer\'s converter slashes the cost of steel — railways, ships, and skyscrapers follow.' },
    modern: { year: 1950, note: 'Basic oxygen steelmaking and continuous casting make iron the most-recycled material in the world.' },
  },
  27: { // Cobalt
    discovery: { year: 1735, note: 'Georg Brandt isolates cobalt — proving the blue color in glass wasn\'t bismuth.' },
    commercial: { year: 1924, note: 'Alnico magnets debut — cobalt alloys deliver record magnetic strength.' },
    modern: { year: 2010, note: 'Cobalt becomes essential to lithium-ion battery cathodes — and a flashpoint for ethical sourcing.' },
  },
  28: { // Nickel
    discovery: { year: 1751, note: 'Axel Fredrik Cronstedt isolates nickel from "kupfernickel" ore.' },
    commercial: { year: 1889, note: 'Nickel-steel armor plate adopted by navies worldwide.' },
    modern: { year: 1950, note: 'Stainless steel and nickel-cadmium batteries make nickel ubiquitous in modern life.' },
  },
  29: { // Copper
    discovery: { year: 'ancient', note: 'Smelted since around 5000 BC — the first metal humans worked at scale.' },
    commercial: { year: 1882, note: 'Edison\'s Pearl Street Station begins electrifying NYC — copper wire becomes civilization\'s nervous system.' },
    modern: { year: 2010, note: 'EVs and renewable infrastructure drive a new copper supercycle.' },
  },
  30: { // Zinc
    discovery: { year: 'ancient', note: 'Brass (copper-zinc alloy) used in antiquity; pure zinc isolated in India by 1300s.' },
    commercial: { year: 1742, note: 'Galvanization (zinc-coating iron) patented — protects steel from rust for over a century.' },
    modern: { year: 1990, note: 'Zinc-air and zinc-bromide batteries explored as grid-scale storage.' },
  },
  33: { // Arsenic
    discovery: { year: 'ancient', note: 'Arsenic compounds known since antiquity; Albertus Magnus isolated the element around 1250.' },
    commercial: { year: 1909, note: 'Paul Ehrlich\'s Salvarsan (arsphenamine) treats syphilis — the first targeted chemotherapy.' },
    modern: { year: 1970, note: 'Gallium arsenide semiconductors enable fast electronics, lasers, and solar cells.' },
  },
  47: { // Silver
    discovery: { year: 'ancient', note: 'Mined since at least 3000 BC; widely used as currency in the ancient Mediterranean.' },
    commercial: { year: 1839, note: 'Daguerreotype photography depends on silver halides — the first practical photo medium.' },
    modern: { year: 2000, note: 'Silver inks and antibacterial coatings emerge in electronics and medical devices.' },
  },
  50: { // Tin
    discovery: { year: 'ancient', note: 'Bronze Age begins around 3300 BC — tin and copper alloy reshapes weapons and tools.' },
    commercial: { year: 1810, note: 'Peter Durand patents the tin can — revolutionizing food preservation.' },
    modern: { year: 1990, note: 'Lead-free tin solders take over electronics manufacturing.' },
  },
  53: { // Iodine
    discovery: { year: 1811, note: 'Bernard Courtois discovers iodine in seaweed ash while making saltpeter for Napoleon\'s army.' },
    commercial: { year: 1839, note: 'Tincture of iodine becomes a battlefield antiseptic.' },
    modern: { year: 1924, note: 'Iodized salt rolls out in the US — virtually eliminating goiter and cretinism.' },
  },
  74: { // Tungsten
    discovery: { year: 1783, note: 'Elhuyar brothers isolate tungsten from wolframite.' },
    commercial: { year: 1904, note: 'William Coolidge develops ductile tungsten — making it usable for light bulb filaments.' },
    modern: { year: 1940, note: 'Tungsten carbide cutting tools dominate machining; tungsten cores in armor-piercing rounds.' },
  },
  78: { // Platinum
    discovery: { year: 1735, note: 'Antonio de Ulloa describes "platina" found by Spanish miners in Colombia.' },
    commercial: { year: 1828, note: 'Used as catalyst in sulfuric acid contact process — quietly powers chemical industry.' },
    modern: { year: 1975, note: 'Catalytic converters in cars become law in the US — slashing urban smog.' },
  },
  79: { // Gold
    discovery: { year: 'ancient', note: 'Worked since at least 4000 BC; the first metal known to humanity.' },
    commercial: { year: 1717, note: 'Britain adopts the gold standard — anchoring global trade for two centuries.' },
    modern: { year: 1950, note: 'Gold contacts in transistors and circuit boards underpin all modern electronics.' },
  },
  80: { // Mercury
    discovery: { year: 'ancient', note: 'Known in China and India since around 1500 BC.' },
    commercial: { year: 1714, note: 'Daniel Fahrenheit invents the mercury thermometer — accurate temperature measurement arrives.' },
    modern: { year: 2013, note: 'Minamata Convention phases out most mercury uses due to neurotoxicity.' },
  },
  82: { // Lead
    discovery: { year: 'ancient', note: 'Roman plumbing — the word "plumbing" comes from Latin plumbum (lead).' },
    commercial: { year: 1859, note: 'Lead-acid battery invented by Gaston Planté — still in every car today.' },
    modern: { year: 1996, note: 'Leaded gasoline phased out globally — one of the largest public-health wins of the 20th century.' },
  },
  88: { // Radium
    discovery: { year: 1898, note: 'Marie and Pierre Curie isolate radium from pitchblende — coining the term "radioactive."' },
    commercial: { year: 1908, note: 'Glow-in-the-dark watch dials and quack health tonics — later revealed as deadly.' },
    modern: { year: 1950, note: 'Mostly abandoned; replaced by safer isotopes for cancer treatment.' },
  },
  92: { // Uranium
    discovery: { year: 1789, note: 'Martin Klaproth isolates uranium from pitchblende.' },
    commercial: { year: 1942, note: 'Chicago Pile-1 achieves the first sustained nuclear chain reaction.' },
    modern: { year: 1956, note: 'Calder Hall opens as the world\'s first commercial nuclear power station.' },
  },
  94: { // Plutonium
    discovery: { year: 1940, note: 'Glenn Seaborg synthesizes plutonium in a Berkeley cyclotron.' },
    commercial: { year: 1945, note: 'Trinity test and Nagasaki bomb — plutonium\'s first applications were destructive.' },
    modern: { year: 1977, note: 'Voyager spacecraft carry plutonium-238 RTGs — still powering them in interstellar space.' },
  },
  95: { // Americium
    discovery: { year: 1944, note: 'Seaborg\'s Berkeley team creates americium in a reactor.' },
    commercial: { year: 1962, note: 'Ionization smoke detectors enter homes — americium-241 saves countless lives.' },
    modern: { year: 2019, note: 'Proposed for next-gen space RTGs as plutonium-238 supply dwindles.' },
  },
  60: { // Neodymium
    discovery: { year: 1885, note: 'Auer von Welsbach separates neodymium from didymium.' },
    commercial: { year: 1934, note: 'Used to color glass and ceramics with vibrant purples.' },
    modern: { year: 1984, note: 'Neodymium-iron-boron magnets — now in every hard drive, headphone, and EV motor.' },
  },
};
// =====================================================

// =====================================================
// USE_CATEGORIES — where elements show up in everyday life
// Each element listed below maps to a per-element note explaining its role.
// =====================================================
const USE_CATEGORIES = {
  phones:       { label: 'Phones & Electronics', icon: '📱', color: '#85B7EB', note: 'Touchscreens, processors, displays, vibration motors, and the radio chips that connect us all.' },
  batteries:    { label: 'Batteries & Power Storage', icon: '🔋', color: '#5DCAA5', note: 'From the AA in your remote to the pack in your EV — chemistry made portable.' },
  medicine:     { label: 'Medicine & Health', icon: '⚕', color: '#F4C0D1', note: 'Vital nutrients, imaging contrast agents, targeted therapies, and surgical implants.' },
  construction: { label: 'Construction & Materials', icon: '🏗', color: '#C8A96E', note: 'The girders, concrete, wiring, and pipes that hold cities together.' },
  cooking:      { label: 'Cooking & Food', icon: '🍳', color: '#FAC775', note: 'In your salt, your pots, your foil, and the trace minerals in everything you eat.' },
  space:        { label: 'Space & Aerospace', icon: '🚀', color: '#AFA9EC', note: 'Rocket fuels, spacecraft alloys, ion thrusters, and the RTGs powering deep-space probes.' },
  energy:       { label: 'Energy & Power Generation', icon: '⚡', color: '#EF9F27', note: 'Solar panels, wind turbines, nuclear reactors, and the grid that ties them together.' },
  jewelry:      { label: 'Jewelry & Decoration', icon: '💎', color: '#E8D5A8', note: 'The metals and stones humans have prized for millennia, plus a few modern surprises.' },
  transport:    { label: 'Transport & Vehicles', icon: '🚗', color: '#97C459', note: 'Car bodies, catalytic converters, jet engines, and the batteries reshaping how we move.' },
  agriculture:  { label: 'Agriculture & Food Production', icon: '🌾', color: '#F5C4B3', note: 'Fertilizers, pesticides, micronutrients, and the chemistry behind feeding 8 billion people.' },
};

// USES_DATA[atomicNumber] = { categoryKey: 'note about this element in this category', ... }
const USES_DATA = {
  1: { // Hydrogen
    energy: 'Fuel cells convert hydrogen + oxygen into electricity with only water as byproduct.',
    space: 'Liquid hydrogen is the highest-efficiency rocket fuel — used in the Space Shuttle main engines and SLS.',
    agriculture: 'Combined with nitrogen via Haber–Bosch to make ammonia fertilizer feeding half the planet.',
  },
  2: { // Helium
    medicine: 'Cools the superconducting magnets inside MRI scanners to near absolute zero.',
    space: 'Pressurizes rocket fuel tanks and was used to lift the Hindenburg-era airships safely (unlike hydrogen).',
    phones: 'Inert atmosphere for growing silicon crystals used in chip manufacturing.',
  },
  3: { // Lithium
    batteries: 'The defining element of modern rechargeable batteries — phones, laptops, EVs, grid storage.',
    medicine: 'Lithium carbonate is a first-line mood stabilizer for bipolar disorder.',
    phones: 'Every smartphone battery contains lithium-ion cells.',
  },
  4: { // Beryllium
    space: 'Mirrors for the James Webb Space Telescope; structural parts in satellites.',
    phones: 'Copper-beryllium springs and connectors inside many electronic components.',
  },
  5: { // Boron
    construction: 'Borax and boric acid in fiberglass insulation; borosilicate (Pyrex) in heat-resistant glass.',
    agriculture: 'Essential micronutrient for plant cell walls — added to fertilizers in low-boron soils.',
    energy: 'Control rods in nuclear reactors absorb neutrons to regulate fission.',
  },
  6: { // Carbon
    construction: 'Steel is iron + carbon; carbon-fiber composites in bridges and skyscrapers.',
    phones: 'Graphite electrodes in lithium-ion battery anodes; graphene in next-gen electronics.',
    transport: 'Carbon-fiber bodies in supercars, F1 cars, and aircraft like the Boeing 787.',
    energy: 'Coal and natural gas still generate most of the world\'s electricity; activated carbon in air filters.',
    jewelry: 'Diamond — the hardest natural material and the most famous gemstone.',
    medicine: 'Activated charcoal in emergency rooms absorbs poisons; carbon-14 dating in biology.',
  },
  7: { // Nitrogen
    agriculture: 'Nitrogen fertilizers (ammonia, urea, nitrates) are responsible for roughly half of all food calories produced.',
    medicine: 'Liquid nitrogen freezes warts and preserves blood, sperm, and embryos.',
    cooking: 'Liquid-nitrogen ice cream and instant freezing in modernist cuisine.',
    space: 'Inert pressurant for spacecraft fuel tanks.',
  },
  8: { // Oxygen
    medicine: 'Supplemental O₂ for anyone with respiratory failure; the most-used drug in hospitals.',
    construction: 'Oxy-acetylene torches cut and weld structural steel.',
    space: 'Liquid oxygen (LOX) is the oxidizer in most rockets; astronauts breathe it on the ISS.',
    energy: 'Every combustion power plant needs O₂; required for basic oxygen steelmaking.',
  },
  9: { // Fluorine
    medicine: 'Fluoride toothpaste hardens enamel; many modern drugs (Prozac, Lipitor) contain fluorine.',
    cooking: 'Teflon (PTFE) non-stick pan coatings.',
    phones: 'Etching gases used in semiconductor manufacturing.',
  },
  11: { // Sodium
    cooking: 'Table salt (NaCl) — the most ancient and essential seasoning.',
    medicine: 'IV saline is the workhorse fluid in hospitals; sodium balance is critical for nerve function.',
    energy: 'Sodium-vapor street lamps; emerging sodium-ion batteries as cheaper Li alternatives.',
  },
  12: { // Magnesium
    transport: 'Lightweight Mg alloys in steering wheels, gearboxes, and aerospace parts.',
    medicine: 'Milk of magnesia for indigestion; magnesium sulfate stops preeclampsia seizures.',
    agriculture: 'Central atom in chlorophyll — every green plant needs magnesium.',
    cooking: 'Found in nuts, leafy greens, and dark chocolate.',
  },
  13: { // Aluminium
    construction: 'Window frames, siding, doors, and structural framing — corrosion-resistant and recyclable.',
    cooking: 'Foil, cans, pots and pans, and beverage containers worldwide.',
    transport: 'Car bodies, airliner skins, and bicycle frames — strength-to-weight champion.',
    phones: 'Phone and laptop unibody chassis machined from aluminium billet.',
  },
  14: { // Silicon
    phones: 'The chip in every phone, laptop, and microcontroller is silicon at heart.',
    energy: 'Photovoltaic solar panels — silicon turns sunlight into electricity.',
    construction: 'Silicates make up most of Earth\'s crust — sand, glass, and concrete.',
  },
  15: { // Phosphorus
    agriculture: 'Phosphate fertilizers — the P in N-P-K — feed crops globally.',
    batteries: 'Lithium iron phosphate (LFP) batteries in EVs and home storage.',
    cooking: 'Essential nutrient in meat, dairy, and grains; phosphate additives in processed foods.',
    medicine: 'Bone and tooth structure is largely calcium phosphate.',
  },
  16: { // Sulfur
    transport: 'Vulcanized rubber tires would not exist without sulfur cross-linking.',
    medicine: 'Sulfa antibiotics — the first widely used antibacterials.',
    agriculture: 'Sulfate fertilizers; ammonium sulfate is a major nitrogen source.',
    energy: 'Sulfuric acid is the most-produced industrial chemical, underpinning fertilizer and refining.',
  },
  17: { // Chlorine
    medicine: 'Water chlorination saved more lives than nearly any other 20th-century intervention.',
    construction: 'PVC pipe, vinyl flooring, and window frames.',
    cooking: 'Half of table salt is chlorine; sodium hypochlorite (bleach) sanitizes kitchens.',
    agriculture: 'Essential plant micronutrient; many pesticides are organochlorines.',
  },
  19: { // Potassium
    agriculture: 'The K in N-P-K fertilizer — critical for plant water regulation and root growth.',
    medicine: 'IV potassium supplements treat dangerous heart-rhythm issues.',
    cooking: 'Bananas, potatoes, and beans are famous sources; balances sodium in diet.',
  },
  20: { // Calcium
    construction: 'Limestone, marble, and Portland cement — calcium-based building materials dominate.',
    medicine: 'Builds bones and teeth; calcium-channel blockers treat high blood pressure.',
    cooking: 'Dairy products, leafy greens; calcium chloride sets cheese and tofu.',
    agriculture: 'Agricultural lime corrects acidic soils.',
  },
  22: { // Titanium
    medicine: 'Hip and knee implants, dental implants, and surgical instruments — biocompatible and strong.',
    space: 'Aircraft structural parts, jet engine components, and the SR-71 Blackbird airframe.',
    transport: 'High-end bicycle frames, racing exhausts, and supercar parts.',
    jewelry: 'Hypoallergenic rings and watches.',
  },
  24: { // Chromium
    construction: 'The Cr in stainless steel — corrosion resistance for railings, sinks, and rebar.',
    transport: 'Decorative chrome plating on bumpers, wheels, and motorcycle parts.',
    cooking: 'Stainless-steel cookware and cutlery.',
  },
  25: { // Manganese
    batteries: 'Lithium manganese oxide cathodes in many EV batteries.',
    construction: 'Strengthens steel for railway tracks, helmets, and safes.',
    medicine: 'Trace nutrient supporting bone development and metabolism.',
  },
  26: { // Iron
    construction: 'Steel — the backbone of every building, bridge, and railway.',
    medicine: 'Iron supplements treat anemia; hemoglobin carries oxygen via iron.',
    transport: 'Car bodies, ship hulls, and train wheels are mostly iron-based steel.',
    cooking: 'Cast-iron pans; iron-fortified breakfast cereals.',
  },
  27: { // Cobalt
    batteries: 'Cobalt cathodes in most laptop and EV lithium-ion batteries.',
    medicine: 'Cobalt-60 source for radiation therapy and food sterilization.',
    space: 'High-temperature superalloys in jet engine turbine blades.',
  },
  28: { // Nickel
    batteries: 'Nickel-rich NMC and NCA cathodes power Tesla and other long-range EVs.',
    construction: 'The Ni in stainless steel — corrosion resistance and toughness.',
    cooking: 'Stainless cookware; food-grade catalysts hydrogenate vegetable oils.',
    transport: 'Plating and alloys throughout cars, planes, and boats.',
  },
  29: { // Copper
    construction: 'Plumbing pipes, electrical wiring, and roofing — the original "wired" metal.',
    phones: 'Every circuit board has copper traces; every USB cable carries current through copper.',
    energy: 'Power grids, motor windings, and renewable energy generation all need copper.',
    transport: 'Each EV uses ~3–4× more copper than a gas car.',
    jewelry: 'Bronze (Cu+Sn) and brass (Cu+Zn) decorative items.',
  },
  30: { // Zinc
    construction: 'Galvanized steel — zinc coating protects fences, roofs, and car bodies from rust.',
    medicine: 'Zinc supplements; zinc oxide is the active sunscreen ingredient.',
    batteries: 'Zinc-carbon AA batteries and emerging zinc-air grid storage.',
    cooking: 'Trace nutrient in meat, shellfish, and seeds.',
  },
  33: { // Arsenic
    phones: 'Gallium arsenide (GaAs) chips in high-frequency RF circuits and infrared LEDs.',
    agriculture: 'Historically in pesticides and wood preservatives — most uses now banned.',
  },
  34: { // Selenium
    medicine: 'Trace nutrient supporting thyroid function and immunity.',
    energy: 'Copper indium gallium selenide (CIGS) thin-film solar panels.',
  },
  35: { // Bromine
    medicine: 'Sedatives historically; some modern drugs and contrast agents.',
    construction: 'Flame retardants in furniture, electronics, and building insulation.',
  },
  47: { // Silver
    medicine: 'Antibacterial wound dressings and catheter coatings.',
    phones: 'Conductive inks in printed circuits; contacts in switches.',
    jewelry: 'Sterling silver rings, earrings, and tableware.',
    energy: 'Conductive paste in solar cells; the most conductive metal.',
  },
  50: { // Tin
    cooking: 'Tin cans for food preservation; lining for copper cookware.',
    phones: 'Tin solder joins every component on every circuit board.',
    construction: 'Pewter, bronze (Cu+Sn) in decorative and architectural pieces.',
  },
  53: { // Iodine
    medicine: 'Antiseptic tincture of iodine; iodine-based contrast agents in CT scans.',
    cooking: 'Iodized salt prevents goiter and developmental disorders.',
    agriculture: 'Animal feed supplements.',
  },
  74: { // Tungsten
    construction: 'Tungsten carbide cutting tools, drill bits, and saw blades.',
    transport: 'Armor-piercing rounds; weights in F1 cars and golf clubs.',
    energy: 'Filaments in incandescent and halogen bulbs (mostly phased out).',
    jewelry: 'Hardy, scratch-resistant wedding bands.',
  },
  78: { // Platinum
    transport: 'Catalytic converters in nearly every gasoline car.',
    medicine: 'Cisplatin and carboplatin — frontline chemotherapy drugs for many cancers.',
    jewelry: 'Premium engagement rings; dense, dazzling, hypoallergenic.',
    energy: 'Catalyst in hydrogen fuel cells.',
  },
  79: { // Gold
    jewelry: 'The world\'s most iconic precious metal — rings, necklaces, coins.',
    phones: 'Gold-plated contacts on connectors, SIM trays, and PCBs.',
    medicine: 'Dental crowns and bridges; some autoimmune therapies.',
    space: 'Reflective gold coatings on satellite components and astronaut visors.',
  },
  80: { // Mercury
    medicine: 'Historic dental amalgam fillings; now being phased out globally.',
    energy: 'Mercury-vapor and fluorescent lamps (phasing out under Minamata Convention).',
  },
  82: { // Lead
    batteries: 'Lead-acid batteries still start nearly every gasoline car on Earth.',
    construction: 'Lead flashing on roofs; radiation shielding in hospitals and labs.',
  },
  92: { // Uranium
    energy: 'Fuel for ~10% of the world\'s electricity via fission reactors.',
    medicine: 'Uranium-235 enrichment produces medical isotopes for diagnostics.',
  },
  94: { // Plutonium
    space: 'Plutonium-238 RTGs power Voyager 1 & 2, Curiosity, and Perseverance.',
    energy: 'Fuel for breeder reactors and some plutonium-uranium mixed-oxide fuels.',
  },
  95: { // Americium
    construction: 'Americium-241 inside ionization-type smoke detectors in millions of homes.',
  },
  60: { // Neodymium
    phones: 'NdFeB magnets in every smartphone speaker, vibration motor, and hard drive.',
    energy: 'Massive Nd-based magnets in wind turbine direct-drive generators.',
    transport: 'High-strength magnets in EV traction motors.',
    medicine: 'Magnets in MRI machines.',
  },
  // Lighter coverage for remaining important elements
  21: { transport: 'Lightweight scandium-aluminium alloys in aerospace and sports equipment.', space: 'Aluminium-scandium alloys in MiG fighters and bike frames.' },
  23: { construction: 'Vanadium steel adds toughness to tools and structural parts.', batteries: 'Vanadium redox flow batteries for grid-scale storage.' },
  31: { phones: 'Gallium arsenide and gallium nitride chips in 5G radios and LEDs.', medicine: 'Gallium-67 and Ga-68 used in PET imaging.', energy: 'CIGS solar cells.' },
  32: { phones: 'Germanium transistors preceded silicon; still in fiber-optic infrared detectors.', medicine: 'Germanium-doped glass in some MRI contrast applications.' },
  40: { space: 'Zircaloy cladding houses nuclear fuel rods in commercial reactors.', medicine: 'Zirconium dental crowns and implants.' },
  42: { construction: 'Molybdenum-strengthened steels in pipelines and pressure vessels.', medicine: 'Tc-99m (a Mo-99 decay product) is the most-used medical imaging isotope.' },
  43: { medicine: 'Technetium-99m powers tens of millions of imaging scans annually.' },
  44: { phones: 'Ruthenium thin films in hard-drive read heads.', jewelry: 'Ruthenium plating on premium pens and watches.' },
  45: { transport: 'Rhodium in catalytic converters — the most expensive precious metal in your car.', jewelry: 'Rhodium plating gives white gold its bright finish.' },
  46: { transport: 'Palladium catalytic converters in gasoline cars.', batteries: 'Some hydrogen storage applications.', jewelry: 'Premium engagement rings.' },
  48: { batteries: 'Nickel-cadmium batteries (phased out due to toxicity).', energy: 'Cadmium telluride thin-film solar panels.' },
  49: { phones: 'Indium tin oxide (ITO) is the transparent conductor in every touchscreen.', energy: 'CIGS solar cells.' },
  52: { energy: 'CdTe solar panels for utility-scale solar farms.', phones: 'Phase-change memory materials in some chips.' },
  55: { phones: 'Cesium atomic clocks define the SI second — the basis of GPS timing.', energy: 'Cesium-137 used in industrial radiation gauges.' },
  56: { medicine: 'Barium sulfate "barium swallow" contrast for GI X-rays.', construction: 'Barite in oil-drilling muds.' },
  73: { medicine: 'Tantalum capacitors and biocompatible implants.', phones: 'Tantalum capacitors in nearly every modern electronic device.' },
  75: { space: 'Rhenium superalloys in jet-engine turbine blades.', phones: 'Trace use in some catalysts.' },
  77: { phones: 'Iridium spark-plug tips; iridium crucibles in high-purity crystal growth.', space: 'Iridium satellite constellation namesake (originally 77 satellites).' },
  83: { medicine: 'Bismuth subsalicylate is the active ingredient in Pepto-Bismol.', construction: 'Lead-free bismuth solder and plumbing fittings.' },
  93: { energy: 'Neptunium-237 used in some specialized neutron detection.' },
};
// =====================================================

// =====================================================
// STORIES — narrative-first "Story Mode" content
// Five chapters per element: discovery, naming, uses, safety, whyItMatters.
// Curated for ~15 prominent elements; others fall back to auto-generated narratives.
// =====================================================
const STORIES = {
  1: { // Hydrogen
    discovery: `In 1766, the famously reclusive English aristocrat Henry Cavendish dripped acid onto metal in a sealed flask and carefully collected the strange "inflammable air" that bubbled out. He didn't realize it, but he had just isolated the simplest atom in the universe — one proton, one electron — and the very stuff that powers every star.`,
    naming: `Antoine Lavoisier coined the name in 1783, stitching together the Greek hydro ("water") and genes ("forming"). It was a precise choice: when hydrogen burns in oxygen, the only thing left behind is water. Its symbol H is one of the oldest still in use.`,
    uses: `Today, hydrogen quietly underpins civilization. Roughly half the nitrogen atoms in your body trace their journey through synthetic ammonia made from hydrogen via the Haber-Bosch process. NASA pours liquid hydrogen into rocket engines to break Earth's gravity. And fuel-cell cars convert hydrogen back into electricity with only water as exhaust.`,
    safety: `Pure hydrogen is colorless, odorless, and burns with a nearly invisible flame. It's lighter than air, so it disperses fast outdoors — but trapped, it forms explosive mixtures with even small amounts of oxygen. The Hindenburg disaster of 1937 ended the airship era for exactly this reason.`,
    whyItMatters: `Hydrogen is the lightest, most abundant element in the universe and the leading candidate for the next great energy transition. Generate it cleanly from water using solar or wind power, and you have a portable, carbon-free fuel that could displace petroleum. Master hydrogen, and you may have mastered the century ahead.`,
  },
  2: { // Helium
    discovery: `Helium was first detected not on Earth but in the Sun. During the 1868 solar eclipse, French astronomer Pierre Janssen saw a yellow spectral line that matched no known element. It took another 27 years before British chemist William Ramsay finally found helium in uranium ore here on the ground.`,
    naming: `The name comes from Helios, the Greek god of the sun — appropriate for the only element ever first identified in space. Its symbol He reflects the same root.`,
    uses: `Liquid helium reaches just 4 degrees above absolute zero — colder than anywhere in the natural universe. It cools the superconducting magnets inside MRI scanners, the chips inside quantum computers, and the particle accelerators at CERN. It's also what makes party balloons float and, briefly, your voice squeak.`,
    safety: `Helium is utterly non-reactive: it won't burn, won't poison you, and won't bond with anything. The main hazard is asphyxiation — inhaling pure helium displaces the oxygen in your lungs, and people have died from prolonged exposure thinking it was harmless fun.`,
    whyItMatters: `Earth's helium reserves are finite and irreplaceable. Once it escapes the atmosphere, it drifts off into space and is gone for good. The world's strategic helium stockpiles are dwindling, and that raises serious questions about the future of MRI, semiconductor manufacturing, and low-temperature physics.`,
  },
  3: { // Lithium
    discovery: `In 1817, a young Swedish chemistry student named Johan August Arfwedson noticed something odd while analyzing a mineral called petalite. After ruling out every known element, he realized he was looking at a brand-new alkali metal — and a particularly light one at that.`,
    naming: `The name comes from the Greek lithos ("stone") because Arfwedson found it in a mineral, in contrast to sodium and potassium which had been isolated from plant ashes. Lithium is the lightest solid element under standard conditions.`,
    uses: `Lithium has gone from chemical curiosity to the lifeblood of modern technology. It stabilizes mood in patients with bipolar disorder, and since Sony commercialized the lithium-ion battery in 1991, it has powered nearly every phone, laptop, and electric vehicle on Earth. The global lithium rush is now reshaping economies from Chile to Australia.`,
    safety: `Pure lithium metal reacts strongly with water and air — it's stored under mineral oil to keep it dry. Lithium batteries can also overheat and catch fire if punctured or short-circuited, which is why airlines tightly restrict spare batteries in checked luggage.`,
    whyItMatters: `Every electric vehicle and grid-scale battery rolls on lithium. Whether the world reaches its climate goals partly depends on whether we can mine, refine, and recycle enough of it — sustainably. Lithium is no longer a niche metal; it is critical infrastructure.`,
  },
  6: { // Carbon
    discovery: `Carbon has been known since prehistory — humans cooked food over carbon-rich charcoal for hundreds of thousands of years. But it took until the 18th century for chemists to recognize that charcoal, soot, graphite, and diamond are all the same element, just arranged differently.`,
    naming: `The name comes from the Latin carbo ("charcoal"). The same element gives us pencil leads, the world's hardest natural material, and the foundation of every organic molecule.`,
    uses: `Carbon is the element of life itself — every protein, every strand of DNA, every cell in your body is built on a carbon skeleton. Industrially, it gives steel its strength (the C in iron alloys), threads through every plastic and pharmaceutical, and emerges in modern wonders like graphene and carbon-fiber composites.`,
    safety: `In its pure forms — graphite, diamond, charcoal — carbon is biologically inert. The real concern is its compounds: carbon monoxide poisoning is a silent killer in poorly vented homes, and atmospheric CO₂ from fossil-fuel carbon is the driver of climate change.`,
    whyItMatters: `Life on Earth is carbon-based. So is the climate crisis. The same element that builds our bodies is, in its airborne oxidized form, rewriting the planet's thermostat. How humanity manages its carbon — keeping it in plants, soils, and rocks rather than the atmosphere — will shape the next several centuries.`,
  },
  8: { // Oxygen
    discovery: `Three chemists discovered oxygen almost at once in the 1770s — Carl Wilhelm Scheele in Sweden, Joseph Priestley in England, and Antoine Lavoisier in France. Priestley made it by heating mercuric oxide and reported, with wonder, that mice lived twice as long breathing it.`,
    naming: `Lavoisier named it from the Greek oxys ("sharp" or "acid") and genes ("forming") — he wrongly believed oxygen was essential to all acids. The name stuck even after the theory didn't.`,
    uses: `Oxygen is the silent partner in every breath you take and every fire you've ever seen. Hospitals push pure O₂ into patients with respiratory failure. Steel mills inject it into molten iron to turn it into modern steel. And every rocket engine that has ever lifted off Earth has done so by burning fuel in pure liquid oxygen.`,
    safety: `Oxygen itself doesn't burn — but it makes everything else burn faster and hotter. Fires in oxygen-rich environments are catastrophic: this is what killed the Apollo 1 astronauts in 1967. Liquid oxygen is also intensely cold and reactive.`,
    whyItMatters: `Roughly 21% of Earth's atmosphere is oxygen — an astonishing amount, sustained entirely by photosynthesizing life. Without continuous oxygen production by plants, algae, and cyanobacteria, the atmosphere would slowly lose it through oxidation. Every breath connects you to a planetary cycle billions of years old.`,
  },
  11: { // Sodium
    discovery: `In 1807, Humphry Davy passed an electric current through molten lye (sodium hydroxide) and watched silvery droplets of pure metal form on the negative electrode. He had just become the first person to isolate sodium — and he repeated the trick days later with potassium.`,
    naming: `The name "sodium" comes from soda (sodium carbonate), the alkali long used in soap and glass. Its symbol Na comes from the Latin natrium — a name still preferred in many European languages today.`,
    uses: `Sodium is half of table salt and a critical electrolyte in every nerve impulse and heartbeat. Sodium-vapor lamps gave cities their amber glow throughout the 20th century. Today, sodium-ion batteries are emerging as a cheaper, more abundant alternative to lithium for stationary storage.`,
    safety: `Pure sodium metal reacts violently with water — a small piece can skitter across a wet surface bursting into yellow flame. It's stored under kerosene or oil. Sodium chloride (table salt), however, is utterly safe in moderate amounts and essential for life.`,
    whyItMatters: `Sodium is everywhere: in the ocean, in your blood, in your seasoning, in your streetlights. It's one of the elements that defines what it means to be a living organism on a salty planet. And as the energy transition demands more battery storage, abundant sodium may quietly displace scarce lithium in many applications.`,
  },
  13: { // Aluminium
    discovery: `Hans Christian Ørsted produced the first impure aluminium in 1825, but for decades after, aluminium was rarer and more valuable than gold. Napoleon III reportedly served his most honored guests on aluminium plates, while the rest of the court made do with silver.`,
    naming: `The name comes from alumen, the Latin word for the astringent compound alum (a potassium-aluminium sulfate). British and American spellings still differ: "aluminium" elsewhere, "aluminum" in the US.`,
    uses: `Once the world's most precious metal, aluminium is now everywhere: window frames, soda cans, airliner skins, kitchen foil, bike frames, electrical transmission lines. The Hall-Héroult electrolysis process (1886) made it cheap, and lightness made it indispensable.`,
    safety: `Aluminium is biologically inert in its bulk metallic form — you can drink from an aluminium can without consequence. Aluminium dust is flammable, however, and chronic exposure to aluminium compounds remains a topic of medical research.`,
    whyItMatters: `Aluminium is the most abundant metal in Earth's crust and infinitely recyclable — recycling it takes only 5% of the energy needed to refine it from ore. As lightweight materials become critical for fuel-efficient transport, aluminium continues to displace heavier metals across industry.`,
  },
  14: { // Silicon
    discovery: `Jöns Jacob Berzelius, the great Swedish chemist, prepared the first pure sample of silicon in 1824. He could not have anticipated that two centuries later, this dull gray semimetal would underpin every digital device on Earth.`,
    naming: `The name comes from the Latin silex ("flint"), reflecting its abundance in rocks and sand. Silicon is the second-most-common element in Earth's crust, right after oxygen.`,
    uses: `Bell Labs invented the transistor in 1947, and Intel released the first commercial microprocessor in 1971 — both built on silicon. Today every smartphone, laptop, satellite, and car contains carefully patterned silicon. The same element also makes glass, concrete, and high-efficiency solar panels.`,
    safety: `Bulk silicon is non-toxic and biologically inert. Inhaling fine silica dust over years, however, causes silicosis — a serious lung disease that historically afflicted miners and stonecutters.`,
    whyItMatters: `Silicon Valley got its name for a reason. The entire information age — every algorithm, every digital photograph, every text message — runs on patterned silicon chips. As AI compute demand grows, the world's silicon foundries have become some of the most strategically valuable facilities on the planet.`,
  },
  26: { // Iron
    discovery: `Iron has been smelted since around 1200 BC, when the Iron Age began across the Mediterranean and Asia. The first iron worked by humans was probably meteoric — King Tutankhamun was buried with a meteoric iron dagger.`,
    naming: `The English name "iron" comes from Old English iren. Its symbol Fe comes from the Latin ferrum — preserved in words like "ferrous" and "ferromagnetic."`,
    uses: `Iron is the backbone of modern civilization. Steel — iron alloyed with carbon — frames our buildings, lays our railways, hulls our ships, and reinforces our concrete. Pure iron also runs through your blood, where hemoglobin uses iron atoms to ferry oxygen from your lungs to every cell.`,
    safety: `Iron is essential for human life, but too much is toxic — iron overdose was once a leading cause of poisoning deaths in children before child-resistant vitamin caps became standard. Iron dust is mildly flammable.`,
    whyItMatters: `Iron is the most-produced metal on Earth by far — over a billion tons annually. The Industrial Revolution was, at its core, an iron revolution. Every great human structure of the modern era — bridges, skyscrapers, railways, ships — owes its existence to iron's strength, abundance, and willingness to alloy with carbon.`,
  },
  29: { // Copper
    discovery: `Copper has been worked by humans for over 7,000 years — the first metal we ever shaped at scale. Early copper tools and ornaments mark the start of the "Chalcolithic" (Copper Age), bridging the Stone and Bronze Ages.`,
    naming: `The name comes from the Latin cuprum, originally aes cyprium — "metal from Cyprus," the Mediterranean island whose mines supplied the Roman Empire. Its symbol Cu preserves this origin.`,
    uses: `Copper became civilization's nervous system the moment electricity arrived. Every power grid, every motor winding, every USB cable, every circuit board depends on it. An electric vehicle uses roughly four times as much copper as a gas car — which is why copper demand is climbing in lockstep with the energy transition.`,
    safety: `Copper is an essential trace nutrient — too little causes anemia, too much causes liver damage. Pure copper surfaces are naturally antimicrobial; hospitals are increasingly installing copper door handles and railings to reduce infection rates.`,
    whyItMatters: `Without copper, modern electricity is impossible. As the world electrifies transport and renewable power, copper demand may double or triple by 2050. New copper mines take a decade to bring online — making this ancient metal one of the most strategic resources of the 21st century.`,
  },
  79: { // Gold
    discovery: `Gold has been treasured since at least 4000 BC — perhaps the first metal ever worked by humans. It often appears in nature as visible nuggets and flakes, which made it discoverable without any technology beyond a sharp eye and a riverbed.`,
    naming: `The English word comes from the Old English gold (related to "yellow"). Its symbol Au comes from the Latin aurum — "shining dawn." The Latin root survives in words like "aurora."`,
    uses: `Gold's defining property is that it doesn't corrode — gold artifacts buried for thousands of years come out gleaming. Modern uses lean on that property: gold-plated contacts on every USB plug, gold bonding wires inside CPUs, gold dental crowns, and the gold thin films that shield satellites and astronaut visors from solar radiation.`,
    safety: `Pure gold is biologically inert — you can chew on a gold nugget without harm. Some gold compounds are toxic, however, and gold-mining processes that use mercury or cyanide are major environmental concerns.`,
    whyItMatters: `Gold has functioned as money for over 5,000 years — the universal store of value across nearly every human civilization. Central banks still hold trillions of dollars' worth in reserve. In an age of digital currency and tokenization, gold remains the most enduring symbol of wealth humans have ever agreed on.`,
  },
  80: { // Mercury
    discovery: `Mercury has been known since at least 1500 BC in China and India, where it was already valued for its eerie liquid metal properties. Ancient peoples often associated it with the messenger god Mercury (Hermes) — quicksilver, fleet, and impossible to grasp.`,
    naming: `The English name honors the Roman messenger god Mercury. Its symbol Hg comes from hydrargyrum — Greek for "water silver." That alternate name survives in words like "hydrargyric."`,
    uses: `Mercury enabled the first accurate thermometers, the brightest streetlamps, the silvery backings of antique mirrors, and a century of dental amalgam fillings. Today, most of these uses are being phased out due to mercury's serious toxicity, replaced by digital sensors, LEDs, and composite resins.`,
    safety: `Mercury is one of the few elements known to bioaccumulate up the food chain — fish at the top of marine food webs (tuna, swordfish) carry the highest concentrations. Mercury vapor is especially dangerous: it crosses the blood-brain barrier and causes neurological damage. The Minamata Convention (2013) is a global treaty to phase mercury out.`,
    whyItMatters: `Mercury is a cautionary tale of an element humanity used widely before understanding its dangers. The slow global phaseout — replacing mercury switches, thermometers, fluorescent lamps, and fillings — is one of the largest coordinated efforts to remove a single substance from the modern world.`,
  },
  82: { // Lead
    discovery: `Lead has been mined and worked since at least 6500 BC. The Romans built vast lead aqueducts and water pipes — the word "plumbing" comes from the Latin plumbum.`,
    naming: `The English name comes from Old English lead. Its symbol Pb preserves the Latin plumbum, which is also why pencils contain "lead" (even though pencil cores are actually graphite — the name stuck from earlier metal styli).`,
    uses: `Lead-acid batteries still start nearly every gasoline car. Lead solder once joined every circuit on every motherboard. Lead crystal made luxury glassware sparkle. Lead radiation shielding protects medical staff during X-rays. And tragically, lead was added to gasoline and house paint for most of the 20th century, with devastating health consequences.`,
    safety: `Lead is a potent neurotoxin — especially harmful to developing brains. Removing leaded gasoline globally is considered one of the greatest public-health victories of the 20th century, correlated with significant declines in violent crime decades later. Lead in old paint and pipes remains a serious problem worldwide.`,
    whyItMatters: `Lead is a case study in how a useful element can cause civilization-scale harm when used without restraint. The slow recognition of lead's toxicity — and the painful work of removing it from gasoline, paint, pipes, and solder — is a story still being written today.`,
  },
  92: { // Uranium
    discovery: `Martin Heinrich Klaproth, the German chemist, identified uranium in 1789 by analyzing pitchblende from a Bohemian silver mine. He named the new element after the recently discovered planet Uranus.`,
    naming: `The name honors the planet Uranus, itself named for the Greek primordial deity of the sky. Klaproth made the choice in 1789, just eight years after astronomer William Herschel discovered the planet.`,
    uses: `For 150 years uranium was just an obscure metal used to tint glass. Then in 1938 Otto Hahn and Lise Meitner discovered nuclear fission. Within seven years, uranium would end World War II. Today it fuels around 10% of the world's electricity through commercial nuclear reactors — generating low-carbon power for hundreds of millions of people.`,
    safety: `Uranium is radioactive, though its main isotope (U-238) decays slowly enough that pure metal is manageable with reasonable precautions. The real hazards are enriched U-235 (used in reactors and weapons) and chemical toxicity — uranium poisons the kidneys much like other heavy metals.`,
    whyItMatters: `Uranium changed history twice — first as the heart of nuclear weapons, then as a major source of low-carbon electricity. The world's relationship with uranium remains profoundly conflicted: the same element that ended a war is now a contested tool in the climate fight.`,
  },
  47: { // Silver
    discovery: `Silver has been mined since at least 3000 BC. Ancient Greeks dug it from the Laurion mines near Athens, where the silver coinage of the city-state literally funded Greek civilization and its democratic experiment.`,
    naming: `The English name comes from the Old English seolfor. Its symbol Ag preserves the Latin argentum — "shining" — which also gave the country Argentina its name.`,
    uses: `Silver is the most electrically conductive metal known — better than even copper, though too expensive to use as common wire. It coats every premium electrical contact, prints every solar cell, and lined the early days of photography (silver halides on film). It's also the most reflective metal, which is why classic mirrors were silvered.`,
    safety: `Pure silver is one of the few metals humans can ingest in trace amounts without harm — though chronic high exposure causes argyria, a permanent blue-gray skin discoloration. Silver is famously antimicrobial, which is why hospitals use silver-coated catheters and bandages.`,
    whyItMatters: `Silver has been money longer than gold in many cultures, and remains essential to modern technology. Every photovoltaic solar cell consumes a small amount of silver — meaning the planet's silver demand is now tied directly to the renewable energy transition.`,
  },
};
// =====================================================
