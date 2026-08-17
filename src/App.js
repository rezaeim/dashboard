import { useState } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ScatterChart, Scatter, Cell, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Legend } from "recharts";

const D=[{"c": "Alamance", "rg": "Piedmont", "t": 2, "pov": 13.5, "yp": 8326.79, "hs": 87.71, "inc": 58847.0, "un": 4.798, "ob": 35.9, "dep": 28.75, "tl": 5.2, "hb": 12.216, "ni": 13.75, "vc": 460.9, "pop": 181097, "mh": 591.0, "pc": 2557.0, "den": 1830.0, "zr": 36.0, "dcr": 28.0, "di": 54.5, "jit": 0.047, "fips": 37001, "lat": 36.04, "lng": -79.4}, {"c": "Alexander", "rg": "Piedmont", "t": 2, "pov": 13.0, "yp": 8806.19, "hs": 85.02, "inc": 52989.0, "un": 4.224, "ob": 33.7, "dep": 31.71, "tl": 4.4, "hb": 8.766, "ni": 16.74, "vc": 276.0, "pop": 36231, "mh": 1593.0, "pc": 4160.0, "den": 4072.0, "zr": 38.0, "dcr": 62.0, "di": 38.5, "jit": -0.161, "fips": 37003, "lat": 35.92, "lng": -81.18}, {"c": "Alleghany", "rg": "Mountains", "t": 2, "pov": 18.7, "yp": 9618.51, "hs": 79.46, "inc": 45239.0, "un": 4.616, "ob": 34.2, "dep": 47.85, "tl": 7.5, "hb": 12.474, "ni": 18.71, "vc": 529.8, "pop": 11513, "mh": 425.0, "pc": 861.0, "den": 11049.0, "zr": 31.0, "dcr": 47.0, "di": 42.5, "jit": -0.076, "fips": 37005, "lat": 36.49, "lng": -81.13}, {"c": "Anson", "rg": "Piedmont", "t": 1, "pov": 20.5, "yp": 12713.92, "hs": 82.48, "inc": 40773.0, "un": 6.35, "ob": 40.0, "dep": 22.31, "tl": 4.5, "hb": 14.255, "ni": 16.76, "vc": 564.9, "pop": 21619, "mh": 1003.0, "pc": 2410.0, "den": 4412.0, "zr": 98.0, "dcr": 88.0, "di": 55.5, "jit": -0.094, "fips": 37007, "lat": 34.97, "lng": -80.1}, {"c": "Ashe", "rg": "Mountains", "t": 2, "pov": 16.9, "yp": 7506.38, "hs": 87.02, "inc": 45551.0, "un": 3.972, "ob": 33.7, "dep": 30.04, "tl": 7.5, "hb": 7.473, "ni": 20.05, "vc": 141.7, "pop": 26694, "mh": 607.0, "pc": 1940.0, "den": 2226.0, "zr": 34.0, "dcr": 39.0, "di": 48.0, "jit": 0.08, "fips": 37009, "lat": 36.44, "lng": -81.5}, {"c": "Avery", "rg": "Mountains", "t": 2, "pov": 16.8, "yp": 6897.42, "hs": 86.11, "inc": 48470.0, "un": 3.943, "ob": 33.6, "dep": 26.0, "tl": 9.9, "hb": 11.737, "ni": 19.25, "vc": 206.6, "pop": 17510, "mh": 205.0, "pc": 3514.0, "den": 2552.0, "zr": 29.0, "dcr": 53.0, "di": 38.5, "jit": 0.06, "fips": 37011, "lat": 36.08, "lng": -81.92}, {"c": "Beaufort", "rg": "Tidewater", "t": 1, "pov": 18.1, "yp": 10374.99, "hs": 87.69, "inc": 50312.0, "un": 4.802, "ob": 35.9, "dep": 28.73, "tl": 6.8, "hb": 13.225, "ni": 20.29, "vc": 339.4, "pop": 44003, "mh": 523.0, "pc": 2354.0, "den": 2616.0, "zr": 79.0, "dcr": 58.0, "di": 61.0, "jit": 0.133, "fips": 37013, "lat": 35.45, "lng": -76.95}, {"c": "Bertie", "rg": "Coastal Plains", "t": 1, "pov": 23.5, "yp": 10941.76, "hs": 80.16, "inc": 41280.0, "un": 5.9, "ob": 43.2, "dep": 23.03, "tl": 6.8, "hb": 15.817, "ni": 33.44, "vc": 469.5, "pop": 16856, "mh": 1751.0, "pc": 6237.0, "den": 8753.0, "zr": 91.0, "dcr": 98.0, "di": 47.0, "jit": -0.14, "fips": 37015, "lat": 36.07, "lng": -76.96}, {"c": "Bladen", "rg": "Coastal Plains", "t": 1, "pov": 29.1, "yp": 11629.93, "hs": 84.98, "inc": 42398.0, "un": 5.807, "ob": 39.7, "dep": 23.73, "tl": 6.9, "hb": 14.255, "ni": 18.37, "vc": 534.9, "pop": 29153, "mh": 1018.0, "pc": 4702.0, "den": 2271.0, "zr": 89.0, "dcr": 86.0, "di": 52.0, "jit": -0.027, "fips": 37017, "lat": 34.61, "lng": -78.56}, {"c": "Brunswick", "rg": "Tidewater", "t": 3, "pov": 10.5, "yp": 8385.22, "hs": 92.79, "inc": 67286.0, "un": 5.994, "ob": 31.4, "dep": 29.77, "tl": 6.9, "hb": 13.432, "ni": 7.41, "vc": 257.7, "pop": 160440, "mh": 869.0, "pc": 2293.0, "den": 2326.0, "zr": 23.0, "dcr": 16.0, "di": 54.0, "jit": -0.16, "fips": 37019, "lat": 34.05, "lng": -78.24}, {"c": "Buncombe", "rg": "Mountains", "t": 3, "pov": 11.5, "yp": 7806.49, "hs": 91.87, "inc": 63838.0, "un": 4.191, "ob": 29.7, "dep": 35.43, "tl": 9.9, "hb": 11.497, "ni": 13.26, "vc": 455.6, "pop": 277047, "mh": 133.0, "pc": 712.0, "den": 1331.0, "zr": 13.0, "dcr": 47.0, "di": 33.5, "jit": -0.096, "fips": 37021, "lat": 35.49, "lng": -82.55}, {"c": "Burke", "rg": "Mountains", "t": 2, "pov": 14.0, "yp": 9572.88, "hs": 83.31, "inc": 53758.0, "un": 4.541, "ob": 32.7, "dep": 35.8, "tl": 9.9, "hb": 8.345, "ni": 19.89, "vc": 342.0, "pop": 89974, "mh": 320.0, "pc": 1586.0, "den": 1991.0, "zr": 49.0, "dcr": 70.0, "di": 40.0, "jit": 0.002, "fips": 37023, "lat": 35.75, "lng": -81.72}, {"c": "Cabarrus", "rg": "Piedmont", "t": 3, "pov": 9.0, "yp": 6849.38, "hs": 90.68, "inc": 79148.0, "un": 4.386, "ob": 30.9, "dep": 36.17, "tl": 4.4, "hb": 9.734, "ni": 8.04, "vc": 194.2, "pop": 242880, "mh": 338.0, "pc": 1197.0, "den": 2065.0, "zr": 7.0, "dcr": 18.0, "di": 45.0, "jit": -0.161, "fips": 37025, "lat": 35.39, "lng": -80.55}, {"c": "Caldwell", "rg": "Mountains", "t": 2, "pov": 15.9, "yp": 9566.73, "hs": 81.48, "inc": 44705.0, "un": 4.941, "ob": 34.4, "dep": 34.11, "tl": 9.9, "hb": 9.25, "ni": 16.5, "vc": 261.5, "pop": 81960, "mh": 1102.0, "pc": 2219.0, "den": 3095.0, "zr": 73.0, "dcr": 66.0, "di": 54.0, "jit": -0.102, "fips": 37027, "lat": 35.95, "lng": -81.55}, {"c": "Camden", "rg": "Tidewater", "t": 3, "pov": 8.3, "yp": 5454.86, "hs": 89.95, "inc": 79162.0, "un": 3.943, "ob": 31.0, "dep": 32.1, "tl": 6.8, "hb": 10.165, "ni": 6.41, "vc": 116.4, "pop": 10737, "mh": 2709.0, "pc": 5492.0, "den": null, "zr": 22.0, "dcr": 11.0, "di": 56.0, "jit": 0.051, "fips": 37029, "lat": 36.33, "lng": -76.17}, {"c": "Carteret", "rg": "Tidewater", "t": 3, "pov": 9.8, "yp": 9534.65, "hs": 92.08, "inc": 63146.0, "un": 4.116, "ob": 31.7, "dep": 31.23, "tl": 6.8, "hb": 11.145, "ni": 7.48, "vc": 182.2, "pop": 70268, "mh": 571.0, "pc": 1449.0, "den": 1293.0, "zr": 25.0, "dcr": 13.0, "di": 56.5, "jit": 0.015, "fips": 37031, "lat": 34.87, "lng": -76.53}, {"c": "Caswell", "rg": "Piedmont", "t": 1, "pov": 17.1, "yp": 10128.27, "hs": 82.47, "inc": 50879.0, "un": 5.31, "ob": 36.5, "dep": 11.26, "tl": 5.2, "hb": 10.337, "ni": 21.15, "vc": 72.1, "pop": 22461, "mh": 2271.0, "pc": 5611.0, "den": 5679.0, "zr": 50.0, "dcr": 73.0, "di": 39.0, "jit": -0.095, "fips": 37033, "lat": 36.39, "lng": -79.34}, {"c": "Catawba", "rg": "Piedmont", "t": 2, "pov": 13.0, "yp": 8229.91, "hs": 86.5, "inc": 59841.0, "un": 4.663, "ob": 29.9, "dep": 41.63, "tl": 4.4, "hb": 9.328, "ni": 13.49, "vc": 282.0, "pop": 166196, "mh": 401.0, "pc": 1541.0, "den": 1685.0, "zr": 37.0, "dcr": 25.0, "di": 56.5, "jit": 0.03, "fips": 37035, "lat": 35.67, "lng": -81.23}, {"c": "Chatham", "rg": "Piedmont", "t": 3, "pov": 9.3, "yp": 7039.61, "hs": 89.47, "inc": 82764.0, "un": 3.563, "ob": 31.2, "dep": 29.52, "tl": 5.2, "hb": 9.953, "ni": 11.4, "vc": 219.8, "pop": 81248, "mh": 628.0, "pc": 1067.0, "den": 1947.0, "zr": 10.0, "dcr": 2.0, "di": 54.5, "jit": 0.105, "fips": 37037, "lat": 35.71, "lng": -79.26}, {"c": "Cherokee", "rg": "Mountains", "t": 1, "pov": 18.8, "yp": 10907.11, "hs": 89.84, "inc": 44211.0, "un": 4.966, "ob": 32.7, "dep": 32.43, "tl": 9.9, "hb": 9.829, "ni": 19.46, "vc": 306.4, "pop": 29691, "mh": 711.0, "pc": 2077.0, "den": 2652.0, "zr": 56.0, "dcr": 39.0, "di": 59.0, "jit": -0.168, "fips": 37039, "lat": 35.16, "lng": -84.02}, {"c": "Chowan", "rg": "Tidewater", "t": 1, "pov": 17.2, "yp": 10158.82, "hs": 84.52, "inc": 48568.0, "un": 4.936, "ob": 38.0, "dep": 31.14, "tl": 6.8, "hb": 12.773, "ni": 15.81, "vc": 290.7, "pop": 13710, "mh": 807.0, "pc": 1151.0, "den": 2744.0, "zr": 64.0, "dcr": 44.0, "di": 60.5, "jit": 0.104, "fips": 37041, "lat": 36.13, "lng": -76.61}, {"c": "Clay", "rg": "Mountains", "t": 2, "pov": 14.6, "yp": 9219.45, "hs": 88.85, "inc": 51537.0, "un": 4.912, "ob": 32.1, "dep": 21.68, "tl": 9.9, "hb": 12.564, "ni": 19.88, "vc": 69.3, "pop": 11725, "mh": 707.0, "pc": 1918.0, "den": 1414.0, "zr": 27.0, "dcr": 24.0, "di": 52.0, "jit": 0.067, "fips": 37043, "lat": 35.06, "lng": -83.76}, {"c": "Cleveland", "rg": "Piedmont", "t": 2, "pov": 19.1, "yp": 10928.5, "hs": 86.35, "inc": 49009.0, "un": 5.318, "ob": 37.4, "dep": 36.82, "tl": 4.4, "hb": 12.18, "ni": 21.55, "vc": 483.1, "pop": 100498, "mh": 665.0, "pc": 2153.0, "den": 2182.0, "zr": 78.0, "dcr": 63.0, "di": 58.0, "jit": -0.054, "fips": 37045, "lat": 35.34, "lng": -81.55}, {"c": "Columbus", "rg": "Coastal Plains", "t": 1, "pov": 25.3, "yp": 12234.77, "hs": 84.05, "inc": 41206.0, "un": 6.277, "ob": 41.6, "dep": 35.31, "tl": 6.9, "hb": 15.106, "ni": 22.33, "vc": null, "pop": 50389, "mh": 604.0, "pc": 3042.0, "den": 3578.0, "zr": 93.0, "dcr": 91.0, "di": 51.5, "jit": -0.117, "fips": 37047, "lat": 34.27, "lng": -78.65}, {"c": "Craven", "rg": "Tidewater", "t": 2, "pov": 14.9, "yp": 10255.46, "hs": 89.7, "inc": 57628.0, "un": 4.679, "ob": 33.8, "dep": 34.41, "tl": 6.8, "hb": 12.468, "ni": 17.03, "vc": 265.4, "pop": 103605, "mh": 371.0, "pc": 1426.0, "den": 1650.0, "zr": 58.0, "dcr": 49.0, "di": 55.0, "jit": 0.155, "fips": 37049, "lat": 35.11, "lng": -77.07}, {"c": "Cumberland", "rg": "Coastal Plains", "t": 1, "pov": 17.0, "yp": 9933.72, "hs": 91.98, "inc": 52463.0, "un": 6.879, "ob": 37.5, "dep": 37.62, "tl": 4.5, "hb": 16.48, "ni": 10.18, "vc": 824.5, "pop": 337970, "mh": 240.0, "pc": 1324.0, "den": 919.0, "zr": 76.0, "dcr": 85.0, "di": 46.0, "jit": -0.056, "fips": 37051, "lat": 35.03, "lng": -78.82}, {"c": "Currituck", "rg": "Tidewater", "t": 3, "pov": 9.7, "yp": 6698.16, "hs": 92.26, "inc": 82759.0, "un": 4.101, "ob": 31.8, "dep": 31.89, "tl": 6.8, "hb": 12.74, "ni": 7.67, "vc": 256.4, "pop": 31396, "mh": 1853.0, "pc": 3228.0, "den": 5931.0, "zr": 5.0, "dcr": 1.0, "di": 52.5, "jit": -0.138, "fips": 37053, "lat": 36.42, "lng": -75.97}, {"c": "Dare", "rg": "Tidewater", "t": 2, "pov": 8.3, "yp": 7034.05, "hs": 95.29, "inc": 68682.0, "un": 5.955, "ob": 28.3, "dep": 23.55, "tl": 6.8, "hb": 13.253, "ni": 5.18, "vc": 282.6, "pop": 38019, "mh": 518.0, "pc": 1976.0, "den": 1513.0, "zr": 4.0, "dcr": 31.0, "di": 37.0, "jit": -0.137, "fips": 37055, "lat": 35.75, "lng": -75.78}, {"c": "Davidson", "rg": "Piedmont", "t": 2, "pov": 15.0, "yp": 9582.36, "hs": 85.79, "inc": 53473.0, "un": 4.537, "ob": 34.1, "dep": 39.51, "tl": 7.5, "hb": 10.282, "ni": 13.83, "vc": 148.1, "pop": 176388, "mh": 853.0, "pc": 3846.0, "den": 4375.0, "zr": 61.0, "dcr": 38.0, "di": 62.0, "jit": 0.118, "fips": 37057, "lat": 35.8, "lng": -80.22}, {"c": "Davie", "rg": "Piedmont", "t": 3, "pov": 10.8, "yp": 7810.5, "hs": 90.2, "inc": 67224.0, "un": 4.277, "ob": 32.0, "dep": 26.96, "tl": 7.5, "hb": 8.359, "ni": 8.43, "vc": 306.7, "pop": 44249, "mh": 1319.0, "pc": 2164.0, "den": 2561.0, "zr": 21.0, "dcr": 19.0, "di": 51.5, "jit": 0.035, "fips": 37059, "lat": 35.93, "lng": -80.55}, {"c": "Duplin", "rg": "Coastal Plains", "t": 1, "pov": 20.4, "yp": 9670.6, "hs": 79.68, "inc": 45149.0, "un": 4.381, "ob": 39.4, "dep": 27.66, "tl": 6.9, "hb": 10.236, "ni": 26.11, "vc": 297.8, "pop": 49178, "mh": 1155.0, "pc": 4523.0, "den": 3465.0, "zr": 66.0, "dcr": 51.0, "di": 58.0, "jit": 0.104, "fips": 37061, "lat": 34.93, "lng": -77.94}, {"c": "Durham", "rg": "Piedmont", "t": 3, "pov": 13.5, "yp": 6380.1, "hs": 89.93, "inc": 71436.0, "un": 4.098, "ob": 35.6, "dep": 29.14, "tl": 5.2, "hb": 13.329, "ni": 7.14, "vc": 647.2, "pop": 337263, "mh": 140.0, "pc": 812.0, "den": 1326.0, "zr": 6.0, "dcr": 10.0, "di": 48.5, "jit": 0.078, "fips": 37063, "lat": 36.04, "lng": -78.87}, {"c": "Edgecombe", "rg": "Coastal Plains", "t": 1, "pov": 22.9, "yp": 14319.69, "hs": 84.6, "inc": 41157.0, "un": 8.534, "ob": 40.1, "dep": 33.12, "tl": 6.8, "hb": 16.43, "ni": 26.86, "vc": 762.3, "pop": 48491, "mh": 1422.0, "pc": 2990.0, "den": 3720.0, "zr": 94.0, "dcr": 100.0, "di": 47.5, "jit": 0.012, "fips": 37065, "lat": 35.9, "lng": -77.61}, {"c": "Forsyth", "rg": "Piedmont", "t": 2, "pov": 16.4, "yp": 8066.23, "hs": 89.27, "inc": 60228.0, "un": 4.903, "ob": 33.2, "dep": 36.51, "tl": 7.5, "hb": 13.628, "ni": 11.64, "vc": 677.3, "pop": 393062, "mh": 282.0, "pc": 863.0, "den": 1524.0, "zr": 35.0, "dcr": 39.0, "di": 48.5, "jit": 0.161, "fips": 37067, "lat": 36.1, "lng": -80.24}, {"c": "Franklin", "rg": "Piedmont", "t": 2, "pov": 12.7, "yp": 8482.93, "hs": 86.5, "inc": 63687.0, "un": 4.703, "ob": 35.5, "dep": 34.37, "tl": 4.1, "hb": 9.853, "ni": 13.53, "vc": 192.5, "pop": 77561, "mh": 864.0, "pc": 11977.0, "den": 7170.0, "zr": 30.0, "dcr": 21.0, "di": 55.0, "jit": -0.041, "fips": 37069, "lat": 36.08, "lng": -78.28}, {"c": "Gaston", "rg": "Piedmont", "t": 2, "pov": 14.2, "yp": 9646.79, "hs": 86.7, "inc": 56017.0, "un": 5.193, "ob": 32.1, "dep": 33.51, "tl": 4.4, "hb": 11.735, "ni": 13.41, "vc": 429.3, "pop": 240820, "mh": 365.0, "pc": 1784.0, "den": 1862.0, "zr": 60.0, "dcr": 32.0, "di": 64.5, "jit": 0.018, "fips": 37071, "lat": 35.28, "lng": -81.18}, {"c": "Gates", "rg": "Tidewater", "t": 1, "pov": 15.2, "yp": 10947.57, "hs": 89.35, "inc": 59762.0, "un": 4.312, "ob": 38.6, "dep": 25.87, "tl": 6.8, "hb": 13.29, "ni": 10.18, "vc": 134.3, "pop": 10297, "mh": null, "pc": null, "den": 10366.0, "zr": 53.0, "dcr": 60.0, "di": 47.0, "jit": 0.112, "fips": 37073, "lat": 36.44, "lng": -76.7}, {"c": "Graham", "rg": "Mountains", "t": 1, "pov": 18.9, "yp": 10234.67, "hs": 82.54, "inc": 43647.0, "un": 6.883, "ob": 33.4, "dep": 33.62, "tl": 9.9, "hb": 6.412, "ni": 23.3, "vc": 246.6, "pop": 7985, "mh": 1005.0, "pc": 4237.0, "den": 4022.0, "zr": 54.0, "dcr": 54.0, "di": 50.5, "jit": 0.04, "fips": 37075, "lat": 35.34, "lng": -83.85}, {"c": "Granville", "rg": "Piedmont", "t": 2, "pov": 13.0, "yp": 7811.04, "hs": 86.06, "inc": 62715.0, "un": 3.984, "ob": 34.5, "dep": 22.81, "tl": 4.1, "hb": 11.794, "ni": 13.41, "vc": 283.6, "pop": 62174, "mh": 271.0, "pc": 2016.0, "den": 3262.0, "zr": 43.0, "dcr": 52.0, "di": 46.0, "jit": 0.123, "fips": 37077, "lat": 36.3, "lng": -78.65}, {"c": "Greene", "rg": "Coastal Plains", "t": 1, "pov": 23.5, "yp": 8151.27, "hs": 77.62, "inc": 42884.0, "un": 4.101, "ob": 38.7, "dep": 24.32, "tl": 6.8, "hb": 12.96, "ni": 20.5, "vc": 344.6, "pop": 20153, "mh": 2042.0, "pc": 6976.0, "den": 2917.0, "zr": 62.0, "dcr": 74.0, "di": 44.5, "jit": 0.026, "fips": 37079, "lat": 35.48, "lng": -77.7}, {"c": "Guilford", "rg": "Piedmont", "t": 2, "pov": 15.4, "yp": 8166.01, "hs": 90.19, "inc": 60915.0, "un": 5.611, "ob": 35.8, "dep": 30.2, "tl": 5.2, "hb": 13.17, "ni": 11.2, "vc": 597.3, "pop": 550202, "mh": 312.0, "pc": 1257.0, "den": 1654.0, "zr": 32.0, "dcr": 56.0, "di": 38.5, "jit": 0.07, "fips": 37081, "lat": 36.07, "lng": -79.79}, {"c": "Halifax", "rg": "Coastal Plains", "t": 1, "pov": 22.0, "yp": 13212.18, "hs": 79.86, "inc": 38944.0, "un": 7.466, "ob": 43.2, "dep": 32.49, "tl": 6.8, "hb": 15.16, "ni": 30.21, "vc": 545.7, "pop": 46616, "mh": 561.0, "pc": 2151.0, "den": 3017.0, "zr": 96.0, "dcr": 99.0, "di": 49.0, "jit": -0.154, "fips": 37083, "lat": 36.27, "lng": -77.65}, {"c": "Harnett", "rg": "Coastal Plains", "t": 2, "pov": 14.4, "yp": 8591.06, "hs": 88.45, "inc": 61701.0, "un": 5.287, "ob": 41.0, "dep": 38.82, "tl": 4.5, "hb": 11.488, "ni": 12.99, "vc": 299.3, "pop": 140984, "mh": 1007.0, "pc": 3704.0, "den": 2000.0, "zr": 39.0, "dcr": 34.0, "di": 53.0, "jit": -0.093, "fips": 37085, "lat": 35.35, "lng": -78.88}, {"c": "Haywood", "rg": "Mountains", "t": 2, "pov": 13.1, "yp": 9378.26, "hs": 89.73, "inc": 51817.0, "un": 4.241, "ob": 34.1, "dep": 27.75, "tl": 9.9, "hb": 11.189, "ni": 19.75, "vc": 265.4, "pop": 63949, "mh": 257.0, "pc": 1340.0, "den": 2231.0, "zr": 40.0, "dcr": 45.0, "di": 48.0, "jit": -0.072, "fips": 37087, "lat": 35.56, "lng": -82.98}, {"c": "Henderson", "rg": "Mountains", "t": 3, "pov": 9.7, "yp": 7431.56, "hs": 91.63, "inc": 60384.0, "un": 4.069, "ob": 34.4, "dep": 27.41, "tl": 9.9, "hb": 8.825, "ni": 10.98, "vc": 143.3, "pop": 120597, "mh": 407.0, "pc": 1139.0, "den": 1645.0, "zr": 19.0, "dcr": 23.0, "di": 48.5, "jit": -0.143, "fips": 37089, "lat": 35.33, "lng": -82.48}, {"c": "Hertford", "rg": "Coastal Plains", "t": 1, "pov": 23.2, "yp": 10827.82, "hs": 83.77, "inc": 40461.0, "un": 6.527, "ob": 41.4, "dep": 15.36, "tl": 6.8, "hb": 15.448, "ni": 22.48, "vc": 501.5, "pop": 18772, "mh": 426.0, "pc": 1444.0, "den": 2364.0, "zr": 84.0, "dcr": 92.0, "di": 46.5, "jit": -0.091, "fips": 37091, "lat": 36.36, "lng": -77.09}, {"c": "Hoke", "rg": "Coastal Plains", "t": 1, "pov": 18.0, "yp": 9646.76, "hs": 87.73, "inc": 54948.0, "un": 6.449, "ob": 40.0, "dep": 33.18, "tl": 4.5, "hb": 15.895, "ni": 11.85, "vc": 545.9, "pop": 55054, "mh": 553.0, "pc": 5075.0, "den": 10623.0, "zr": 67.0, "dcr": 68.0, "di": 50.0, "jit": -0.136, "fips": 37093, "lat": 35.02, "lng": -79.22}, {"c": "Hyde", "rg": "Tidewater", "t": 1, "pov": 22.2, "yp": 10281.68, "hs": 78.72, "inc": 44880.0, "un": 6.508, "ob": 36.8, "dep": 34.77, "tl": 6.8, "hb": 17.46, "ni": 25.75, "vc": 348.4, "pop": 4671, "mh": 4508.0, "pc": 4843.0, "den": null, "zr": 44.0, "dcr": 82.0, "di": 31.5, "jit": -0.075, "fips": 37095, "lat": 35.4, "lng": -76.16}, {"c": "Iredell", "rg": "Piedmont", "t": 3, "pov": 9.5, "yp": 7090.23, "hs": 91.08, "inc": 69734.0, "un": 4.61, "ob": 31.2, "dep": 36.49, "tl": 4.4, "hb": 10.107, "ni": 7.93, "vc": 301.8, "pop": 202038, "mh": 439.0, "pc": 1376.0, "den": 1794.0, "zr": 14.0, "dcr": 6.0, "di": 54.5, "jit": 0.046, "fips": 37097, "lat": 35.8, "lng": -80.87}, {"c": "Jackson", "rg": "Mountains", "t": 2, "pov": 16.7, "yp": 9144.46, "hs": 89.18, "inc": 50652.0, "un": 4.5, "ob": 35.0, "dep": 34.4, "tl": 9.9, "hb": 13.386, "ni": 17.52, "vc": 271.9, "pop": 44274, "mh": 214.0, "pc": 1258.0, "den": 2067.0, "zr": 45.0, "dcr": 22.0, "di": 62.0, "jit": -0.046, "fips": 37099, "lat": 35.28, "lng": -83.13}, {"c": "Johnston", "rg": "Coastal Plains", "t": 3, "pov": 11.7, "yp": 7194.35, "hs": 88.72, "inc": 69889.0, "un": 4.197, "ob": 34.6, "dep": 36.07, "tl": 4.1, "hb": 9.439, "ni": 15.31, "vc": 147.6, "pop": 241049, "mh": 981.0, "pc": 3728.0, "den": 4274.0, "zr": 17.0, "dcr": 9.0, "di": 54.5, "jit": -0.044, "fips": 37101, "lat": 35.52, "lng": -78.37}, {"c": "Jones", "rg": "Tidewater", "t": 1, "pov": 16.2, "yp": 10135.02, "hs": 83.39, "inc": 47616.0, "un": 4.236, "ob": 40.7, "dep": 30.74, "tl": 6.8, "hb": 13.09, "ni": 27.52, "vc": 130.4, "pop": 9208, "mh": 1851.0, "pc": 1850.0, "den": null, "zr": 63.0, "dcr": 67.0, "di": 48.5, "jit": -0.099, "fips": 37103, "lat": 35.02, "lng": -77.36}, {"c": "Lee", "rg": "Piedmont", "t": 2, "pov": 15.7, "yp": 9767.86, "hs": 85.61, "inc": 56679.0, "un": 5.395, "ob": 34.1, "dep": 28.84, "tl": 4.5, "hb": 12.402, "ni": 13.04, "vc": 149.3, "pop": 67308, "mh": 521.0, "pc": 1641.0, "den": 2004.0, "zr": 71.0, "dcr": 26.0, "di": 73.0, "jit": -0.079, "fips": 37105, "lat": 35.48, "lng": -79.17}, {"c": "Lenoir", "rg": "Coastal Plains", "t": 1, "pov": 22.1, "yp": 12033.69, "hs": 81.01, "inc": 44244.0, "un": 4.954, "ob": 40.6, "dep": 30.78, "tl": 6.8, "hb": 14.198, "ni": 17.83, "vc": null, "pop": 53966, "mh": 659.0, "pc": 2064.0, "den": 1765.0, "zr": 86.0, "dcr": 83.0, "di": 52.0, "jit": 0.148, "fips": 37107, "lat": 35.22, "lng": -77.64}, {"c": "Lincoln", "rg": "Piedmont", "t": 3, "pov": 10.3, "yp": 8173.28, "hs": 88.89, "inc": 73319.0, "un": 4.071, "ob": 32.3, "dep": 33.61, "tl": 4.4, "hb": 8.175, "ni": 10.73, "vc": 179.0, "pop": 94819, "mh": 1281.0, "pc": 2098.0, "den": 2085.0, "zr": 20.0, "dcr": 4.0, "di": 58.5, "jit": 0.05, "fips": 37109, "lat": 35.47, "lng": -81.23}, {"c": "McDowell", "rg": "Mountains", "t": 2, "pov": 16.3, "yp": 8398.27, "hs": 85.4, "inc": 50476.0, "un": 4.507, "ob": 34.0, "dep": 24.74, "tl": 9.9, "hb": 7.39, "ni": 15.85, "vc": 567.1, "pop": 44521, "mh": 497.0, "pc": 3815.0, "den": 2236.0, "zr": 57.0, "dcr": 78.0, "di": 40.0, "jit": 0.037, "fips": 37111, "lat": 35.68, "lng": -82.0}, {"c": "Macon", "rg": "Mountains", "t": 2, "pov": 17.0, "yp": 7684.06, "hs": 88.84, "inc": 49406.0, "un": 4.213, "ob": 32.6, "dep": 42.32, "tl": 9.9, "hb": 10.314, "ni": 19.91, "vc": 149.2, "pop": 38152, "mh": 437.0, "pc": 1565.0, "den": 1878.0, "zr": 46.0, "dcr": 20.0, "di": 63.5, "jit": -0.112, "fips": 37113, "lat": 35.15, "lng": -83.42}, {"c": "Madison", "rg": "Mountains", "t": 2, "pov": 20.3, "yp": 9081.55, "hs": 89.57, "inc": 51849.0, "un": 4.271, "ob": 32.2, "dep": 20.61, "tl": 9.9, "hb": 9.205, "ni": 22.86, "vc": 114.2, "pop": 21753, "mh": 500.0, "pc": 1812.0, "den": 4300.0, "zr": 41.0, "dcr": 64.0, "di": 39.0, "jit": 0.078, "fips": 37115, "lat": 35.84, "lng": -82.71}, {"c": "Martin", "rg": "Coastal Plains", "t": 1, "pov": 15.4, "yp": 11807.29, "hs": 82.5, "inc": 43261.0, "un": 5.536, "ob": 38.1, "dep": 56.4, "tl": 6.8, "hb": 13.528, "ni": 22.78, "vc": 106.4, "pop": 21183, "mh": 946.0, "pc": 2464.0, "den": 3626.0, "zr": 87.0, "dcr": 89.0, "di": 49.5, "jit": -0.114, "fips": 37117, "lat": 35.84, "lng": -77.1}, {"c": "Mecklenburg", "rg": "Piedmont", "t": 3, "pov": 11.7, "yp": 6100.0, "hs": 90.83, "inc": 75138.0, "un": 4.894, "ob": 29.2, "dep": 35.03, "tl": 4.4, "hb": 12.992, "ni": 7.05, "vc": 649.3, "pop": 1162168, "mh": 274.0, "pc": 1111.0, "den": 1389.0, "zr": 9.0, "dcr": 14.0, "di": 48.0, "jit": -0.041, "fips": 37119, "lat": 35.26, "lng": -80.83}, {"c": "Mitchell", "rg": "Mountains", "t": 1, "pov": 16.1, "yp": 10317.28, "hs": 88.31, "inc": 49086.0, "un": 5.145, "ob": 30.6, "dep": 44.46, "tl": 9.9, "hb": 8.942, "ni": 21.5, "vc": null, "pop": 14721, "mh": 831.0, "pc": 1653.0, "den": 1360.0, "zr": 33.0, "dcr": 80.0, "di": 27.0, "jit": 0.166, "fips": 37121, "lat": 36.0, "lng": -82.16}, {"c": "Montgomery", "rg": "Piedmont", "t": 2, "pov": 16.7, "yp": 10329.01, "hs": 82.28, "inc": 52897.0, "un": 4.676, "ob": 35.1, "dep": 21.81, "tl": 4.5, "hb": 9.387, "ni": 24.34, "vc": 458.9, "pop": 25833, "mh": 645.0, "pc": 4540.0, "den": 4300.0, "zr": 81.0, "dcr": 56.0, "di": 63.0, "jit": 0.048, "fips": 37123, "lat": 35.33, "lng": -79.9}, {"c": "Moore", "rg": "Piedmont", "t": 3, "pov": 10.5, "yp": 7848.36, "hs": 92.29, "inc": 69373.0, "un": 4.572, "ob": 30.5, "dep": 28.07, "tl": 4.5, "hb": 10.354, "ni": 11.29, "vc": 162.6, "pop": 107861, "mh": 398.0, "pc": 915.0, "den": 1685.0, "zr": 12.0, "dcr": 12.0, "di": 50.5, "jit": 0.019, "fips": 37125, "lat": 35.3, "lng": -79.47}, {"c": "Nash", "rg": "Coastal Plains", "t": 1, "pov": 14.2, "yp": 10156.13, "hs": 87.36, "inc": 55956.0, "un": 6.325, "ob": 38.4, "dep": 28.44, "tl": 4.1, "hb": 11.749, "ni": 16.74, "vc": 355.3, "pop": 97802, "mh": 695.0, "pc": 2018.0, "den": 1586.0, "zr": 70.0, "dcr": 70.0, "di": 50.5, "jit": 0.063, "fips": 37127, "lat": 35.97, "lng": -77.99}, {"c": "New Hanover", "rg": "Tidewater", "t": 3, "pov": 15.3, "yp": 7274.36, "hs": 93.79, "inc": 66212.0, "un": 4.235, "ob": 27.7, "dep": 37.38, "tl": 6.9, "hb": 16.913, "ni": 7.1, "vc": 338.5, "pop": 239514, "mh": 189.0, "pc": 1106.0, "den": 1218.0, "zr": 16.0, "dcr": 8.0, "di": 54.5, "jit": 0.117, "fips": 37129, "lat": 34.17, "lng": -77.87}, {"c": "Northampton", "rg": "Coastal Plains", "t": 1, "pov": 21.4, "yp": 10923.04, "hs": 80.95, "inc": 40524.0, "un": 6.227, "ob": 40.5, "dep": 15.69, "tl": 6.8, "hb": 14.36, "ni": 33.69, "vc": null, "pop": 16503, "mh": 1224.0, "pc": 19088.0, "den": 5710.0, "zr": 85.0, "dcr": 90.0, "di": 48.0, "jit": 0.094, "fips": 37131, "lat": 36.42, "lng": -77.4}, {"c": "Onslow", "rg": "Tidewater", "t": 1, "pov": 15.1, "yp": 8760.84, "hs": 91.77, "inc": 55645.0, "un": 5.13, "ob": 33.7, "dep": 50.4, "tl": 6.9, "hb": 12.192, "ni": 7.14, "vc": 237.0, "pop": 213447, "mh": 386.0, "pc": 3090.0, "den": 977.0, "zr": 26.0, "dcr": 39.0, "di": 44.0, "jit": -0.092, "fips": 37133, "lat": 34.76, "lng": -77.39}, {"c": "Orange", "rg": "Piedmont", "t": 3, "pov": 12.4, "yp": 5129.46, "hs": 93.71, "inc": 79814.0, "un": 3.455, "ob": 27.2, "dep": 30.47, "tl": 5.2, "hb": 14.393, "ni": 4.81, "vc": 210.4, "pop": 150913, "mh": 134.0, "pc": 529.0, "den": 422.0, "zr": 2.0, "dcr": 15.0, "di": 44.0, "jit": -0.159, "fips": 37135, "lat": 35.92, "lng": -79.1}, {"c": "Pamlico", "rg": "Tidewater", "t": 2, "pov": 16.6, "yp": 11402.02, "hs": 89.59, "inc": 53732.0, "un": 4.286, "ob": 33.9, "dep": 29.43, "tl": 6.8, "hb": 10.537, "ni": 18.01, "vc": 202.9, "pop": 12521, "mh": 1029.0, "pc": 3179.0, "den": 3086.0, "zr": 72.0, "dcr": 27.0, "di": 73.0, "jit": -0.063, "fips": 37137, "lat": 35.15, "lng": -76.66}, {"c": "Pasquotank", "rg": "Tidewater", "t": 1, "pov": 18.2, "yp": 10256.28, "hs": 89.23, "inc": 51365.0, "un": 5.383, "ob": 38.5, "dep": 39.52, "tl": 6.8, "hb": 15.842, "ni": 11.57, "vc": 402.7, "pop": 41417, "mh": 404.0, "pc": 1615.0, "den": 2148.0, "zr": 47.0, "dcr": 65.0, "di": 41.5, "jit": -0.079, "fips": 37139, "lat": 36.29, "lng": -76.24}, {"c": "Pender", "rg": "Tidewater", "t": 3, "pov": 15.1, "yp": 8476.61, "hs": 89.37, "inc": 69555.0, "un": 4.215, "ob": 30.9, "dep": 32.43, "tl": 6.9, "hb": 12.689, "ni": 13.81, "vc": 154.2, "pop": 67464, "mh": 706.0, "pc": 3234.0, "den": 2855.0, "zr": 24.0, "dcr": 6.0, "di": 59.5, "jit": -0.098, "fips": 37141, "lat": 34.5, "lng": -77.88}, {"c": "Perquimans", "rg": "Tidewater", "t": 2, "pov": 15.8, "yp": 10691.18, "hs": 86.29, "inc": 53760.0, "un": 5.307, "ob": 34.4, "dep": 32.48, "tl": 6.8, "hb": 17.092, "ni": 17.15, "vc": 270.9, "pop": 13278, "mh": 1641.0, "pc": 6834.0, "den": 13130.0, "zr": 55.0, "dcr": 43.0, "di": 56.5, "jit": 0.151, "fips": 37143, "lat": 36.18, "lng": -76.44}, {"c": "Person", "rg": "Piedmont", "t": 2, "pov": 14.8, "yp": 9376.88, "hs": 87.8, "inc": 55287.0, "un": 4.954, "ob": 36.7, "dep": 26.01, "tl": 5.2, "hb": 11.395, "ni": 15.18, "vc": 416.0, "pop": 39461, "mh": 1003.0, "pc": 2662.0, "den": 2445.0, "zr": 59.0, "dcr": 37.0, "di": 61.5, "jit": 0.128, "fips": 37145, "lat": 36.39, "lng": -78.97}, {"c": "Pitt", "rg": "Coastal Plains", "t": 1, "pov": 23.2, "yp": 8673.1, "hs": 89.91, "inc": 48116.0, "un": 5.041, "ob": 35.8, "dep": 36.37, "tl": 6.8, "hb": 18.414, "ni": 11.07, "vc": 451.5, "pop": 174842, "mh": 226.0, "pc": 879.0, "den": 946.0, "zr": 48.0, "dcr": 69.0, "di": 40.0, "jit": -0.063, "fips": 37147, "lat": 35.59, "lng": -77.37}, {"c": "Polk", "rg": "Mountains", "t": 2, "pov": 11.8, "yp": 7696.32, "hs": 92.65, "inc": 58064.0, "un": 4.674, "ob": 32.2, "dep": 22.67, "tl": 9.9, "hb": 10.061, "ni": 14.61, "vc": 158.4, "pop": 19742, "mh": 531.0, "pc": 1618.0, "den": 2457.0, "zr": 18.0, "dcr": 36.0, "di": 41.5, "jit": 0.053, "fips": 37149, "lat": 35.28, "lng": -82.17}, {"c": "Randolph", "rg": "Piedmont", "t": 2, "pov": 13.8, "yp": 10543.24, "hs": 83.9, "inc": 57088.0, "un": 4.677, "ob": 35.7, "dep": 31.69, "tl": 5.2, "hb": 9.824, "ni": 14.38, "vc": 204.9, "pop": 146496, "mh": 896.0, "pc": 2158.0, "den": 2792.0, "zr": 68.0, "dcr": 50.0, "di": 59.5, "jit": -0.035, "fips": 37151, "lat": 35.72, "lng": -79.8}, {"c": "Richmond", "rg": "Piedmont", "t": 1, "pov": 19.9, "yp": 11956.87, "hs": 82.67, "inc": 42158.0, "un": 7.318, "ob": 36.7, "dep": 31.79, "tl": 4.5, "hb": 16.052, "ni": 21.45, "vc": 673.4, "pop": 42068, "mh": 432.0, "pc": 4030.0, "den": 3560.0, "zr": 97.0, "dcr": 93.0, "di": 52.5, "jit": 0.141, "fips": 37153, "lat": 34.95, "lng": -79.74}, {"c": "Robeson", "rg": "Coastal Plains", "t": 1, "pov": 24.5, "yp": 14665.48, "hs": 77.91, "inc": 38613.0, "un": 7.566, "ob": 44.2, "dep": 25.94, "tl": 6.9, "hb": 12.614, "ni": 30.8, "vc": 1425.7, "pop": 116438, "mh": 385.0, "pc": 2321.0, "den": 3144.0, "zr": 100.0, "dcr": 93.0, "di": 54.0, "jit": -0.014, "fips": 37155, "lat": 34.64, "lng": -79.1}, {"c": "Rockingham", "rg": "Piedmont", "t": 1, "pov": 17.9, "yp": 11126.33, "hs": 83.77, "inc": 46868.0, "un": 5.532, "ob": 35.9, "dep": 35.4, "tl": 5.2, "hb": 10.854, "ni": 21.95, "vc": 301.1, "pop": 92416, "mh": 691.0, "pc": 3043.0, "den": 2684.0, "zr": 80.0, "dcr": 70.0, "di": 55.5, "jit": -0.08, "fips": 37157, "lat": 36.39, "lng": -79.77}, {"c": "Rowan", "rg": "Piedmont", "t": 2, "pov": 16.3, "yp": 9840.35, "hs": 86.87, "inc": 56441.0, "un": 5.037, "ob": 36.4, "dep": 31.58, "tl": 4.4, "hb": 10.35, "ni": 12.82, "vc": 370.2, "pop": 152450, "mh": 403.0, "pc": 2545.0, "den": 2058.0, "zr": 65.0, "dcr": 30.0, "di": 68.0, "jit": -0.086, "fips": 37159, "lat": 35.64, "lng": -80.53}, {"c": "Rutherford", "rg": "Mountains", "t": 1, "pov": 19.1, "yp": 9963.09, "hs": 85.52, "inc": 44477.0, "un": 6.47, "ob": 32.7, "dep": 40.82, "tl": 9.9, "hb": 10.622, "ni": 20.33, "vc": 216.6, "pop": 64692, "mh": 593.0, "pc": 2236.0, "den": 3799.0, "zr": 83.0, "dcr": 77.0, "di": 53.5, "jit": 0.021, "fips": 37161, "lat": 35.4, "lng": -81.93}, {"c": "Sampson", "rg": "Coastal Plains", "t": 1, "pov": 22.8, "yp": 9397.74, "hs": 81.81, "inc": 48267.0, "un": 4.497, "ob": 35.5, "dep": 32.2, "tl": 6.9, "hb": 11.896, "ni": 23.43, "vc": 306.5, "pop": 59514, "mh": 2107.0, "pc": 2347.0, "den": 3277.0, "zr": 75.0, "dcr": 76.0, "di": 50.0, "jit": -0.081, "fips": 37163, "lat": 35.0, "lng": -78.38}, {"c": "Scotland", "rg": "Coastal Plains", "t": 1, "pov": 26.9, "yp": 12627.29, "hs": 81.33, "inc": 44060.0, "un": 9.508, "ob": 38.6, "dep": 24.18, "tl": 4.5, "hb": 17.105, "ni": 23.79, "vc": 1122.5, "pop": 33567, "mh": 496.0, "pc": 1823.0, "den": 2852.0, "zr": 99.0, "dcr": 97.0, "di": 51.5, "jit": 0.029, "fips": 37165, "lat": 34.83, "lng": -79.49}, {"c": "Stanly", "rg": "Piedmont", "t": 2, "pov": 13.2, "yp": 10201.77, "hs": 86.05, "inc": 57465.0, "un": 4.364, "ob": 38.4, "dep": 24.04, "tl": 4.4, "hb": 9.154, "ni": 11.31, "vc": 282.5, "pop": 64999, "mh": 450.0, "pc": 2750.0, "den": 2758.0, "zr": 42.0, "dcr": 17.0, "di": 63.0, "jit": 0.135, "fips": 37167, "lat": 35.31, "lng": -80.25}, {"c": "Stokes", "rg": "Piedmont", "t": 2, "pov": 12.1, "yp": 8954.5, "hs": 86.31, "inc": 57763.0, "un": 4.219, "ob": 36.1, "dep": 38.83, "tl": 7.5, "hb": 10.228, "ni": 18.41, "vc": null, "pop": 45493, "mh": 1714.0, "pc": 4574.0, "den": 5569.0, "zr": 52.0, "dcr": 46.0, "di": 53.5, "jit": -0.034, "fips": 37169, "lat": 36.4, "lng": -80.24}, {"c": "Surry", "rg": "Piedmont", "t": 2, "pov": 16.0, "yp": 9170.35, "hs": 81.01, "inc": 51820.0, "un": 4.352, "ob": 32.2, "dep": 39.7, "tl": 7.5, "hb": 10.087, "ni": 16.54, "vc": 211.3, "pop": 71774, "mh": 765.0, "pc": 2048.0, "den": 2454.0, "zr": 51.0, "dcr": 55.0, "di": 48.5, "jit": -0.095, "fips": 37171, "lat": 36.41, "lng": -80.69}, {"c": "Swain", "rg": "Mountains", "t": 2, "pov": 15.2, "yp": 14943.5, "hs": 85.05, "inc": 47838.0, "un": 4.508, "ob": 35.9, "dep": 50.22, "tl": 9.9, "hb": 10.451, "ni": 24.52, "vc": 356.3, "pop": 13827, "mh": 307.0, "pc": 1575.0, "den": 1178.0, "zr": 95.0, "dcr": 59.0, "di": 68.5, "jit": 0.169, "fips": 37173, "lat": 35.48, "lng": -83.52}, {"c": "Transylvania", "rg": "Mountains", "t": 2, "pov": 12.8, "yp": 6573.64, "hs": 91.98, "inc": 61737.0, "un": 4.092, "ob": 28.8, "dep": 26.36, "tl": 9.9, "hb": 9.691, "ni": 11.42, "vc": 170.1, "pop": 33193, "mh": 319.0, "pc": 1437.0, "den": 2551.0, "zr": 11.0, "dcr": 29.0, "di": 41.5, "jit": 0.003, "fips": 37175, "lat": 35.2, "lng": -82.81}, {"c": "Tyrrell", "rg": "Tidewater", "t": 1, "pov": 25.2, "yp": 6493.13, "hs": 76.24, "inc": 39970.0, "un": 7.015, "ob": 38.7, "dep": 0, "tl": 6.8, "hb": 14.079, "ni": 26.78, "vc": 178.7, "pop": 3480, "mh": 3254.0, "pc": null, "den": 3254.0, "zr": 15.0, "dcr": 84.0, "di": 16.0, "jit": -0.139, "fips": 37177, "lat": 35.84, "lng": -76.17}, {"c": "Union", "rg": "Piedmont", "t": 3, "pov": 7.0, "yp": 5514.81, "hs": 90.12, "inc": 87553.0, "un": 3.908, "ob": 30.0, "dep": 35.03, "tl": 4.4, "hb": 8.618, "ni": 6.18, "vc": 227.4, "pop": 257682, "mh": 734.0, "pc": 1500.0, "den": 3206.0, "zr": 3.0, "dcr": 3.0, "di": 50.5, "jit": -0.154, "fips": 37179, "lat": 34.99, "lng": -80.55}, {"c": "Vance", "rg": "Piedmont", "t": 1, "pov": 26.3, "yp": 13262.85, "hs": 84.44, "inc": 45557.0, "un": 7.911, "ob": 39.8, "dep": 31.39, "tl": 4.1, "hb": 14.505, "ni": 18.83, "vc": 893.5, "pop": 41263, "mh": 418.0, "pc": 2795.0, "den": 1758.0, "zr": 92.0, "dcr": 96.0, "di": 48.5, "jit": -0.133, "fips": 37181, "lat": 36.36, "lng": -78.41}, {"c": "Wake", "rg": "Piedmont", "t": 3, "pov": 8.4, "yp": 4808.9, "hs": 93.66, "inc": 91558.0, "un": 3.976, "ob": 28.1, "dep": 33.44, "tl": 4.1, "hb": 10.072, "ni": 4.38, "vc": 304.1, "pop": 1194900, "mh": 272.0, "pc": 1159.0, "den": 1376.0, "zr": 1.0, "dcr": 5.0, "di": 48.5, "jit": 0.043, "fips": 37183, "lat": 35.79, "lng": -78.64}, {"c": "Warren", "rg": "Piedmont", "t": 1, "pov": 19.8, "yp": 12537.47, "hs": 85.73, "inc": 44794.0, "un": 7.705, "ob": 41.9, "dep": 19.04, "tl": 4.1, "hb": 13.149, "ni": 25.28, "vc": 529.3, "pop": 18615, "mh": 1443.0, "pc": 19522.0, "den": 4691.0, "zr": 88.0, "dcr": 75.0, "di": 57.0, "jit": 0.099, "fips": 37185, "lat": 36.4, "lng": -78.1}, {"c": "Washington", "rg": "Tidewater", "t": 1, "pov": 21.1, "yp": 11264.23, "hs": 83.55, "inc": 42582.0, "un": 6.927, "ob": 42.4, "dep": 21.51, "tl": 6.8, "hb": 20.041, "ni": 31.57, "vc": 500.5, "pop": 10548, "mh": 838.0, "pc": 2871.0, "den": 5446.0, "zr": 90.0, "dcr": 95.0, "di": 48.0, "jit": -0.026, "fips": 37187, "lat": 35.85, "lng": -76.66}, {"c": "Watauga", "rg": "Mountains", "t": 2, "pov": 21.2, "yp": 5198.71, "hs": 93.07, "inc": 55183.0, "un": 3.659, "ob": 31.4, "dep": 38.46, "tl": 7.5, "hb": 18.997, "ni": 9.54, "vc": 89.0, "pop": 54972, "mh": 207.0, "pc": 1227.0, "den": 1323.0, "zr": 8.0, "dcr": 35.0, "di": 37.0, "jit": -0.148, "fips": 37189, "lat": 36.23, "lng": -81.7}, {"c": "Wayne", "rg": "Coastal Plains", "t": 1, "pov": 20.2, "yp": 10670.97, "hs": 85.84, "inc": 49955.0, "un": 5.025, "ob": 38.9, "dep": 34.78, "tl": 6.8, "hb": 12.306, "ni": 13.4, "vc": 616.9, "pop": 117748, "mh": 411.0, "pc": 2137.0, "den": 1669.0, "zr": 69.0, "dcr": 61.0, "di": 54.5, "jit": -0.04, "fips": 37191, "lat": 35.36, "lng": -77.99}, {"c": "Wilkes", "rg": "Mountains", "t": 1, "pov": 18.9, "yp": 9994.5, "hs": 81.17, "inc": 47891.0, "un": 4.708, "ob": 37.4, "dep": 32.28, "tl": 7.5, "hb": 9.397, "ni": 16.0, "vc": 213.4, "pop": 65987, "mh": 425.0, "pc": 2617.0, "den": 2437.0, "zr": 77.0, "dcr": 81.0, "di": 48.5, "jit": 0.169, "fips": 37193, "lat": 36.19, "lng": -81.16}, {"c": "Wilson", "rg": "Coastal Plains", "t": 1, "pov": 21.1, "yp": 9793.88, "hs": 82.17, "inc": 48777.0, "un": 6.733, "ob": 41.5, "dep": 31.78, "tl": 4.1, "hb": 13.833, "ni": 18.96, "vc": 373.0, "pop": 78792, "mh": 484.0, "pc": 2484.0, "den": 2375.0, "zr": 82.0, "dcr": 87.0, "di": 48.0, "jit": 0.01, "fips": 37195, "lat": 35.72, "lng": -77.92}, {"c": "Yadkin", "rg": "Piedmont", "t": 2, "pov": 13.0, "yp": 10098.76, "hs": 85.62, "inc": 56547.0, "un": 4.226, "ob": 33.1, "dep": 30.38, "tl": 7.5, "hb": 9.381, "ni": 17.67, "vc": 163.5, "pop": 37722, "mh": 1162.0, "pc": 3135.0, "den": 4649.0, "zr": 74.0, "dcr": 33.0, "di": 71.0, "jit": 0.16, "fips": 37197, "lat": 36.16, "lng": -80.67}, {"c": "Yancey", "rg": "Mountains", "t": 2, "pov": 17.8, "yp": 7101.75, "hs": 87.96, "inc": 46299.0, "un": 4.292, "ob": 33.4, "dep": 28.76, "tl": 9.9, "hb": 8.986, "ni": 19.95, "vc": 54.3, "pop": 18524, "mh": 447.0, "pc": 1645.0, "den": 3126.0, "zr": 28.0, "dcr": 79.0, "di": 25.0, "jit": 0.123, "fips": 37199, "lat": 36.01, "lng": -82.31}];

const TC={1:"#c44b2b",2:"#c78a1a",3:"#1a6b5a"};
const RC={Piedmont:"#2563eb",Mountains:"#7c3aed","Coastal Plains":"#b45309",Tidewater:"#0f766e"};
const REGS=["Piedmont","Mountains","Coastal Plains","Tidewater"];

function safeMin(arr){return arr.length?Math.min(...arr):0;}
function safeMax(arr){return arr.length?Math.max(...arr):1;}
function avg(a,k){if(!a.length)return 0;return a.reduce((s,d)=>s+(d[k]||0),0)/a.length;}
function rng(a,k){const v=a.map(d=>d[k]).filter(v=>v!=null&&isFinite(v));return{mn:safeMin(v),mx:safeMax(v)||1};}
function nrm(v,mn,mx){if(mx===mn)return 0.5;const r=(v-mn)/(mx-mn);return Math.max(0,Math.min(1,r));}
function heat(t){const c=Math.max(0,Math.min(1,t));return`rgb(${Math.round(253+(196-253)*c)},${Math.round(242+(75-242)*c)},${Math.round(213+(43-213)*c)})`;}

function Card({title,sub,children}){
  return <div style={{background:"#fff",borderRadius:10,padding:"16px 18px",border:"1px solid rgba(0,0,0,.07)",boxShadow:"0 2px 8px rgba(0,0,0,.07)",marginBottom:16}}>
    {title&&<div style={{fontSize:13,fontWeight:600,color:"#1e293b",marginBottom:sub?2:10}}>{title}</div>}
    {sub&&<div style={{fontSize:10.5,color:"#94a3b8",marginBottom:10}}>{sub}</div>}
    {children}
  </div>;
}
function TB({t}){
  const s={1:{background:"#fee2e2",color:"#b91c1c"},2:{background:"#fef3c7",color:"#92400e"},3:{background:"#d1fae5",color:"#065f46"}};
  return <span style={{padding:"1px 7px",borderRadius:8,fontSize:9,fontFamily:"monospace",...s[t]}}>T{t}</span>;
}
function BRow({label,val,pct,color,onClick}){
  return <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:3}}>
    <button onClick={onClick} style={{width:90,fontSize:10,textAlign:"right",background:"none",border:"none",cursor:"pointer",color:"#c44b2b",fontWeight:500,flexShrink:0}}>{label}</button>
    <div style={{flex:1,background:"#f1f5f9",borderRadius:2,height:16,overflow:"hidden"}}>
      <div style={{height:"100%",width:Math.max(0,Math.min(100,+pct))+"%",background:color,borderRadius:2}}/>
    </div>
    <div style={{width:46,fontSize:9.5,fontFamily:"monospace",color:"#64748b",flexShrink:0,textAlign:"right"}}>{val}</div>
  </div>;
}

const METRICS=[
  {k:"di",l:"Deprivation Index",d:"desc",f:v=>v==null?"—":v.toFixed(1)},
  {k:"pov",l:"Poverty %",d:"desc",f:v=>v==null?"—":v.toFixed(1)+"%"},
  {k:"yp",l:"YPLL",d:"desc",f:v=>v==null?"—":Math.round(v).toLocaleString()},
  {k:"hs",l:"HS Attainment %",d:"asc",f:v=>v==null?"—":v.toFixed(1)+"%"},
  {k:"inc",l:"Median Income",d:"asc",f:v=>v==null?"—":"$"+(v/1000).toFixed(0)+"k"},
  {k:"un",l:"Unemployment %",d:"desc",f:v=>v==null?"—":v.toFixed(1)+"%"},
  {k:"ob",l:"Obesity %",d:"desc",f:v=>v==null?"—":v.toFixed(1)+"%"},
  {k:"hb",l:"Housing Burden %",d:"desc",f:v=>v==null?"—":v.toFixed(1)+"%"},
  {k:"ni",l:"No Internet %",d:"desc",f:v=>v==null?"—":v.toFixed(1)+"%"},
  {k:"vc",l:"Violent Crime",d:"desc",f:v=>v==null?"—":v.toFixed(0)},
];

export default function App(){
  const [tab,setTab]=useState("Overview");
  const [rgF,setRgF]=useState("all");
  const [tF,setTF]=useState("all");
  const [srch,setSrch]=useState("");
  const [metK,setMetK]=useState("di");
  const [sCol,setSCol]=useState("di");
  const [sDir,setSDir]=useState("desc");
  const [prof,setProf]=useState("Robeson");

  const fd=D.filter(d=>{
    if(rgF!=="all"&&d.rg!==rgF)return false;
    if(tF!=="all"&&d.t!==+tF)return false;
    if(srch&&!d.c.toLowerCase().includes(srch.toLowerCase()))return false;
    return true;
  });

  const met=METRICS.find(m=>m.k===metK)||METRICS[0];
  const goProf=c=>{setProf(c);setTab("Profile");};
  const TABS=["Overview","Map","Rankings","Health","Socioeconomic","Regional","Profile"];
  const TB_S={padding:"10px 14px",fontSize:11,fontWeight:500,background:"none",border:"none",borderBottom:"3px solid transparent",cursor:"pointer",whiteSpace:"nowrap",fontFamily:"sans-serif"};

  return (
    <div style={{fontFamily:"system-ui,sans-serif",background:"#f8fafc",minHeight:"100vh",display:"flex",flexDirection:"column",fontSize:12}}>
      <div style={{background:"#1e293b",color:"#fff",padding:"16px 24px 0",flexShrink:0}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-end",flexWrap:"wrap",gap:10,marginBottom:14}}>
          <div>
            <div style={{fontSize:9,letterSpacing:3,textTransform:"uppercase",color:"#64748b",marginBottom:4,fontFamily:"monospace"}}>North Carolina · 2023 · 100 Counties</div>
            <div style={{fontSize:22,fontWeight:700,color:"#fff",marginBottom:2}}>NC <span style={{color:"#fbbf24"}}>Deprivation</span> Dashboard</div>
            <div style={{fontSize:11,color:"rgba(255,255,255,.45)"}}>Socioeconomic · Health · Housing · Education · Tier Rankings</div>
          </div>
          <div style={{display:"flex",gap:8}}>
            {[["100","Counties"],["28","Indicators"],["3","Tiers"],["4","Regions"]].map(([n,l])=>(
              <div key={l} style={{textAlign:"center",padding:"7px 11px",background:"rgba(255,255,255,.07)",borderRadius:6,minWidth:56}}>
                <div style={{fontSize:18,fontWeight:700,color:"#fbbf24",lineHeight:1}}>{n}</div>
                <div style={{fontSize:7.5,letterSpacing:1.5,textTransform:"uppercase",color:"rgba(255,255,255,.4)",marginTop:2}}>{l}</div>
              </div>
            ))}
          </div>
        </div>
        <div style={{display:"flex",overflowX:"auto",scrollbarWidth:"none"}}>
          {TABS.map(t=>(
            <button key={t} onClick={()=>setTab(t)} style={{...TB_S,color:tab===t?"#fbbf24":"rgba(255,255,255,.4)",borderBottomColor:tab===t?"#fbbf24":"transparent"}}>{t}</button>
          ))}
        </div>
      </div>

      <div style={{display:"flex",flex:1,minHeight:0}}>
        <div style={{width:196,background:"#f1f5f9",borderRight:"1px solid #e2e8f0",padding:"12px 10px",overflowY:"auto",flexShrink:0}}>
          <SBL>Search</SBL>
          <input value={srch} onChange={e=>setSrch(e.target.value)} placeholder="County…" style={{width:"100%",padding:"5px 7px",fontSize:11,border:"1px solid #cbd5e1",borderRadius:5,fontFamily:"sans-serif",background:"#fff",boxSizing:"border-box",marginBottom:10}}/>
          <SBL>Region</SBL>
          <div style={{display:"flex",flexWrap:"wrap",gap:3,marginBottom:10}}>
            {["all","Piedmont","Mountains","Coastal Plains","Tidewater"].map(r=>(
              <button key={r} onClick={()=>setRgF(r)} style={{padding:"2px 6px",fontSize:9,borderRadius:10,border:"1.5px solid",borderColor:rgF===r?"#1e293b":"#cbd5e1",background:rgF===r?"#1e293b":"#fff",color:rgF===r?"#fff":"#64748b",cursor:"pointer"}}>{r==="all"?"All":r==="Coastal Plains"?"Coastal":r}</button>
            ))}
          </div>
          <SBL>Tier</SBL>
          <div style={{display:"flex",gap:3,marginBottom:10}}>
            {["all","1","2","3"].map(t=>(
              <button key={t} onClick={()=>setTF(t)} style={{padding:"2px 8px",fontSize:9,borderRadius:10,border:"1.5px solid",borderColor:tF===t?TC[+t]||"#1e293b":"#cbd5e1",background:tF===t?TC[+t]||"#1e293b":"#fff",color:tF===t?"#fff":"#64748b",cursor:"pointer"}}>{t==="all"?"All":"T"+t}</button>
            ))}
          </div>
          <SBL>Bar Metric</SBL>
          {METRICS.map(m=>(
            <button key={m.k} onClick={()=>setMetK(m.k)} style={{display:"block",width:"100%",padding:"4px 6px",fontSize:10,textAlign:"left",border:"none",borderRadius:3,background:metK===m.k?"#1e293b":"transparent",color:metK===m.k?"#fff":"#64748b",cursor:"pointer",marginBottom:1}}>{m.l}</button>
          ))}
          <div style={{marginTop:10,borderTop:"1px solid #e2e8f0",paddingTop:8}}>
            <SBL>Legend</SBL>
            {[[TC[1],"Tier 1 – Distressed"],[TC[2],"Tier 2 – Moderate"],[TC[3],"Tier 3 – Least"]].map(([c,l])=>(
              <div key={l} style={{display:"flex",alignItems:"center",gap:5,marginBottom:4,fontSize:9.5,color:"#64748b"}}>
                <div style={{width:8,height:8,borderRadius:"50%",background:c,flexShrink:0}}/>{l}
              </div>
            ))}
          </div>
        </div>

        <div style={{flex:1,overflowY:"auto",padding:"18px 22px"}}>
          {tab==="Overview"     && <Overview fd={fd} met={met} goProf={goProf}/>}
          {tab==="Map"          && <MapTab goProf={goProf}/>}
          {tab==="Rankings"     && <Rankings fd={fd} sCol={sCol} sDir={sDir} setSCol={setSCol} setSDir={setSDir} goProf={goProf}/>}
          {tab==="Health"       && <Health fd={fd} goProf={goProf}/>}
          {tab==="Socioeconomic"&& <Socio fd={fd} goProf={goProf}/>}
          {tab==="Regional"     && <Regional fd={fd}/>}
          {tab==="Profile"      && <Profile prof={prof} setProf={setProf}/>}
        </div>
      </div>
    </div>
  );
}

function SBL({children}){return <div style={{fontSize:8,letterSpacing:2,textTransform:"uppercase",color:"#64748b",marginBottom:5,fontFamily:"monospace"}}>{children}</div>;}

/* ═══ OVERVIEW ═══════════════════════════════════════════════════ */
function Overview({fd,met,goProf}){
  const kpis=[
    {l:"Avg Poverty",v:avg(fd,"pov").toFixed(1)+"%",c:TC[1]},
    {l:"Avg YPLL",v:Math.round(avg(fd,"yp")).toLocaleString(),c:"#2563eb"},
    {l:"Avg Income",v:"$"+(avg(fd,"inc")/1000).toFixed(0)+"k",c:TC[3]},
    {l:"Avg Unemp",v:avg(fd,"un").toFixed(1)+"%",c:TC[2]},
    {l:"Avg Obesity",v:avg(fd,"ob").toFixed(1)+"%",c:"#7c3aed"},
    {l:"Counties",v:fd.length,c:"#475569"},
  ];
  const barD=[...fd].sort((a,b)=>met.d==="desc"?(b[met.k]||0)-(a[met.k]||0):(a[met.k]||0)-(b[met.k]||0)).slice(0,25);
  const maxVal=safeMax(barD.map(d=>d[met.k]||0));
  const tiers=[1,2,3].map(t=>({t,n:fd.filter(d=>d.t===t).length}));
  const histBins=Array.from({length:10},(_,i)=>({r:`${i*10}-${i*10+10}`,n:fd.filter(d=>d.di>=i*10&&d.di<(i+1)*10).length}));
  const scData=[1,2,3].flatMap(t=>fd.filter(d=>d.t===t).map(d=>({x:+(d.pov||0).toFixed(1),y:+(d.di||0).toFixed(1),c:d.c,t})));

  return <div>
    <div style={{display:"grid",gridTemplateColumns:"repeat(6,1fr)",gap:8,marginBottom:14}}>
      {kpis.map(k=><div key={k.l} style={{background:"#fff",borderRadius:7,padding:"10px 12px",borderLeft:"4px solid "+k.c,boxShadow:"0 1px 4px rgba(0,0,0,.06)"}}>
        <div style={{fontSize:8,letterSpacing:1.5,textTransform:"uppercase",fontFamily:"monospace",color:"#94a3b8",marginBottom:3}}>{k.l}</div>
        <div style={{fontSize:20,fontWeight:700,color:"#1e293b",lineHeight:1}}>{k.v}</div>
      </div>)}
    </div>
    <div style={{display:"grid",gridTemplateColumns:"260px 1fr",gap:12,marginBottom:12}}>
      <Card title="Tier Distribution">
        {tiers.map(({t,n})=><div key={t} style={{display:"flex",alignItems:"center",gap:8,marginBottom:8}}>
          <TB t={t}/>
          <div style={{flex:1,background:"#f1f5f9",borderRadius:3,height:18,overflow:"hidden"}}>
            <div style={{height:"100%",width:fd.length?(n/fd.length*100)+"%":"0%",background:TC[t],borderRadius:3,display:"flex",alignItems:"center",paddingLeft:6}}>
              <span style={{fontSize:10,color:"#fff",fontFamily:"monospace"}}>{n}</span>
            </div>
          </div>
        </div>)}
      </Card>
      <Card title="Deprivation Index Distribution">
        <BarChart width={380} height={140} data={histBins} margin={{top:4,right:4,bottom:4,left:-16}}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9"/>
          <XAxis dataKey="r" tick={{fontSize:7,fill:"#94a3b8"}}/>
          <YAxis tick={{fontSize:7,fill:"#94a3b8"}}/>
          <Tooltip contentStyle={{fontSize:10}}/>
          <Bar dataKey="n" radius={[2,2,0,0]}>
            {histBins.map((_,i)=><Cell key={i} fill={heat(i/9)}/>)}
          </Bar>
        </BarChart>
      </Card>
    </div>
    <Card title={"Top 25 – "+met.l} sub="Click county name to open Profile">
      <div style={{maxHeight:340,overflowY:"auto",paddingRight:2}}>
        {barD.map(d=><BRow key={d.c} label={d.c} val={met.f(d[met.k])} pct={maxVal?(d[met.k]||0)/maxVal*100:0} color={TC[d.t]} onClick={()=>goProf(d.c)}/>)}
      </div>
    </Card>
    <Card title="Poverty Rate vs. Deprivation Index" sub="Hover for details · Click dot → Profile">
      <ScatterChart width={660} height={300} margin={{top:8,right:16,bottom:28,left:8}}>
        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9"/>
        <XAxis dataKey="x" unit="%" tick={{fontSize:9,fill:"#94a3b8"}} label={{value:"Poverty Rate (%)",position:"insideBottom",offset:-18,fontSize:9,fill:"#94a3b8"}}/>
        <YAxis dataKey="y" tick={{fontSize:9,fill:"#94a3b8"}} label={{value:"Dep. Index",angle:-90,position:"insideLeft",fontSize:9,fill:"#94a3b8"}}/>
        <Tooltip content={({payload})=>{if(!payload?.length)return null;const d=payload[0]?.payload;if(!d)return null;return <div style={{background:"#1e293b",color:"#fff",padding:"7px 10px",borderRadius:6,fontSize:11}}><b>{d.c}</b><br/>Poverty:{d.x}% Dep:{d.y}</div>;}}/>
        {[1,2,3].map(t=><Scatter key={t} name={"Tier "+t} data={scData.filter(d=>d.t===t)} fill={TC[t]} fillOpacity={0.72} onClick={d=>goProf(d.c)} style={{cursor:"pointer"}}/>)}
        <Legend iconSize={8} wrapperStyle={{fontSize:10}}/>
      </ScatterChart>
    </Card>
  </div>;
}

/* ═══ RANKINGS ═══════════════════════════════════════════════════ */
function Rankings({fd,sCol,sDir,setSCol,setSDir,goProf}){
  const sorted=[...fd].sort((a,b)=>{
    if(sCol==="c")return sDir==="asc"?a.c.localeCompare(b.c):b.c.localeCompare(a.c);
    if(sCol==="rg")return sDir==="asc"?a.rg.localeCompare(b.rg):b.rg.localeCompare(a.rg);
    return sDir==="asc"?(a[sCol]||0)-(b[sCol]||0):(b[sCol]||0)-(a[sCol]||0);
  });
  const dr=rng(fd,"di");
  function TH({k,l}){
    const act=sCol===k;
    const click=()=>{if(sCol===k)setSDir(d=>d==="asc"?"desc":"asc");else{setSCol(k);setSDir("desc");}};
    return <th onClick={click} style={{padding:"6px 8px",fontSize:8,letterSpacing:1.5,textTransform:"uppercase",fontFamily:"monospace",color:act?"#c44b2b":"#64748b",background:"#f1f5f9",cursor:"pointer",whiteSpace:"nowrap",textAlign:"left",borderBottom:"2px solid #e2e8f0",userSelect:"none"}}>
      {l}{act?(sDir==="desc"?" ↓":" ↑"):""}
    </th>;
  }
  return <Card title={`Rankings (${fd.length} counties)`} sub="Click headers to sort · Click row for profile">
    <div style={{overflowY:"auto",maxHeight:560,overflowX:"auto"}}>
      <table style={{width:"100%",borderCollapse:"collapse",fontSize:11}}>
        <thead><tr>
          <th style={{padding:"6px 8px",fontSize:8,color:"#94a3b8",background:"#f1f5f9",borderBottom:"2px solid #e2e8f0"}}>#</th>
          <TH k="c" l="County"/><TH k="rg" l="Region"/>
          <th style={{padding:"6px 8px",fontSize:8,color:"#64748b",background:"#f1f5f9",borderBottom:"2px solid #e2e8f0"}}>Tier</th>
          <TH k="di" l="Dep.Idx"/><TH k="pov" l="Poverty%"/>
          <TH k="inc" l="Income"/><TH k="yp" l="YPLL"/>
          <TH k="un" l="Unemp%"/><TH k="ob" l="Obesity%"/>
          <TH k="zr" l="CHR Rank"/><TH k="dcr" l="DCR Rank"/>
        </tr></thead>
        <tbody>
          {sorted.map((d,i)=>{
            const t=nrm(d.di||0,dr.mn,dr.mx);
            return <tr key={d.c} onClick={()=>goProf(d.c)} style={{borderBottom:"1px solid #f1f5f9",cursor:"pointer"}}
              onMouseEnter={e=>e.currentTarget.style.background="#fef2f2"}
              onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
              <td style={{padding:"6px 8px",color:"#94a3b8",fontFamily:"monospace",fontSize:9.5}}>{i+1}</td>
              <td style={{padding:"6px 8px",fontWeight:600,color:"#0f172a"}}>{d.c}</td>
              <td style={{padding:"6px 8px",color:"#64748b"}}>{d.rg}</td>
              <td style={{padding:"6px 8px"}}><TB t={d.t}/></td>
              <td style={{padding:"6px 8px"}}>
                <div style={{display:"flex",alignItems:"center",gap:5}}>
                  <span style={{fontFamily:"monospace"}}>{(d.di||0).toFixed(1)}</span>
                  <div style={{width:40,height:4,background:"#f1f5f9",borderRadius:2,overflow:"hidden"}}><div style={{height:"100%",width:(t*100)+"%",background:TC[d.t]}}/></div>
                </div>
              </td>
              <td style={{padding:"6px 8px",fontFamily:"monospace"}}>{(d.pov||0).toFixed(1)}%</td>
              <td style={{padding:"6px 8px",fontFamily:"monospace"}}>${((d.inc||0)/1000).toFixed(0)}k</td>
              <td style={{padding:"6px 8px",fontFamily:"monospace"}}>{Math.round(d.yp||0).toLocaleString()}</td>
              <td style={{padding:"6px 8px",fontFamily:"monospace"}}>{(d.un||0).toFixed(1)}%</td>
              <td style={{padding:"6px 8px",fontFamily:"monospace"}}>{(d.ob||0).toFixed(1)}%</td>
              <td style={{padding:"6px 8px",fontFamily:"monospace"}}>{d.zr!=null?"#"+d.zr:"—"}</td>
              <td style={{padding:"6px 8px",fontFamily:"monospace"}}>{d.dcr!=null?"#"+d.dcr:"—"}</td>
            </tr>;
          })}
        </tbody>
      </table>
    </div>
  </Card>;
}

/* ═══ HEALTH ═════════════════════════════════════════════════════ */
function Health({fd,goProf}){
  const regD=REGS.map(r=>{
    const s=fd.filter(d=>d.rg===r);
    return{r:r.replace("Coastal Plains","C.Plains"),ob:s.length?+avg(s,"ob").toFixed(1):0,yp:s.length?+(avg(s,"yp")/1000).toFixed(2):0,dep:s.length?+avg(s,"dep").toFixed(1):0};
  });
  const HM=[
    {k:"yp",l:"YPLL",rev:false},{k:"ob",l:"Obesity",rev:false},{k:"pov",l:"Poverty",rev:false},
    {k:"un",l:"Unemp",rev:false},{k:"hb",l:"Housing",rev:false},{k:"ni",l:"NoNet",rev:false},
    {k:"hs",l:"HS%",rev:true},{k:"inc",l:"Income",rev:true},{k:"vc",l:"Violent",rev:false},
  ];
  const rngs={};
  HM.forEach(c=>{rngs[c.k]=rng(D,c.k);});
  const hmRows=[...fd].sort((a,b)=>(b.yp||0)-(a.yp||0)).slice(0,30);

  return <div>
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:10,marginBottom:12}}>
      {[
        {title:"Avg Obesity % by Region",dk:"ob",color:TC[1]},
        {title:"Avg YPLL (÷1000)",dk:"yp",color:"#2563eb"},
        {title:"Avg Depression /100K",dk:"dep",color:"#7c3aed"},
      ].map(({title,dk,color})=>(
        <Card key={title} title={title}>
          <BarChart width={220} height={130} data={regD} margin={{top:4,right:4,bottom:22,left:-12}}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9"/>
            <XAxis dataKey="r" tick={{fontSize:7.5,fill:"#94a3b8"}} angle={-12} textAnchor="end"/>
            <YAxis tick={{fontSize:7.5,fill:"#94a3b8"}}/>
            <Tooltip contentStyle={{fontSize:10}}/>
            <Bar dataKey={dk} fill={color} radius={[2,2,0,0]}/>
          </BarChart>
        </Card>
      ))}
    </div>
    <Card title="Health Heatmap – Top 30 Counties by YPLL" sub="Darker red = worse outcome. Click row → Profile.">
      <div style={{overflowX:"auto",maxHeight:440,overflowY:"auto"}}>
        <table style={{borderCollapse:"collapse",fontSize:9.5,minWidth:580}}>
          <thead><tr>
            <th style={{padding:"4px 8px",textAlign:"right",fontSize:7.5,fontFamily:"monospace",color:"#64748b",background:"#f1f5f9",whiteSpace:"nowrap",position:"sticky",top:0}}>County</th>
            <th style={{padding:"4px 6px",fontSize:7.5,fontFamily:"monospace",color:"#64748b",background:"#f1f5f9",textAlign:"center",position:"sticky",top:0}}>T</th>
            {HM.map(c=><th key={c.k} style={{padding:"4px 5px",fontSize:7.5,fontFamily:"monospace",color:"#64748b",background:"#f1f5f9",textAlign:"center",whiteSpace:"nowrap",position:"sticky",top:0}}>{c.l}</th>)}
          </tr></thead>
          <tbody>
            {hmRows.map(d=>(
              <tr key={d.c} onClick={()=>goProf(d.c)} style={{cursor:"pointer",borderBottom:"1px solid #f8fafc"}}
                onMouseEnter={e=>e.currentTarget.style.opacity=".75"}
                onMouseLeave={e=>e.currentTarget.style.opacity="1"}>
                <td style={{padding:"3px 8px",textAlign:"right",fontWeight:500,color:"#1e293b",whiteSpace:"nowrap"}}>{d.c}</td>
                <td style={{padding:"3px 6px",textAlign:"center"}}><TB t={d.t}/></td>
                {HM.map(c=>{
                  const v=d[c.k];
                  if(v==null)return <td key={c.k} style={{padding:"3px 5px",textAlign:"center",color:"#cbd5e1"}}>—</td>;
                  const r=rngs[c.k];
                  const t=nrm(v,r.mn,r.mx);
                  const bg=heat(c.rev?1-t:t);
                  const col=(!c.rev&&t>.65)||(c.rev&&t<.35)?"#fff":"#0f172a";
                  const disp=c.k==="inc"?"$"+(v/1000).toFixed(0)+"k":v.toFixed(1);
                  return <td key={c.k} style={{padding:"3px 5px",textAlign:"center",background:bg,color:col}}>{disp}</td>;
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  </div>;
}

/* ═══ SOCIOECONOMIC ══════════════════════════════════════════════ */
function Socio({fd,goProf}){
  // jitter is PRE-COMPUTED in data (d.jit field) — no Math.random in render
  const dotData=[1,2,3].flatMap(t=>fd.filter(d=>d.t===t).map(d=>({x:t+(d.jit||0),y:+(d.pov||0).toFixed(1),c:d.c,t})));
  const scData=[1,2,3].flatMap(t=>fd.filter(d=>d.t===t).map(d=>({x:+(d.un||0).toFixed(1),y:d.inc||0,c:d.c,t})));
  const sInc=[...fd].sort((a,b)=>(a.inc||0)-(b.inc||0)).slice(0,25);
  const sPov=[...fd].sort((a,b)=>(b.pov||0)-(a.pov||0)).slice(0,25);
  const maxI=safeMax(sInc.map(d=>d.inc||0));
  const maxP=safeMax(sPov.map(d=>d.pov||0));
  return <div>
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:12}}>
      <Card title="Poverty Rate by Tier" sub="Each dot = 1 county (jittered). Line = tier avg.">
        <ScatterChart width={310} height={200} margin={{top:8,right:16,bottom:20,left:0}}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9"/>
          <XAxis dataKey="x" type="number" domain={[0.5,3.5]} ticks={[1,2,3]} tickFormatter={v=>"T"+v} tick={{fontSize:9,fill:"#94a3b8"}}/>
          <YAxis dataKey="y" unit="%" tick={{fontSize:9,fill:"#94a3b8"}}/>
          <Tooltip content={({payload})=>{if(!payload?.length)return null;const d=payload[0]?.payload;if(!d)return null;return <div style={{background:"#1e293b",color:"#fff",padding:"5px 9px",borderRadius:5,fontSize:11}}><b>{d.c}</b> — {d.y}%</div>;}}/>
          {[1,2,3].map(t=><Scatter key={t} data={dotData.filter(d=>d.t===t)} fill={TC[t]} fillOpacity={0.65}/>)}
        </ScatterChart>
      </Card>
      <Card title="Income vs. Unemployment" sub="Color = tier. Click dot → Profile.">
        <ScatterChart width={310} height={200} margin={{top:8,right:16,bottom:28,left:8}}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9"/>
          <XAxis dataKey="x" unit="%" tick={{fontSize:9,fill:"#94a3b8"}} label={{value:"Unemp %",position:"insideBottom",offset:-16,fontSize:9,fill:"#94a3b8"}}/>
          <YAxis dataKey="y" tickFormatter={v=>"$"+(v/1000).toFixed(0)+"k"} tick={{fontSize:9,fill:"#94a3b8"}}/>
          <Tooltip content={({payload})=>{if(!payload?.length)return null;const d=payload[0]?.payload;if(!d)return null;return <div style={{background:"#1e293b",color:"#fff",padding:"5px 9px",borderRadius:5,fontSize:11}}><b>{d.c}</b><br/>${(d.y/1000).toFixed(0)}k · {d.x}%</div>;}}/>
          {[1,2,3].map(t=><Scatter key={t} data={scData.filter(d=>d.t===t)} fill={TC[t]} fillOpacity={0.65} onClick={d=>goProf(d.c)} style={{cursor:"pointer"}}/>)}
        </ScatterChart>
      </Card>
    </div>
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
      <Card title="25 Lowest Median Incomes">
        <div style={{maxHeight:300,overflowY:"auto"}}>
          {sInc.map(d=><BRow key={d.c} label={d.c} val={"$"+((d.inc||0)/1000).toFixed(0)+"k"} pct={maxI?(d.inc||0)/maxI*100:0} color={TC[d.t]} onClick={()=>goProf(d.c)}/>)}
        </div>
      </Card>
      <Card title="25 Highest Poverty Rates">
        <div style={{maxHeight:300,overflowY:"auto"}}>
          {sPov.map(d=><BRow key={d.c} label={d.c} val={(d.pov||0).toFixed(1)+"%"} pct={maxP?(d.pov||0)/maxP*100:0} color={TC[d.t]} onClick={()=>goProf(d.c)}/>)}
        </div>
      </Card>
    </div>
  </div>;
}

/* ═══ REGIONAL ═══════════════════════════════════════════════════ */
function Regional({fd}){
  const regSumm=REGS.map(r=>{
    const s=fd.filter(d=>d.rg===r);
    if(!s.length)return null;
    return{r,n:s.length,t1:s.filter(d=>d.t===1).length,t2:s.filter(d=>d.t===2).length,t3:s.filter(d=>d.t===3).length,
      pov:avg(s,"pov"),inc:avg(s,"inc"),yp:avg(s,"yp"),di:avg(s,"di")};
  }).filter(Boolean);

  const indicators=["pov","ob","un","ni","hb"];
  const iLabels=["Poverty","Obesity","Unemp","NoInternet","Housing"];
  const allMns=indicators.map(k=>safeMin(D.map(d=>d[k]||0)));
  const allMxs=indicators.map(k=>safeMax(D.map(d=>d[k]||0)));
  const radarD=iLabels.map((l,i)=>{
    const obj={subject:l};
    regSumm.forEach(r=>{
      const s=fd.filter(d=>d.rg===r.r);
      const a=s.length?avg(s,indicators[i]):0;
      obj[r.r]=Math.round(nrm(a,allMns[i],allMxs[i])*100);
    });
    return obj;
  });

  return <div>
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:12}}>
      {regSumm.map(r=>(
        <div key={r.r} style={{background:"#fff",borderRadius:10,padding:"14px 16px",border:"1px solid rgba(0,0,0,.07)",boxShadow:"0 2px 8px rgba(0,0,0,.06)"}}>
          <div style={{fontSize:17,fontWeight:700,color:RC[r.r],marginBottom:2}}>{r.r}</div>
          <div style={{fontSize:9.5,color:"#94a3b8",marginBottom:10}}>{r.n} counties · T1:{r.t1} T2:{r.t2} T3:{r.t3}</div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:6}}>
            {[["Poverty",r.pov.toFixed(1)+"%"],["Income","$"+(r.inc/1000).toFixed(0)+"k"],["YPLL",Math.round(r.yp).toLocaleString()],["Dep.Idx",r.di.toFixed(1)]].map(([l,v])=>(
              <div key={l}>
                <div style={{fontSize:15,fontWeight:600,color:"#1e293b"}}>{v}</div>
                <div style={{fontSize:9,color:"#94a3b8"}}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
    <Card title="Multi-Indicator Regional Radar" sub="Higher value = more deprived (each axis normalized 0–100)">
      <RadarChart width={600} height={290} data={radarD} margin={{top:16,right:36,bottom:16,left:36}}>
        <PolarGrid stroke="rgba(0,0,0,.07)"/>
        <PolarAngleAxis dataKey="subject" tick={{fontSize:11,fill:"#64748b"}}/>
        <PolarRadiusAxis tick={{fontSize:8,fill:"#94a3b8"}} domain={[0,100]}/>
        {regSumm.map(r=>(
          <Radar key={r.r} name={r.r} dataKey={r.r} stroke={RC[r.r]} fill={RC[r.r]} fillOpacity={0.12}/>
        ))}
        <Legend iconSize={9} wrapperStyle={{fontSize:10}}/>
        <Tooltip contentStyle={{fontSize:10}}/>
      </RadarChart>
    </Card>
  </div>;
}

/* ═══ PROFILE ════════════════════════════════════════════════════ */
function Profile({prof,setProf}){
  const d=D.find(x=>x.c===prof);
  if(!d)return <div style={{color:"#94a3b8",padding:20}}>Select a county above.</div>;

  function rankOf(k,desc=true){
    const s=[...D].filter(x=>x[k]!=null&&isFinite(x[k])).sort((a,b)=>desc?b[k]-a[k]:a[k]-b[k]);
    const i=s.findIndex(x=>x.c===prof);
    return i>=0?i+1:"—";
  }

  function PRow({label,k,goodHigh,fmtFn}){
    const v=d[k];
    const r=rng(D,k);
    const t=v!=null&&isFinite(v)?nrm(v,r.mn,r.mx):0;
    const bt=goodHigh?t:1-t;
    const disp=fmtFn?fmtFn(v):v==null?"No data":v.toFixed(1);
    return <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"5px 0",borderBottom:"1px solid #f8fafc"}}>
      <span style={{fontSize:11,color:"#64748b"}}>{label}</span>
      <div style={{display:"flex",alignItems:"center",gap:7}}>
        {v!=null&&isFinite(v)&&<div style={{width:46,height:4,background:"#f1f5f9",borderRadius:2,overflow:"hidden"}}><div style={{height:"100%",width:(bt*100)+"%",background:heat(1-bt),borderRadius:2}}/></div>}
        <span style={{fontFamily:"monospace",fontSize:11.5,fontWeight:500,color:"#0f172a"}}>{disp}</span>
      </div>
    </div>;
  }

  const dC=d.di>65?"#c44b2b":d.di>40?"#c78a1a":"#1a6b5a";
  const sorted=[...D].sort((a,b)=>a.c.localeCompare(b.c));

  return <div>
    <div style={{marginBottom:12}}>
      <select value={prof} onChange={e=>setProf(e.target.value)} style={{padding:"6px 10px",fontFamily:"sans-serif",fontSize:12,background:"#fff",border:"1px solid #e2e8f0",borderRadius:6,color:"#1e293b",minWidth:200,cursor:"pointer"}}>
        {sorted.map(c=><option key={c.c} value={c.c}>{c.c} (T{c.t})</option>)}
      </select>
    </div>
    <div style={{background:"#1e293b",borderRadius:10,padding:"18px 20px",marginBottom:12,display:"flex",alignItems:"center",gap:20,flexWrap:"wrap"}}>
      <div style={{flex:1}}>
        <div style={{fontSize:26,fontWeight:700,color:"#fff"}}>{d.c} County</div>
        <div style={{fontSize:11,color:"rgba(255,255,255,.5)",marginTop:2}}>{d.rg} Region</div>
        <div style={{marginTop:8,display:"flex",gap:14,flexWrap:"wrap"}}>
          {[["Dep.Rank","#"+rankOf("di")],["Poverty Rank","#"+rankOf("pov")],["Income Rank","#"+rankOf("inc",false)],["Population",(d.pop||0).toLocaleString()]].map(([k,v])=>(
            <div key={k} style={{color:"rgba(255,255,255,.5)",fontSize:10}}>{k}: <strong style={{color:"#fff"}}>{v}</strong></div>
          ))}
        </div>
      </div>
      <div style={{textAlign:"center"}}>
        <div style={{padding:"5px 13px",borderRadius:16,fontSize:12,fontWeight:600,fontFamily:"monospace",...{1:{background:"#fee2e2",color:"#b91c1c"},2:{background:"#fef3c7",color:"#92400e"},3:{background:"#d1fae5",color:"#065f46"}}[d.t]}}>Tier {d.t}</div>
        <div style={{marginTop:10}}>
          <div style={{fontSize:8,color:"rgba(255,255,255,.4)",letterSpacing:1.5,textTransform:"uppercase"}}>Deprivation Index</div>
          <div style={{fontSize:42,fontWeight:700,color:dC,lineHeight:1}}>{(d.di||0).toFixed(1)}</div>
        </div>
      </div>
    </div>
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
      <Card title="Health">
        <PRow label="YPLL" k="yp" fmtFn={v=>v==null?"—":Math.round(v).toLocaleString()}/>
        <PRow label="Obesity %" k="ob" fmtFn={v=>v==null?"—":v.toFixed(1)+"%"}/>
        <PRow label="Depression /100K" k="dep" fmtFn={v=>v==null?"—":v.toFixed(1)}/>
        <PRow label="Toothless %" k="tl" fmtFn={v=>v==null?"—":v.toFixed(1)+"%"}/>
        <PRow label="Violent Crime" k="vc" fmtFn={v=>v==null?"—":v.toFixed(0)}/>
      </Card>
      <Card title="Socioeconomic">
        <PRow label="Poverty %" k="pov" fmtFn={v=>v==null?"—":v.toFixed(1)+"%"}/>
        <PRow label="Median Income" k="inc" goodHigh fmtFn={v=>v==null?"—":"$"+Math.round(v).toLocaleString()}/>
        <PRow label="Unemployment %" k="un" fmtFn={v=>v==null?"—":v.toFixed(1)+"%"}/>
        <PRow label="HS Attainment %" k="hs" goodHigh fmtFn={v=>v==null?"—":v.toFixed(1)+"%"}/>
      </Card>
      <Card title="Access & Environment">
        <PRow label="No Internet %" k="ni" fmtFn={v=>v==null?"—":v.toFixed(1)+"%"}/>
        <PRow label="Housing Burden %" k="hb" fmtFn={v=>v==null?"—":v.toFixed(1)+"%"}/>
        <PRow label="CHR Z-Score Rank" k="zr" fmtFn={v=>v==null?"—":"#"+v+" / 100"}/>
        <PRow label="DCR Rank" k="dcr" fmtFn={v=>v==null?"—":"#"+v+" / 100"}/>
      </Card>
      <Card title="Healthcare Ratios">
        <div style={{padding:"5px 0",borderBottom:"1px solid #f8fafc",display:"flex",justifyContent:"space-between"}}><span style={{fontSize:11,color:"#64748b"}}>Mental Health</span><span style={{fontFamily:"monospace",fontSize:11.5,fontWeight:500}}>{d.mh?"1:"+Math.round(d.mh):"No data"}</span></div>
        <div style={{padding:"5px 0",borderBottom:"1px solid #f8fafc",display:"flex",justifyContent:"space-between"}}><span style={{fontSize:11,color:"#64748b"}}>Primary Care</span><span style={{fontFamily:"monospace",fontSize:11.5,fontWeight:500}}>{d.pc?"1:"+Math.round(d.pc):"No data"}</span></div>
        <div style={{padding:"5px 0",display:"flex",justifyContent:"space-between"}}><span style={{fontSize:11,color:"#64748b"}}>Dentist</span><span style={{fontFamily:"monospace",fontSize:11.5,fontWeight:500}}>{d.den?"1:"+Math.round(d.den):"No data"}</span></div>
      </Card>
    </div>
  </div>;
}

/* ═══ MAP TAB ════════════════════════════════════════════════════ */
function MapTab({goProf}){
  const [mapKey, setMapKey] = useState("di");
  const [hovered, setHovered] = useState(null);
  const [tooltipPos, setTooltipPos] = useState({x:0,y:0});

  const MAP_METRICS = [
    {k:"di",  l:"Deprivation Index"},
    {k:"pov", l:"Poverty Rate %"},
    {k:"yp",  l:"YPLL"},
    {k:"inc", l:"Median Income"},
    {k:"un",  l:"Unemployment %"},
    {k:"ob",  l:"Obesity %"},
    {k:"t",   l:"Tier"},
  ];

  // Map dimensions
  const W = 740, H = 360;
  const PAD = 24;

  // NC bounding box with slight padding
  const LAT_MIN = 33.75, LAT_MAX = 36.65;
  const LNG_MIN = -84.35, LNG_MAX = -75.45;

  // Project lat/lng to SVG x/y
  function proj(lat, lng) {
    const x = PAD + ((lng - LNG_MIN) / (LNG_MAX - LNG_MIN)) * (W - PAD*2);
    // Flip lat (higher lat = lower y)
    const y = PAD + ((LAT_MAX - lat) / (LAT_MAX - LAT_MIN)) * (H - PAD*2);
    return {x, y};
  }

  // Color scale
  const isGoodHigh = mapKey === "inc" || mapKey === "hs";
  const isTier = mapKey === "t";

  const vals = isTier ? [] : D.map(d => d[mapKey]).filter(v => v != null && isFinite(v));
  const minV = vals.length ? Math.min(...vals) : 0;
  const maxV = vals.length ? Math.max(...vals) : 1;

  function getDotColor(d) {
    if (isTier) return TC[d.t] || "#aaa";
    const v = d[mapKey];
    if (v == null) return "#cbd5e1";
    const t = (v - minV) / (maxV - minV || 1);
    const c = isGoodHigh ? 1 - t : t;
    return heat(c);
  }

  // Dot size by population
  const maxPop = Math.max(...D.map(d => d.pop || 0));
  function dotSize(d) {
    const base = Math.sqrt((d.pop || 1000) / maxPop);
    return 4 + base * 14;
  }

  // Sort: smaller counties on top (rendered last = on top in SVG)
  const sorted = [...D].sort((a, b) => (b.pop || 0) - (a.pop || 0));

  // Format value for tooltip/legend
  function fmtVal(d) {
    const v = d[mapKey];
    if (v == null) return "—";
    if (mapKey === "inc") return "$" + (v/1000).toFixed(0) + "k";
    if (mapKey === "t") return "Tier " + v;
    if (mapKey === "yp") return Math.round(v).toLocaleString();
    return v.toFixed(1) + (["pov","un","ob"].includes(mapKey) ? "%" : "");
  }

  const h = hovered ? D.find(d => d.c === hovered) : null;

  // Legend gradient
  function gradStop(pct) {
    const t = isGoodHigh ? 1 - pct/100 : pct/100;
    return heat(t);
  }

  const fmtMetric = MAP_METRICS.find(m => m.k === mapKey)?.l || mapKey;

  return (
    <div>
      {/* Metric selector */}
      <div style={{display:"flex",gap:6,flexWrap:"wrap",marginBottom:14}}>
        {MAP_METRICS.map(m => (
          <button key={m.k} onClick={() => setMapKey(m.k)} style={{
            padding:"5px 12px", fontSize:11, borderRadius:16,
            border:"1.5px solid",
            borderColor: mapKey===m.k ? "#1e293b" : "#e2e8f0",
            background: mapKey===m.k ? "#1e293b" : "#fff",
            color: mapKey===m.k ? "#fff" : "#64748b",
            cursor:"pointer", fontFamily:"sans-serif"
          }}>{m.l}</button>
        ))}
      </div>

      <div style={{display:"grid", gridTemplateColumns:"1fr 280px", gap:16}}>
        {/* Map SVG */}
        <Card title={"NC County Map — " + fmtMetric} sub="Dot size = population · Hover for details · Click → Profile">
          <div style={{position:"relative"}}>
            <svg width={W} height={H} style={{display:"block", background:"#f8fafc", borderRadius:8, border:"1px solid #e2e8f0"}}>
              {/* State outline box hint */}
              <rect x={PAD} y={PAD} width={W-PAD*2} height={H-PAD*2} fill="none" stroke="#e2e8f0" strokeWidth={1} strokeDasharray="4,4"/>

              {/* Dots */}
              {sorted.map(d => {
                const {x, y} = proj(d.lat, d.lng);
                const r = dotSize(d);
                const color = getDotColor(d);
                const isHov = hovered === d.c;
                return (
                  <g key={d.c}>
                    <circle
                      cx={x} cy={y} r={isHov ? r+3 : r}
                      fill={color} fillOpacity={isHov ? 1 : 0.82}
                      stroke={isHov ? "#1e293b" : "rgba(255,255,255,0.6)"}
                      strokeWidth={isHov ? 2 : 0.8}
                      style={{cursor:"pointer", transition:"r 0.1s"}}
                      onMouseEnter={e => { setHovered(d.c); setTooltipPos({x: e.clientX, y: e.clientY}); }}
                      onMouseMove={e => setTooltipPos({x: e.clientX, y: e.clientY})}
                      onMouseLeave={() => setHovered(null)}
                      onClick={() => goProf(d.c)}
                    />
                    {/* Label for big counties */}
                    {d.pop > 200000 && (
                      <text x={x} y={y} textAnchor="middle" dy=".35em"
                        style={{fontSize:6.5, fill:"rgba(0,0,0,0.7)", pointerEvents:"none", fontFamily:"sans-serif", fontWeight:600}}>
                        {d.c.split(" ")[0]}
                      </text>
                    )}
                  </g>
                );
              })}

              {/* Compass / scale hint */}
              <text x={W-PAD-2} y={H-8} textAnchor="end" style={{fontSize:8, fill:"#94a3b8", fontFamily:"monospace"}}>NC · 100 counties</text>
              <text x={PAD+2} y={H-8} textAnchor="start" style={{fontSize:8, fill:"#94a3b8", fontFamily:"monospace"}}>W ←</text>
              <text x={W/2} y={PAD+10} textAnchor="middle" style={{fontSize:8, fill:"#94a3b8", fontFamily:"monospace"}}>N ↑</text>
            </svg>

            {/* Tooltip */}
            {hovered && h && (
              <div style={{
                position:"fixed", left: tooltipPos.x+14, top: tooltipPos.y-10,
                background:"#1e293b", color:"#fff", padding:"8px 12px", borderRadius:7,
                fontSize:11, pointerEvents:"none", zIndex:9999, boxShadow:"0 4px 14px rgba(0,0,0,.25)",
                minWidth:150
              }}>
                <div style={{fontWeight:700, fontSize:13, marginBottom:4}}>{h.c} County</div>
                <div style={{color:"rgba(255,255,255,.55)", marginBottom:2}}>{h.rg} · Tier {h.t}</div>
                <div style={{display:"flex",justifyContent:"space-between",gap:12,marginTop:4}}>
                  <span style={{color:"rgba(255,255,255,.6)"}}>Dep. Index</span>
                  <span style={{fontFamily:"monospace",fontWeight:500}}>{h.di?.toFixed(1)}</span>
                </div>
                <div style={{display:"flex",justifyContent:"space-between",gap:12}}>
                  <span style={{color:"rgba(255,255,255,.6)"}}>Poverty</span>
                  <span style={{fontFamily:"monospace",fontWeight:500}}>{h.pov?.toFixed(1)}%</span>
                </div>
                <div style={{display:"flex",justifyContent:"space-between",gap:12}}>
                  <span style={{color:"rgba(255,255,255,.6)"}}>{fmtMetric}</span>
                  <span style={{fontFamily:"monospace",fontWeight:500,color:"#fbbf24"}}>{fmtVal(h)}</span>
                </div>
                <div style={{display:"flex",justifyContent:"space-between",gap:12}}>
                  <span style={{color:"rgba(255,255,255,.6)"}}>Population</span>
                  <span style={{fontFamily:"monospace",fontWeight:500}}>{(h.pop||0).toLocaleString()}</span>
                </div>
              </div>
            )}
          </div>

          {/* Color scale */}
          {!isTier && (
            <div style={{marginTop:10,display:"flex",alignItems:"center",gap:10}}>
              <span style={{fontSize:10,color:"#94a3b8",width:32,textAlign:"right"}}>
                {mapKey==="inc" ? "$"+Math.round(minV/1000)+"k" : minV.toFixed(1)}
              </span>
              <div style={{
                flex:1, height:10, borderRadius:5,
                background:`linear-gradient(to right, ${gradStop(0)}, ${gradStop(25)}, ${gradStop(50)}, ${gradStop(75)}, ${gradStop(100)})`
              }}/>
              <span style={{fontSize:10,color:"#94a3b8",width:32}}>
                {mapKey==="inc" ? "$"+Math.round(maxV/1000)+"k" : maxV.toFixed(1)}
              </span>
            </div>
          )}
          {isTier && (
            <div style={{marginTop:10,display:"flex",gap:14}}>
              {[[1,"Tier 1 – Most Distressed"],[2,"Tier 2 – Moderate"],[3,"Tier 3 – Least Distressed"]].map(([t,l])=>(
                <div key={t} style={{display:"flex",alignItems:"center",gap:5,fontSize:10,color:"#64748b"}}>
                  <div style={{width:10,height:10,borderRadius:"50%",background:TC[t]}}/>
                  {l}
                </div>
              ))}
            </div>
          )}
        </Card>

        {/* Side panel: top/bottom counties */}
        <div>
          <Card title={"Top 10 – " + fmtMetric} sub="Highest value counties">
            {[...D].sort((a,b) => {
              if(isTier) return a.t - b.t;
              return (b[mapKey]||0) - (a[mapKey]||0);
            }).slice(0,10).map((d,i) => (
              <div key={d.c} onClick={() => goProf(d.c)}
                style={{display:"flex",alignItems:"center",gap:7,marginBottom:5,cursor:"pointer",padding:"2px 4px",borderRadius:4}}
                onMouseEnter={e=>e.currentTarget.style.background="#f1f5f9"}
                onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
                <div style={{width:10,height:10,borderRadius:"50%",background:getDotColor(d),flexShrink:0,border:"1px solid rgba(0,0,0,.1)"}}/>
                <div style={{flex:1,fontSize:11,fontWeight:500,color:"#1e293b"}}>{d.c}</div>
                <span style={{fontFamily:"monospace",fontSize:10,color:"#64748b"}}>{fmtVal(d)}</span>
              </div>
            ))}
          </Card>
          <Card title={"Bottom 10 – " + fmtMetric} sub="Lowest value counties">
            {[...D].sort((a,b) => {
              if(isTier) return b.t - a.t;
              return (a[mapKey]||0) - (b[mapKey]||0);
            }).slice(0,10).map((d,i) => (
              <div key={d.c} onClick={() => goProf(d.c)}
                style={{display:"flex",alignItems:"center",gap:7,marginBottom:5,cursor:"pointer",padding:"2px 4px",borderRadius:4}}
                onMouseEnter={e=>e.currentTarget.style.background="#f1f5f9"}
                onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
                <div style={{width:10,height:10,borderRadius:"50%",background:getDotColor(d),flexShrink:0,border:"1px solid rgba(0,0,0,.1)"}}/>
                <div style={{flex:1,fontSize:11,fontWeight:500,color:"#1e293b"}}>{d.c}</div>
                <span style={{fontFamily:"monospace",fontSize:10,color:"#64748b"}}>{fmtVal(d)}</span>
              </div>
            ))}
          </Card>
        </div>
      </div>
    </div>
  );
}
