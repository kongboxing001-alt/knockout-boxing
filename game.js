'use strict';
(() => {
// poses.js
// Poses and punch distances, exported from the choreography kit of the videos.
const POSES = {"poses":{"GU":[0.0,0.0,0.0,0.0,1.065,48.0,0.0,0.34,1.47,-0.09,0.4,0.9,0.05,-0.1,0.0,-1.0,1.08,0.19,1.41,0.17,0.27,0.95,-0.1,0.0,0.0,1.0,1.08,0.02,0.0,0.0,-3.0,30.0,1.0,0.0,0.25,0.135,-0.11,-0.29,0.145,0.15,0.0,-0.55,-0.8,0.0,0.0,0.0,0.0],"SLIP":[0.0,0.0,0.0,0.0,1.065,70.0,0.03,0.34,1.47,-0.09,0.4,0.9,0.05,-0.1,0.0,-1.0,1.08,0.19,1.41,0.17,0.27,0.95,-0.1,0.0,0.0,1.0,1.08,-0.03,-0.02,0.02,-3.0,30.0,1.0,0.0,0.25,0.135,-0.11,-0.29,0.145,0.15,0.0,-0.55,-0.8,0.0,0.0,0.0,0.0],"BLK":[0.0,0.0,0.0,0.0,1.065,40.0,-0.03,0.27,1.54,0.0,0.4,0.9,0.05,-0.1,0.0,-1.0,1.08,0.23,1.47,0.15,0.27,0.95,-0.1,0.0,0.0,1.0,1.08,0.02,0.0,0.0,-3.0,30.0,1.0,0.0,0.25,0.135,-0.11,-0.29,0.145,0.15,0.0,-0.55,-0.8,0.0,0.0,0.0,0.0],"LOADR":[0.0,0.0,0.0,0.0,1.065,58.0,-0.02,0.34,1.47,-0.09,0.4,0.9,0.05,-0.1,0.0,-1.0,1.08,0.19,1.41,0.17,0.27,0.95,-0.1,0.0,0.0,1.0,1.08,0.02,0.0,0.0,-3.0,30.0,1.0,0.0,0.25,0.135,-0.11,-0.29,0.145,0.15,0.0,-0.55,-0.8,0.0,0.0,0.0,0.0],"JAB":[0.0,0.0,0.0,0.0,1.065,76.0,0.06,0.805,1.515,-0.03,1.0,0.2,0.04,0.0,1.0,0.0,1.08,0.19,1.41,0.17,0.27,0.95,-0.1,0.0,0.0,1.0,1.08,0.02,0.0,0.0,-3.0,30.0,1.0,0.0,0.25,0.135,-0.11,-0.29,0.145,0.15,0.0,-0.55,-0.8,0.0,0.0,0.0,0.0],"CROSS":[0.0,0.0,0.0,-7.0,1.065,-8.0,0.13,0.18,1.45,-0.24,0.4,0.9,0.05,-0.1,0.0,-1.0,1.08,0.668,1.525,0.035,1.0,0.2,-0.33,0.0,1.0,0.1,1.08,0.02,0.0,0.0,-3.0,30.0,1.0,0.0,0.25,0.135,-0.11,-0.31,0.18,0.15,0.0,-0.55,-0.8,1.0,0.0,0.0,0.0],"LHW":[0.0,0.0,0.0,0.0,1.065,16.0,-0.03,0.24,1.48,-0.34,0.6,0.7,-0.2,-0.1,0.0,-1.0,1.08,0.19,1.41,0.17,0.27,0.95,-0.1,0.0,0.0,1.0,1.08,0.02,0.0,0.0,-3.0,30.0,1.0,0.0,0.25,0.135,-0.11,-0.29,0.145,0.15,0.0,-0.55,-0.8,0.0,0.0,0.55,0.0],"HOOK":[0.0,0.0,0.0,0.0,1.065,62.0,0.03,0.585,1.52,-0.13,0.7,0.05,0.71,0.0,1.0,0.0,1.08,0.19,1.41,0.17,0.27,0.95,-0.1,0.0,0.0,1.0,1.08,0.02,0.0,0.0,-3.0,30.0,1.0,0.0,0.25,0.135,-0.11,-0.29,0.145,0.15,0.0,-0.55,-0.8,0.0,0.8,1.0,0.0],"HOOKF":[0.0,0.0,0.0,0.0,1.065,100.0,0.03,0.535,1.53,0.17,0.1,0.05,0.99,0.0,1.0,0.0,1.08,0.19,1.41,0.17,0.27,0.95,-0.1,0.0,0.0,1.0,1.08,0.02,0.0,0.0,-3.0,30.0,1.0,0.0,0.25,0.135,-0.11,-0.29,0.145,0.15,0.0,-0.55,-0.8,0.0,1.1,1.0,0.0],"RHW":[0.0,0.0,0.0,0.0,1.065,78.0,-0.03,0.34,1.47,-0.09,0.4,0.9,0.05,-0.1,0.0,-1.0,1.08,0.02,1.44,0.32,0.5,0.8,-0.1,0.0,0.0,1.0,1.08,0.02,0.0,0.0,-3.0,30.0,1.0,0.0,0.25,0.135,-0.11,-0.29,0.145,0.15,0.0,-0.55,-0.8,0.0,0.0,0.0,0.5],"RHK":[0.0,0.0,0.0,-3.0,1.065,8.0,0.06,0.18,1.46,-0.24,0.4,0.9,0.05,-0.1,0.0,-1.0,1.08,0.545,1.52,0.16,0.74,0.05,-0.67,0.0,1.0,0.0,1.08,0.02,0.0,0.0,-3.0,30.0,1.0,0.0,0.25,0.135,-0.11,-0.29,0.145,0.15,0.0,-0.55,-0.8,1.0,0.0,0.0,1.0],"RHF":[0.0,0.0,0.0,-3.0,1.065,-28.0,0.06,0.18,1.46,-0.24,0.4,0.9,0.05,-0.1,0.0,-1.0,1.08,0.49,1.53,-0.12,0.15,0.05,-0.99,0.0,1.0,0.0,1.08,0.02,0.0,0.0,-3.0,30.0,1.0,0.0,0.25,0.135,-0.11,-0.29,0.145,0.15,0.0,-0.55,-0.8,1.0,0.0,0.0,1.0],"LUW":[0.0,0.0,0.0,0.0,1.065,22.0,0.02,0.24,1.12,-0.24,0.5,0.75,0.1,-0.6,0.2,-0.6,1.08,0.19,1.41,0.17,0.27,0.95,-0.1,0.0,0.0,1.0,1.08,0.02,0.0,0.0,-3.0,30.0,1.0,0.0,0.25,0.135,-0.11,-0.29,0.145,0.15,0.0,-0.55,-0.8,0.0,0.0,0.0,0.0],"LUP":[0.0,0.0,0.0,0.0,1.065,74.0,0.06,0.53,1.385,-0.05,0.3,0.9,0.3,-1.0,0.2,0.0,1.08,0.19,1.41,0.17,0.27,0.95,-0.1,0.0,0.0,1.0,1.08,0.02,0.0,0.0,4.0,30.0,1.0,0.0,0.25,0.135,-0.11,-0.29,0.145,0.15,0.0,-0.55,-0.8,0.0,0.6,0.0,0.0],"LUF":[0.0,0.0,0.0,0.0,1.065,92.0,0.06,0.55,1.66,-0.02,0.12,0.98,0.16,-1.0,0.2,0.0,1.08,0.19,1.41,0.17,0.27,0.95,-0.1,0.0,0.0,1.0,1.08,0.02,0.0,0.0,10.0,30.0,1.0,0.0,0.25,0.135,-0.11,-0.29,0.145,0.15,0.0,-0.55,-0.8,0.0,0.6,0.0,0.0],"UPW":[0.0,0.0,0.0,-4.0,1.065,74.0,0.02,0.34,1.47,-0.09,0.4,0.9,0.05,-0.1,0.0,-1.0,1.08,0.06,1.1,0.3,0.5,0.75,-0.1,0.4,-0.2,0.8,1.08,0.02,0.0,0.0,-3.0,30.0,1.0,0.0,0.25,0.135,-0.11,-0.29,0.145,0.15,0.0,-0.55,-0.8,0.0,0.0,0.0,0.0],"UPC":[0.0,0.0,0.0,0.0,1.065,-6.0,0.09,0.16,1.42,-0.24,0.4,0.9,0.05,-0.1,0.0,-1.0,1.08,0.4,1.385,0.06,0.24,0.92,-0.3,0.8,0.0,0.6,1.08,0.02,0.0,0.0,8.0,30.0,1.0,0.0,0.25,0.135,-0.11,-0.29,0.21,0.15,0.0,-0.55,-0.8,1.0,0.0,0.0,0.0],"UPF":[0.0,0.0,0.0,0.0,1.065,-20.0,0.09,0.16,1.42,-0.24,0.4,0.9,0.05,-0.1,0.0,-1.0,1.08,0.42,1.7,0.02,0.12,0.98,-0.12,0.8,0.0,0.6,1.08,0.02,0.0,0.0,14.0,30.0,1.0,0.0,0.25,0.135,-0.11,-0.29,0.21,0.15,0.0,-0.55,-0.8,1.0,0.0,0.0,0.0],"BODY":[0.0,0.0,0.0,-6.0,1.065,0.0,0.1,0.34,1.47,-0.09,0.4,0.9,0.05,-0.1,0.0,-1.0,1.08,0.575,1.185,0.055,1.0,-0.45,-0.33,0.0,1.0,0.0,1.08,0.02,0.0,0.0,-3.0,30.0,1.0,0.0,0.25,0.135,-0.11,-0.31,0.17,0.15,0.0,-0.55,-0.8,1.0,0.0,0.0,0.0],"OPEN":[0.0,0.0,0.0,0.0,1.065,48.0,0.0,0.33,1.36,-0.17,0.4,0.9,0.05,-0.1,0.0,-1.0,1.08,0.24,1.24,0.22,0.6,0.8,-0.1,0.0,0.0,1.0,1.08,0.02,0.0,0.0,-3.0,30.0,1.0,0.0,0.25,0.135,-0.11,-0.29,0.145,0.15,0.0,-0.55,-0.8,0.0,0.0,0.0,0.0],"OPENL":[0.0,0.0,0.0,0.0,1.065,48.0,0.0,0.37,1.22,-0.2,0.7,0.7,0.0,-0.1,0.0,-1.0,1.08,0.22,1.36,0.19,0.27,0.95,-0.1,0.0,0.0,1.0,1.08,0.02,0.0,0.0,-3.0,30.0,1.0,0.0,0.25,0.135,-0.11,-0.29,0.145,0.15,0.0,-0.55,-0.8,0.0,0.0,0.0,0.0],"PULL":[0.0,0.0,0.0,9.0,1.065,60.0,-0.17,0.34,1.47,-0.09,0.4,0.9,0.05,-0.1,0.0,-1.0,1.08,0.19,1.41,0.17,0.27,0.95,-0.1,0.0,0.0,1.0,1.08,-0.05,0.0,0.0,-10.0,30.0,1.0,0.0,0.25,0.135,-0.11,-0.29,0.145,0.15,0.0,-0.55,-0.8,0.0,0.0,0.0,0.0],"DUCK":[0.0,0.0,0.0,-10.0,1.065,48.0,0.05,0.32,1.45,-0.1,0.4,0.9,0.05,-0.1,0.0,-1.0,1.08,0.24,1.42,0.16,0.27,0.95,-0.1,0.0,0.0,1.0,1.08,0.02,0.0,0.0,6.0,30.0,1.0,0.0,0.25,0.135,-0.11,-0.29,0.145,0.15,0.0,-0.55,-0.8,0.0,0.0,0.0,0.0],"HBL":[0.0,0.0,0.0,0.0,1.065,52.0,0.0,0.085,1.585,-0.185,0.16,1.0,0.03,-0.9,0.1,-0.3,1.08,0.19,1.41,0.17,0.27,0.95,-0.1,0.0,0.0,1.0,1.08,-0.01,-0.02,0.02,-8.0,30.0,1.0,0.0,0.25,0.135,-0.11,-0.29,0.145,0.15,0.0,-0.55,-0.8,0.0,0.0,0.0,0.0],"HBR":[0.0,0.0,0.0,0.0,1.065,36.0,0.0,0.34,1.47,-0.09,0.4,0.9,0.05,-0.1,0.0,-1.0,1.08,0.06,1.585,0.185,0.16,1.0,-0.03,-0.9,0.1,0.3,1.08,-0.01,-0.02,-0.02,-8.0,30.0,1.0,0.0,0.25,0.135,-0.11,-0.29,0.145,0.15,0.0,-0.55,-0.8,0.0,0.0,0.0,0.0],"PARL":[0.0,0.0,0.0,0.0,1.065,60.0,0.0,0.4,1.535,0.0,0.55,0.8,0.3,-0.1,0.0,-1.0,1.08,0.19,1.41,0.17,0.27,0.95,-0.1,0.0,0.0,1.0,1.08,-0.02,-0.02,-0.05,-3.0,30.0,1.0,0.0,0.25,0.135,-0.11,-0.29,0.145,0.15,0.0,-0.55,-0.8,0.0,0.0,0.0,0.0],"PARR":[0.0,0.0,0.0,0.0,1.065,30.0,0.0,0.34,1.47,-0.09,0.4,0.9,0.05,-0.1,0.0,-1.0,1.08,0.36,1.535,0.0,0.55,0.8,-0.3,0.0,0.0,1.0,1.08,-0.02,-0.02,0.05,-3.0,30.0,1.0,0.0,0.25,0.135,-0.11,-0.29,0.145,0.15,0.0,-0.55,-0.8,0.0,0.0,0.0,0.0],"ROLL":[0.0,0.0,0.0,-9.0,1.065,48.0,0.06,0.3,1.47,-0.11,0.4,0.9,0.05,-0.1,0.0,-1.0,1.08,0.22,1.44,0.15,0.27,0.95,-0.1,0.0,0.0,1.0,1.08,0.02,0.0,0.0,4.0,30.0,1.0,0.0,0.25,0.135,-0.11,-0.29,0.145,0.15,0.0,-0.55,-0.8,0.0,0.0,0.0,0.0],"HURT":[0.0,0.0,0.0,11.0,1.065,30.0,-0.13,0.42,1.4,-0.24,0.8,0.5,-0.2,-0.1,0.0,-1.0,1.08,0.32,1.3,0.34,0.8,0.5,0.2,0.0,0.0,1.0,1.08,-0.09,0.03,0.0,24.0,30.0,0.84,0.0,0.25,0.135,-0.11,-0.29,0.145,0.15,0.0,-0.55,-0.8,0.0,0.0,0.0,0.0],"HU2":[0.0,0.0,0.0,9.0,1.065,30.0,-0.13,0.42,1.4,-0.24,0.8,0.5,-0.2,-0.1,0.0,-1.0,1.08,0.32,1.3,0.34,0.8,0.5,0.2,0.0,0.0,1.0,1.08,-0.09,0.03,0.0,24.0,30.0,0.88,0.0,0.25,0.135,-0.11,-0.29,0.145,0.15,0.0,-0.55,-0.8,0.0,0.0,0.0,0.0],"HSIDE":[0.0,0.0,0.0,6.0,1.065,62.0,-0.13,0.42,1.4,-0.24,0.8,0.5,-0.2,-0.1,0.0,-1.0,1.08,0.32,1.3,0.34,0.8,0.5,0.2,0.0,0.0,1.0,1.08,-0.03,0.0,0.12,6.0,70.0,0.84,0.0,0.25,0.135,-0.11,-0.29,0.145,0.15,0.0,-0.55,-0.8,0.0,0.0,0.0,0.0],"HUP":[0.0,0.0,0.0,12.0,1.065,40.0,-0.13,0.42,1.4,-0.24,0.8,0.5,-0.2,-0.1,0.0,-1.0,1.08,0.32,1.3,0.34,0.8,0.5,0.2,0.0,0.0,1.0,1.08,-0.07,0.07,0.0,42.0,30.0,0.9,0.0,0.25,0.135,-0.11,-0.29,0.145,0.15,0.0,-0.55,-0.8,0.0,0.0,0.0,0.0],"GUT":[0.0,0.0,0.0,-9.0,1.065,40.0,0.12,0.42,1.24,-0.1,0.8,0.3,0.0,-0.1,0.0,-1.0,1.08,0.3,1.12,0.2,0.8,0.2,0.0,0.0,0.0,1.0,1.08,0.07,-0.04,0.0,-18.0,30.0,1.0,0.0,0.25,0.135,-0.11,-0.29,0.145,0.15,0.0,-0.55,-0.8,0.0,0.0,0.0,0.0],"AIR":[0.0,0.0,0.0,0.0,1.065,40.0,-0.1,0.5,1.62,-0.32,1.0,0.4,-0.3,-0.1,0.0,-1.0,1.08,0.42,1.62,0.36,1.0,0.4,0.3,0.0,0.0,1.0,1.08,-0.1,0.05,0.0,34.0,30.0,1.0,0.0,0.38,0.3,-0.14,0.14,0.14,0.17,0.0,-0.55,-0.8,0.0,0.0,0.0,0.0],"LIE":[0.0,0.0,0.0,0.0,1.065,40.0,0.0,0.02,1.62,-0.5,-0.1,0.6,-1.0,-0.1,0.0,-1.0,1.08,0.0,1.58,0.5,-0.1,0.6,1.0,0.0,0.0,1.0,1.08,-0.03,0.02,0.0,10.0,30.0,1.0,0.0,0.05,0.09,-0.17,0.03,0.09,0.19,0.0,-0.55,-0.8,0.0,0.0,0.0,0.0],"WIN":[0.0,0.0,0.0,0.0,1.065,62.0,0.0,0.26,1.2,-0.22,0.8,-0.3,0.0,-0.1,0.0,-1.0,1.08,-0.02,1.98,0.24,0.05,1.0,0.05,0.0,0.0,1.0,1.08,0.02,0.0,0.0,4.0,52.0,1.0,0.0,0.25,0.135,-0.11,-0.29,0.145,0.15,0.0,-0.55,-0.8,0.0,0.0,0.0,0.0],"WINDR":[0.0,0.0,0.0,6.0,1.065,92.0,-0.09,0.34,1.47,-0.09,0.4,0.9,0.05,-0.1,0.0,-1.0,1.08,-0.26,1.46,0.34,0.15,0.9,0.2,0.0,0.2,1.0,1.08,0.02,0.0,0.0,-3.0,30.0,1.0,0.0,0.25,0.135,-0.11,-0.29,0.145,0.15,0.0,-0.55,-0.8,0.0,0.0,0.0,0.0],"LEAN":[0.0,0.0,0.0,-17.0,1.065,-8.0,0.3,0.24,1.08,-0.24,0.4,0.9,0.05,-0.1,0.0,-1.0,1.08,0.8,1.5,0.04,1.0,0.2,-0.33,0.0,1.0,0.1,1.08,0.02,0.0,0.0,-14.0,30.0,1.0,0.0,0.25,0.135,-0.11,-0.31,0.18,0.15,0.0,-0.55,-0.8,0.0,0.0,0.0,0.0],"RLG":[0.0,0.0,0.0,0.0,1.065,48.0,0.0,0.34,1.47,-0.09,0.4,0.9,0.05,-0.1,0.0,-1.0,1.08,0.24,1.17,0.24,0.75,0.65,-0.05,0.0,-0.2,1.0,1.08,0.02,0.0,0.0,-3.0,30.0,1.0,0.0,0.25,0.135,-0.11,-0.29,0.145,0.15,0.0,-0.55,-0.8,0.0,0.0,0.0,0.0],"RLJ":[0.0,0.0,0.0,0.0,1.065,76.0,0.06,0.805,1.515,-0.03,1.0,0.2,0.04,0.0,1.0,0.0,1.08,0.24,1.17,0.24,0.75,0.65,-0.05,0.0,-0.2,1.0,1.08,0.02,0.0,0.0,-3.0,30.0,1.0,0.0,0.25,0.135,-0.11,-0.29,0.145,0.15,0.0,-0.55,-0.8,0.0,0.0,0.0,0.0],"WL":[0.0,0.0,0.0,6.0,1.065,18.0,-0.08,-0.3,1.4,-0.3,0.93,0.35,-0.05,0.0,0.6,-0.8,1.08,0.19,1.41,0.17,0.27,0.95,-0.1,0.0,0.0,1.0,1.08,0.02,0.0,0.0,-3.0,30.0,1.0,0.0,0.25,0.135,-0.11,-0.29,0.145,0.15,0.0,-0.55,-0.8,0.0,0.0,0.0,0.0],"MISS_l0":[0.0,0.0,0.0,-6.0,1.065,88.0,0.13,0.88,1.47,0.02,1.0,0.2,0.04,0.0,1.0,0.0,1.08,0.19,1.41,0.17,0.27,0.95,-0.1,0.0,0.0,1.0,1.08,0.02,0.0,0.0,-6.0,30.0,1.0,0.0,0.25,0.135,-0.11,-0.29,0.145,0.15,0.0,-0.55,-0.8,0.0,0.0,0.0,0.0],"MISS_r0":[0.0,0.0,0.0,-15.0,1.065,-34.0,0.26,0.12,1.36,-0.26,0.5,0.8,-0.1,-0.1,0.0,-1.0,1.08,0.86,1.4,-0.1,1.0,-0.1,-0.45,0.0,1.0,0.1,1.08,0.02,0.0,0.0,-12.0,30.0,1.0,0.0,0.25,0.135,-0.11,-0.31,0.18,0.15,0.0,-0.55,-0.8,1.0,0.0,0.0,0.0],"MISS_l1":[0.0,0.0,0.0,-10.0,1.065,126.0,0.12,0.3,1.44,0.4,-0.55,-0.1,0.82,0.0,1.0,0.0,1.08,0.05,1.38,0.3,0.27,0.95,-0.1,0.0,0.0,1.0,1.08,0.02,0.0,0.0,-10.0,66.0,1.0,0.0,0.25,0.135,-0.11,-0.29,0.145,0.15,0.0,-0.55,-0.8,0.0,1.3,0.8,0.0],"MISS_r1":[0.0,0.0,0.0,-12.0,1.065,-62.0,0.14,0.05,1.36,-0.32,0.4,0.9,0.05,-0.1,0.0,-1.0,1.08,0.24,1.42,-0.42,-0.6,-0.1,-0.8,0.0,1.0,0.0,1.08,0.02,0.0,0.0,-10.0,-6.0,1.0,0.0,0.25,0.135,-0.11,-0.29,0.145,0.15,0.0,-0.55,-0.8,1.0,0.0,0.0,0.8],"REST":[0.0,0.0,0.0,0.0,1.0,0.0,0.0,0.133,1.086,-0.607,0.25,-0.62,-0.74,1.0,0.0,0.0,1.0,0.133,1.086,0.607,0.25,-0.62,0.74,1.0,0.0,0.0,1.0,0.0,0.0,0.0,0.0,0.0,1.0,0.0,0.0,0.135,-0.23,0.0,0.135,0.23,0.0,1.04,-0.4,0.0,0.0,0.0,0.0]},"reach":{"JAB":{"x":1.1906,"z":0,"hand":"l"},"CROSS":{"x":1.0876,"z":0,"hand":"r"},"HOOK":{"x":0.7511,"z":-0.1232,"hand":"l"},"RHK":{"x":0.7562,"z":0.0298,"hand":"r"},"LUP":{"x":0.7299,"z":0,"hand":"l"},"UPC":{"x":0.5879,"z":0,"hand":"r"},"BODY":{"x":0.8965,"z":0,"hand":"r"}}};

// fight.js
// All rules of the fight. Knows nothing about pictures, so whole fights can be played in a test.
const K = { rot: 3, sc: 4, yaw: 5, dx: 6, lw: 7, ld: 10, lu: 13, gl: 16, rw: 17, rd: 20, ru: 23, gr: 26, ho: 27, hp: 30, hy: 31, sq: 32, fl: 34, fr: 37, toe: 40, tl: 41, ty: 42, pv: 43, pl: 44, el: 45, er: 46 };
const pose = n => POSES.poses[n].slice();
const at = (p, x, y = 0, z = 0) => { const q = p.slice(); q[0] = x; q[1] = y; q[2] = z; return q; };
const having = (p, i, v) => { const q = p.slice(); q[i] = v; return q; };
const mixPose = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const EASE = { smooth: t => t * t * (3 - 2 * t), out: t => 1 - (1 - t) ** 3, hard: t => t * t * t, line: t => t };

/// Key positions over time. A new action starts from wherever the body is now.
class Track {
  constructor(p) { this.keys = [[0, p, 'line']]; }
  pose(t) {
    let a = this.keys[0];
    for (let i = 1; i < this.keys.length; i++) { const k = this.keys[i]; if (t <= k[0]) return mixPose(a[1], k[1], EASE[k[2]](Math.max(0, (t - a[0]) / Math.max(k[0] - a[0], 1e-6)))); a = k; }
    return a[1].slice();
  }
  play(t, keys) { this.keys = [[t, this.pose(t), 'line'], ...keys.map(k => [t + k[0], k[1], k[2]])]; }
  shift(x) { for (const k of this.keys) { k[1] = k[1].slice(); k[1][0] += x; } }
}

const REAR = { cross: 1, rearHook: 1, rearUpper: 1 };
const MOVES = {
  jab: { pose: 'JAB', loadY: 0, react: 'HU2', contact: .10, free: .18, end: .32, damage: 5, power: .6 },
  cross: { pose: 'CROSS', load: 'LOADR', loadY: -.02, react: 'HURT', contact: .14, free: .24, end: .40, damage: 8, power: .9 },
  hook: { pose: 'HOOK', load: 'LHW', loadY: -.04, follow: 'HOOKF', react: 'HSIDE', contact: .17, free: .30, end: .46, damage: 10, power: 1.1 },
  rearHook: { pose: 'RHK', load: 'RHW', loadY: -.04, follow: 'RHF', react: 'HSIDE', contact: .19, free: .32, end: .48, damage: 11, power: 1.1 },
  upper: { pose: 'LUP', load: 'LUW', loadY: -.15, follow: 'LUF', react: 'HUP', contact: .21, free: .36, end: .52, damage: 12, power: 1.25 },
  rearUpper: { pose: 'UPC', load: 'UPW', loadY: -.17, follow: 'UPF', react: 'HUP', contact: .22, free: .38, end: .54, damage: 13, power: 1.3 },
};
/// Combinations taught in the Jabbo videos. The last punch hits twice as hard.
const COMBOS = [['1-2-3', ['jab', 'cross', 'hook']], ['1-1-2', ['jab', 'jab', 'cross']], ['1-2-5', ['jab', 'cross', 'upper']], ['3-2', ['hook', 'cross']]];

const BLUE = [.012, .085, .72];
/// There are two boxers only: the player and this one. He comes back after every knockout, a little harder each time.
const HIM = { name: 'BLITZ', size: 1.065, skin: [.12, .135, .18], gear: BLUE };
/// The punches he likes. Another set each time, so that he does not become easy to read.
const STYLES = [[['jab'], ['cross'], ['hook']], [['cross'], ['hook'], ['rearHook']], [['jab', 'cross'], ['jab'], ['hook']], [['cross'], ['jab', 'cross'], ['jab', 'hook']], [['rearHook'], ['cross', 'hook'], ['jab', 'cross', 'hook']]];
/// `who` says which style opens the round; how hard he is depends on n alone.
const BOXERS = STYLES.length;
/// `extra` makes a whole round a little harder: every round has its own.
function opponent(n, who = 0, extra = 0) {
  const patterns = STYLES[(who + n) % 5], level = n + 1; n += extra; const low = Math.max(.5, 1.25 * .955 ** n);
  return { ...HIM, level, hp: 95 + 22 * n, damage: 10 + 2 * n, windup: .30 + .50 * .92 ** n,
    pause: [low, low * 1.5], blocks: .06 + .40 * (1 - .93 ** n), poise: 4, patterns: patterns.map((p, i) => [...p, 'cross', 'hook', 'cross', 'hook'].slice(0, Math.min(4, 1 + Math.floor((n / 2.5 + i) / 3)))) };
}

function dice(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const GAP = 1.24;
const pick = (a, r) => a[Math.min(a.length - 1, Math.floor(r() * a.length))];

class Fight {
  constructor(seed = Math.floor(Math.random() * 2 ** 32), start = 0, who = 0, extra = 0) {
    this.rnd = dice(seed); this.first = start; this.who = who; this.extra = extra; this.foe = opponent(start, who, extra); this.time = 0; this.kos = 0; this.over = false; this.warned = null; this.events = [{ t: 'arrives' }];
    this.teachDuck = false; this.waiting = false; this.waited = 0;
    this.queue = []; this.strike = null; this.nextAttack = 1.1; this.landed = []; this.taken = 0; this.buffered = null; this.counterUntil = -1; this.counterFresh = false;
    this.wantsBlock = false; this.slowLeft = 0; this.slowRate = 1; this.nextFoeAt = null; this.recent = []; this.blockEnds = 0;
    this.player = { hp: 100, full: 100, s: 'ready', track: new Track(at(pose('GU'), -.62)), home: -.62, flying: false };
    this.rival = { hp: this.foe.hp, full: this.foe.hp, s: 'ready', track: new Track(at(this.him('OPEN'), .62)), home: .62, flying: false };
  }
  him(n) { return having(pose(n), K.sc, this.foe.size); }
  get counterOpen() { return this.time < this.counterUntil; }
  say(t, o) { this.events.push({ t, ...o }); }

  // what the player does
  punch(m) {
    const p = this.player, t = this.time; if (this.over || p.s === 'down') return;
    if (this.waiting) this.goOn();
    if (p.s === 'ready' || p.s === 'block' || (p.s === 'punch' && t >= p.free)) return this.begin(m);
    if (p.s === 'duck') { if (t > p.from + .16 && !(this.warned && this.warned.contact <= p.to)) return this.begin(m); this.buffered = [m, t + .6]; return; }   // stay down until his punch has passed
    this.buffered = [m, t + .28];
  }
  goOn() { this.waiting = false; }
  duck() {
    const p = this.player, t = this.time; if (this.over || p.s === 'down') return;
    if (!this.waiting && (p.s === 'stunned' || p.s === 'duck' || (p.s === 'punch' && !p.done && t >= p.contact - .03))) return;
    this.buffered = null; if (this.waiting) this.goOn();
    p.s = 'duck'; p.from = t; p.to = t + .52; const x = p.home, d = pose('DUCK');
    p.track.play(t, [[.09, at(d, x, -.34), 'out'], [.36, at(d, x + .02, -.33), 'line'], [.52, at(pose('GU'), x), 'smooth']]); this.say('whoosh');
  }
  block(on) {
    this.wantsBlock = on; const p = this.player;
    if (on && p.s === 'ready') this.startBlock();
    if (!on && p.s === 'block') { p.s = 'ready'; p.track.play(this.time, [[.14, at(pose('GU'), p.home), 'smooth']]); }
  }
  startBlock() { const p = this.player; if (this.waiting) this.goOn(); p.s = 'block'; p.track.play(this.time, [[.08, at(pose('BLK'), p.home), 'out']]); }
  begin(m) {
    const s = MOVES[m], p = this.player, r = this.rival, t = this.time; if (r.s === 'down' || r.s === 'arriving') return;
    this.buffered = null;
    // does he see it coming? The same punch again and again is easy to read.
    this.recent = [...this.recent, m].slice(-4); let same = 0; for (let i = this.recent.length - 1; i >= 0 && this.recent[i] === m; i--) same++;
    if (r.s === 'ready' && !this.counterOpen && this.rnd() < this.foe.blocks + (same >= 3 ? .35 : 0) + (same >= 4 ? .25 : 0)) {
      const b = this.him('BLK'); r.s = 'block'; this.blockEnds = t + s.contact + .30;
      r.track.play(t, [[Math.max(.05, s.contact - .03), at(b, r.home), 'out'], [s.contact + .24, at(b, r.home), 'line'], [s.contact + .38, at(this.him('OPEN'), r.home), 'smooth']]);
    }
    Object.assign(p, { s: 'punch', contact: t + s.contact, free: t + s.free, end: t + s.end, done: false, move: m });
    const reach = POSES.reach[s.pose], hx = r.home - reach.x - (r.s === 'block' ? .15 : 0), x0 = p.track.pose(t)[0], keys = [];
    if (s.load) keys.push([s.contact * .45, at(pose(s.load), x0 + (hx - x0) * .4, s.loadY), 'smooth']);
    keys.push([s.contact, at(pose(s.pose), hx, 0, reach.z), 'hard']);
    keys.push(s.follow ? [s.contact + .09, at(pose(s.follow), hx + .03, 0, reach.z), 'out'] : [s.contact + .06, at(pose(s.pose), hx + .03, 0, reach.z), 'line']);
    keys.push([s.end, at(pose('GU'), r.home - GAP), 'smooth']); p.track.play(t, keys); p.home = r.home - GAP; this.say('whoosh');
  }

  /// dt is real time. Slow motion and the short stop at a hit happen in here.
  step(dt) {
    let rate = 1; if (this.slowLeft > 0) { this.slowLeft -= dt; rate = this.slowRate; }
    // the first lesson: the punch hangs in the air for a moment, but every control keeps working
    if (this.waiting) { this.waited += dt; rate = .03; if (this.waited > 4) this.goOn(); }
    let left = Math.min(dt, .1) * rate; while (left > 1e-9) { const h = Math.min(left, 1 / 120); left -= h; this.time += h; this.tick(); }
  }
  tick() {
    const p = this.player, t = this.time; if (this.nextFoeAt !== null && t >= this.nextFoeAt) { this.nextFoeAt = null; this.bringNext(); } if (this.over) return;
    this.settle();
    if (p.s === 'punch' && !p.done && t >= p.contact) { p.done = true; this.playerLands(p.move); }
    const r = this.rival;
    if (r.s === 'punch' && !r.done) {
      if (this.teachDuck && !this.waiting && this.lessonFor !== r.contact && r.contact - t < .20 && p.s !== 'duck' && p.s !== 'block') { this.waiting = true; this.waited = 0; this.lessonFor = r.contact; }
      if (t >= r.contact) { r.done = true; this.waiting = false; this.rivalLands(r.move); }
    }
    if (this.over) return;
    if (this.buffered) { const b = this.buffered; this.buffered = null; if (t <= b[1] && !this.waiting) { this.punch(b[0]); if (this.buffered) this.buffered = b; } }
    this.think();
  }
  settle() {
    const p = this.player, r = this.rival, t = this.time;
    if ((p.s === 'punch' && p.done && t >= p.end) || (p.s === 'duck' && t >= p.to)) p.s = 'ready'; else if (p.s === 'stunned' && t >= p.until) { p.s = 'ready'; p.flying = false; }
    if (p.s === 'ready' && this.wantsBlock) this.startBlock();
    if ((r.s === 'punch' && r.done && t >= r.end) || ((r.s === 'stunned' || r.s === 'open') && t >= r.until) || (r.s === 'block' && t >= this.blockEnds)) r.s = 'ready';
    else if (r.s === 'arriving' && t >= r.until) { r.s = 'ready'; this.nextAttack = t + this.foe.pause[0]; this.say('bell'); }
  }
  think() {
    if (this.rival.s !== 'ready' || this.player.s === 'down') return;
    if (this.queue.length) return this.attack(this.queue.shift(), .40, true);
    if (this.time >= this.nextAttack) { const p = pick(this.foe.patterns, this.rnd); this.queue = p.slice(1); this.attack(p[0], this.foe.windup, this.taken >= this.foe.poise); this.taken = 0; }
  }
  attack(m, c, armoured) {
    const s = MOVES[m], reach = POSES.reach[s.pose], r = this.rival, p = this.player, t = this.time, hx = p.home + reach.x, x = r.home;
    this.strike = armoured; this.warned = { move: m, contact: t + c, start: t }; Object.assign(r, { s: 'punch', contact: t + c, end: t + c + .42, done: false, move: m });
    const load = this.him(m === 'jab' ? 'WL' : m === 'cross' ? 'WINDR' : s.load ?? 'LOADR');
    r.track.play(t, [[c * .42, at(load, x + .05, s.loadY), 'smooth'], [c - .13, at(load, x + .08, s.loadY - .02), 'line'], [c, at(this.him(s.pose), hx, 0, reach.z), 'hard'], [c + .10, at(this.him(s.follow ?? s.pose), hx - .03, 0, reach.z), 'out'], [c + .42, at(this.him('OPEN'), p.home + GAP), 'smooth']]);
    r.home = p.home + GAP; const [a, b] = this.foe.pause; this.nextAttack = t + c + .42 + a + (b - a) * this.rnd(); this.say('warn');
  }
  playerLands(m) {
    const s = MOVES[m], r = this.rival, t = this.time; if (r.s === 'down') return;
    if (r.s === 'block') { r.hp = Math.max(1, r.hp - s.damage * .12); this.landed = []; this.say('hit', { mine: true, move: m, power: s.power * .5, blocked: true }); this.freeze(.03); this.nextAttack = Math.min(this.nextAttack, t + .45); return; }
    let dmg = s.damage, power = s.power;
    if (this.counterOpen) { dmg *= 1.6; power *= 1.15; if (this.counterFresh) { this.counterFresh = false; this.say('counter'); } }
    this.landed = [...this.landed.filter(l => t - l[1] < 1), [m, t]]; const row = this.landed.map(l => l[0]);
    const c = COMBOS.find(([, q]) => row.length >= q.length && q.every((v, i) => row[row.length - q.length + i] === v));
    if (c) { dmg *= 2; power = Math.max(power, 1.5); this.landed = []; this.say('combo', { name: c[0] }); }
    r.hp -= dmg; this.taken++; this.say('hit', { mine: true, move: m, power, blocked: false, damage: Math.round(dmg) }); this.freeze(power > 1.4 ? .14 : .05 + .035 * power);
    if (r.hp <= 0) { r.hp = 0; return this.knockOut(power); }
    // a punch that is already on its way is only stopped by a heavy hit
    if (r.s === 'punch' && !r.done && (this.strike || (r.contact - t < this.foe.windup * .45 && power < 1.05))) return;
    this.warned = null; this.waiting = false; this.queue = []; const push = .03 + .05 * power, x = r.home + push, hold = .20 + .08 * power, react = this.him(s.react); r.home = x;
    r.track.play(t, [[.06, at(react, x - push * .5), 'out'], [hold, at(having(react, K.sq, 1), x), 'line'], [hold + .18, at(this.him('OPEN'), x), 'smooth']]); r.s = 'stunned'; r.until = t + hold + .04;
    if (this.taken >= this.foe.poise && !this.counterOpen) {      // enough: he covers up and answers
      r.track.play(t, [[.06, at(react, x - push * .5), 'out'], [.22, at(this.him('BLK'), x), 'out'], [.85, at(this.him('BLK'), x), 'line']]); r.s = 'block'; this.blockEnds = t + .62; this.nextAttack = t + .62;
    } else this.nextAttack = Math.max(this.nextAttack, t + hold + .25);
  }
  rivalLands(m) {
    const s = MOVES[m], reach = POSES.reach[s.pose], p = this.player, r = this.rival, t = this.time; this.warned = null;
    if (p.s === 'duck' && t >= p.from + .04 && t <= p.to) {        // he hits air and falls past: the moment to answer
      this.queue = []; this.teachDuck = false; const x = r.home - GAP + reach.x, miss = this.him('MISS_' + (REAR[m] ? 'r' : 'l') + (m === 'hook' || m === 'rearHook' ? '1' : '0'));
      r.track.play(t, [[.16, at(miss, x - .05, -.03, reach.z), 'out'], [.62, at(miss, x - .03, -.02, reach.z), 'line'], [.95, at(this.him('OPEN'), r.home), 'smooth']]);
      r.s = 'open'; r.until = t + .95; this.counterUntil = t + 1.15; this.counterFresh = true; this.taken = 0; this.nextAttack = t + 1.3; this.slowLeft = .45; this.slowRate = .35; return this.say('dodged');
    }
    if (p.s === 'block') { p.hp = Math.max(1, p.hp - this.foe.damage * .15); p.home -= .05; r.home -= .05; p.track.play(t, [[.07, at(pose('BLK'), p.home), 'out']]); this.say('hit', { mine: false, move: m, power: .5, blocked: true }); return this.freeze(.03); }
    p.hp -= this.foe.damage * (.75 + .35 * s.power); this.landed = []; this.buffered = null; this.say('hit', { mine: false, move: m, power: s.power, blocked: false }); this.freeze(.09);
    if (p.hp <= 0) { p.hp = 0; return this.lose(); }
    const x = p.home -= .07, react = pose(s.react); p.track.play(t, [[.06, at(react, x + .03), 'out'], [.24, at(having(react, K.sq, 1), x), 'line'], [.42, at(pose('GU'), x), 'smooth']]); p.s = 'stunned'; p.until = t + .30;
  }
  freeze(s) { this.slowLeft = s; this.slowRate = .04; }

  // the end of a fight
  fall(get, x, dir, hard) {
    const lie = get('LIE'), air = get('AIR'), hurt = get('HURT'), k = (n, q, rot, d, y, z, e, sq) => { const p = at(having(q, K.rot, rot), x + dir * d, y, z); if (sq) p[K.sq] = sq; return [n / 30, p, e]; };
    return hard ? [k(2, hurt, 14, .02, 0, 0, 'out', .62), k(5, air, 24, .10, .16, 0, 'line', .7), k(14, air, 150, .24, .95, -.1, 'out'), k(21, air, 300, .34, 1, -.2, 'line'), k(30, lie, 446, .42, -.85, -.26, 'hard'), k(35, lie, 443, .46, -.66, -.26, 'out'), k(40, lie, 450, .48, -.87, -.26, 'hard')]
      : [k(2, hurt, 14, .02, 0, 0, 'out', .62), k(6, hurt, 11, .06, 0, 0, 'line'), k(12, lie, 10, .08, 0, 0, 'smooth'), k(24, lie, 90, .32, -.87, 0, 'hard'), k(28, lie, 87, .34, -.78, 0, 'out'), k(32, lie, 90, .35, -.87, 0, 'hard')];
  }
  knockOut(power) {
    const r = this.rival; this.warned = null; this.queue = []; this.waiting = false; r.track.play(this.time, this.fall(n => this.him(n), r.home, 1, power > 1.2 || this.kos % 2 === 1));
    r.s = 'down'; r.flying = true; this.kos++; this.slowLeft = .9; this.slowRate = .28; this.say('knockout'); this.nextFoeAt = this.time + 2.0;
  }
  bringNext() {
    this.foe = opponent(this.first + this.kos, this.who, this.extra); const p = this.player, shift = -.62 - p.home, t = this.time;                 // back to the middle of the gym
    p.home += shift; p.track.shift(shift); p.hp = Math.min(100, p.hp + 25);
    if (p.s !== 'duck') { p.s = 'ready'; p.track.play(t, [[.3, at(pose('GU'), p.home), 'smooth']]); }
    this.rival = { hp: this.foe.hp, full: this.foe.hp, s: 'arriving', until: t + .6, track: new Track(at(this.him('OPEN'), 3)), home: .62, flying: false };
    this.rival.track.play(t, [[.6, at(this.him('OPEN'), .62), 'out']]); this.taken = 0; this.landed = []; this.recent = []; this.counterUntil = -1; this.nextAttack = t + 2; this.say('arrives');
  }
  /// Back on the feet after a knockdown, with half the health. The opponent steps back first.
  getUp() {
    if (!this.over) return; const p = this.player, r = this.rival, t = this.time, x = p.home;
    this.over = false; p.hp = 50; this.slowLeft = 0; this.buffered = null; this.queue = []; this.taken = 0; this.landed = []; this.wantsBlock = false;
    p.track.play(t, [[.45, at(having(pose('LIE'), K.rot, -10), x, -.30), 'smooth'], [.85, at(pose('DUCK'), x, -.20), 'smooth'], [1.15, at(pose('GU'), x), 'smooth']]); p.s = 'stunned'; p.until = t + 1.15;
    r.home = x + GAP; r.track.play(t, [[.5, at(this.him('OPEN'), r.home), 'smooth']]); r.s = 'stunned'; r.until = t + 1.3; this.nextAttack = t + 1.3 + Math.max(1.2, this.foe.pause[1]); this.say('bell');
  }
  lose() {
    const p = this.player, r = this.rival, t = this.time; this.over = true; p.s = 'down'; p.flying = true; this.warned = null; this.waiting = false; this.slowLeft = .8; this.slowRate = .3;
    p.track.play(t, this.fall(pose, p.home, -1, false)); r.track.play(t, [[.4, at(this.him('OPEN'), r.home), 'smooth'], [1, at(this.him('WIN'), r.home), 'smooth']]); this.say('lost');
  }
}

/// How much harder the next round is, 0 to 2 levels, and clearly different from the last one.
function nextExtra(last, r = Math.random) { const x = (last + .6 + r() * .8) % 2; return Math.round(x * 100) / 100; }

/// Plays by itself: for balance tests and for recording.
class Bot {
  constructor(skill, seed = 7) { this.skill = skill; this.rnd = dice(seed); this.wait = .3; this.combo = []; this.seen = -1; this.will = false; }
  play(f, dt) {
    this.wait -= dt; const w = f.warned, k = this.skill;
    if (w) { if (this.seen !== w.contact) { this.seen = w.contact; this.will = this.rnd() < k * Math.min(1, (w.contact - w.start + .05) / .62); }
      if ((this.will || f.waiting) && w.contact - f.time < .24) { f.duck(); this.combo = []; return; } if (this.will && w.contact - f.time < .5) return; }
    if (this.wait > 0) return;
    if (!this.combo.length) { const r = this.rnd(); this.combo = r < .45 * k ? ['jab', 'cross', 'hook'] : r < .7 * k ? ['jab', 'cross', 'upper'] : [pick(Object.keys(MOVES), this.rnd)]; this.wait = f.counterOpen ? 0 : .35 + (1 - k) * .5; }
    else { f.punch(this.combo.shift()); this.wait = .27 + (1 - k) * .15; if (!this.combo.length) this.wait += f.counterOpen ? .05 : .45; }
  }
}

// rig.js
// Turns a pose into bones, with the same arm and leg geometry as the videos. Matrices are column by column.
const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], mul = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const len = a => Math.hypot(a[0], a[1], a[2]), unit = a => mul(a, 1 / Math.max(len(a), 1e-9)), clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const mat = (x, y, z, o) => [x[0], x[1], x[2], 0, y[0], y[1], y[2], 0, z[0], z[1], z[2], 0, o[0], o[1], o[2], 1];
function times(a, b) { const m = new Array(16); for (let c = 0; c < 16; c += 4) for (let r = 0; r < 4; r++) m[c + r] = a[r] * b[c] + a[4 + r] * b[c + 1] + a[8 + r] * b[c + 2] + a[12 + r] * b[c + 3]; return m; }
const point = (m, p) => [0, 1, 2].map(r => m[r] * p[0] + m[4 + r] * p[1] + m[8 + r] * p[2] + m[12 + r]);
const moved = (x, y, z) => mat([1, 0, 0], [0, 1, 0], [0, 0, 1], [x, y, z]), scaled = (x, y, z) => mat([x, 0, 0], [0, y, 0], [0, 0, z], [0, 0, 0]);
function inverse(m) {            // for matrices whose last row is 0 0 0 1
  const a = m.slice(0, 3), b = m.slice(4, 7), c = m.slice(8, 11), o = m.slice(12, 15), d = dot(a, cross(b, c)), r0 = mul(cross(b, c), 1 / d), r1 = mul(cross(c, a), 1 / d), r2 = mul(cross(a, b), 1 / d);
  return [r0[0], r1[0], r2[0], 0, r0[1], r1[1], r2[1], 0, r0[2], r1[2], r2[2], 0, -dot(r0, o), -dot(r1, o), -dot(r2, o), 1];
}
const RAD = Math.PI / 180, UP = [0, 1, 0], v3 = (p, i) => [p[i], p[i + 1], p[i + 2]];
function ik(a, b, l1, l2, pole) {
  const d = sub(b, a), L = Math.max(len(d), 1e-5), max = (l1 + l2) * .997; if (L > max) { l1 *= L / max; l2 *= L / max; }
  const u = mul(d, 1 / L), x = (l1 * l1 - l2 * l2 + L * L) / (2 * L), h = Math.sqrt(Math.max(l1 * l1 - x * x, 0)); return add(add(a, mul(u, x)), mul(unit(sub(pole, mul(u, dot(pole, u)))), h));
}
function bone(o, y, side, stretch) { const Y = unit(y); let X = sub(side, mul(Y, dot(side, Y))); X = len(X) > 1e-4 ? unit(X) : unit(cross(Y, [0, 0, 1])); return mat(X, mul(Y, stretch), cross(X, Y), o); }
const level = (o, x) => mat(x, UP, cross(x, UP), o);
function turn(a, b) { const v = cross(a, b), k = 1 / Math.max(1 + dot(a, b), 1e-4), [x, y, z] = v, c = dot(a, b); return mat([c + x * x * k, z + x * y * k, -y + x * z * k], [-z + x * y * k, c + y * y * k, x + y * z * k], [y + x * z * k, -x + y * z * k, c + z * z * k], [0, 0, 0]); }
/// The wrist stays in line with the forearm, at most five degrees off.
function straight(g, f) { g = unit(g); const an = Math.acos(clamp(dot(f, g), -1, 1)), lim = 5 * RAD; if (an <= lim) return g; if (an > 3.05) return f; const t = lim / an, s = Math.sin(an); return unit(add(mul(f, Math.sin((1 - t) * an) / s), mul(g, Math.sin(t * an) / s))); }

function makeRig(p0, planted, mirrored, rest) {
  const p = p0.slice(), a = p[K.rot] * RAD, c = Math.cos(a), s = Math.sin(a), sc = p[K.sc], root = v3(p, 0);
  if (planted) for (const k of [K.fl, K.fr]) { const x = p[k], y = p[k + 1] - root[1] / sc - 1.10; p[k] = x * c + y * s; p[k + 1] = -x * s + y * c + 1.10; }      // feet stay on the floor when the body leans or crouches
  const yaw = p[K.yaw] * RAD, TF = [Math.cos(yaw), 0, Math.sin(yaw)], TL = [Math.sin(yaw), 0, -Math.cos(yaw)], dx = p[K.dx], h = (45 + (p[K.yaw] - 45) * .75) * RAD, hl = [Math.sin(h) * .11, 0, -Math.cos(h) * .11];
  const bones = new Array(15), gloves = [], fists = [], feet = [], dirs = [];
  bones[0] = level([0, .945, 0], [Math.cos(h), 0, Math.sin(h)]); bones[1] = level([dx, 1.25, 0], TF);
  const HC = [dx + p[K.ho], 1.655 + p[K.ho + 1], p[K.ho + 2]], hp = p[K.hp] * RAD, hy = p[K.hy] * RAD, HZ = [Math.cos(hp) * Math.cos(hy), Math.sin(hp), Math.cos(hp) * Math.sin(hy)], HX = unit(cross(UP, HZ)), HY = cross(HZ, HX), q = p[K.sq];
  bones[2] = mat(HX, HY, HZ, HC); const sq = v => [v[0] * .87 * q, v[1] * .87 / Math.sqrt(q), v[2] * .87]; let head = mat(sq(HX), sq(HY), sq(HZ), HC);
  const toChest = inverse(bones[1]);
  for (let i = 0; i < 2; i++) {
    const L = i === 0, W = v3(p, L ? K.lw : K.rw), S = add([dx, 1.415, 0], mul(TL, L ? .215 : -.215)), k = p[L ? K.el : K.er];
    const E = ik(S, W, .29, .26, add(mul([-.3, -1, L ? -.35 : .45], 1 - k), mul([-.15, .10, L ? -1 : 1], k))), side = sub(mul(add(S, W), .5), E), b = 3 + 3 * i, ES = sub(E, S), WE = sub(W, E);
    // shoulder: swings with the arm but does not twist
    const d1 = unit([0, 1, 2].map(r => toChest[r] * ES[0] + toChest[4 + r] * ES[1] + toChest[8 + r] * ES[2])); dirs.push(d1); const sh = times(bones[1], turn(rest ? rest.dirs[i] : d1, d1)); sh[12] = S[0]; sh[13] = S[1]; sh[14] = S[2]; bones[b] = sh;
    bones[b + 1] = bone(S, ES, side, len(ES) / .29); bones[b + 2] = bone(E, WE, side, len(WE) / .26);
    const Z = straight(v3(p, L ? K.ld : K.rd), unit(WE)), X = unit(cross(v3(p, L ? K.lu : K.ru), Z)), Y = cross(Z, X), g = p[L ? K.gl : K.gr]; gloves.push(mat(mul(X, g), mul(Y, g), mul(Z, g), W)); fists.push(add(W, mul(Z, .12 * g)));
    const H = add([0, .90, 0], mul(hl, L ? 1 : -1)), An = v3(p, L ? K.fl : K.fr), Kn = ik(H, An, .43, .42, L ? [1, .1, .1] : [.8, .1, .6]), front = sub(Kn, mul(add(H, An), .5)), l = 9 + 3 * i, t = L ? .38 + p[K.pl] * .95 : .73 - p[K.pv] * .70;
    bones[l] = bone(H, sub(Kn, H), front, len(sub(Kn, H)) / .43); bones[l + 1] = bone(Kn, sub(An, Kn), front, len(sub(An, Kn)) / .42);
    const toe = unit([.135 * Math.cos(t), (L ? -.005 : -.020) + p[K.toe], .135 * Math.sin(t)]), up = unit(sub(UP, mul(toe, toe[1]))); bones[l + 2] = mat(toe, up, cross(toe, up), An); feet.push(An);
  }
  const hips = [dx * .5, .95, 0]; if (!rest) return { bones, gloves, head, fists, feet, hips, headAt: HC, dirs, inv: bones.map(inverse) };
  // body space -> gym
  let out = times(times(scaled(sc, sc, sc), moved(0, 1.05, 0)), times(mat([c, s, 0], [-s, c, 0], [0, 0, 1], [0, 0, 0]), moved(0, -1.10, 0))); if (mirrored) out = times(scaled(-1, 1, 1), out); out = times(moved(...root), out);
  const o = m => times(out, m), pt = v => point(out, v);
  return { skin: bones.map((m, i) => o(times(m, rest.inv[i]))), gloves: gloves.map(o), head: o(head), fists: fists.map(pt), feet: feet.map(pt), hips: pt(hips), headAt: pt(HC) };
}

// files.js
// Reads the files of the game. In the single-file preview they are already inside the page.
async function bytes(name) {
  const inside = window.JABBO_FILES?.[name]; if (inside) return Uint8Array.from(atob(inside), c => c.charCodeAt(0));
  for (let i = 0; ; i++) { try { const r = await fetch('assets/' + name); if (!r.ok) throw new Error(name + ' ' + r.status); return new Uint8Array(await r.arrayBuffer()); } catch (e) { if (i === 2) throw e; await new Promise(f => setTimeout(f, 300 * (i + 1))); } }
}
async function picture(name) { return createImageBitmap(new Blob([await bytes(name)], { type: 'image/jpeg' })); }

async function unzip(z) { return 'DecompressionStream' in window ? new Uint8Array(await new Response(new Blob([z]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()) : inflate(z.subarray(10)); }
/// For older phones without DecompressionStream.
function inflate(z) {
  let at = 0, bit = 0, out = new Uint8Array(1 << 20), n = 0; const room = k => { if (n + k > out.length) { const o = new Uint8Array(Math.max(out.length * 2, n + k)); o.set(out); out = o; } };
  const bits = k => { let v = 0; for (let i = 0; i < k; i++) { v |= ((z[at] >> bit) & 1) << i; if (++bit === 8) { bit = 0; at++; } } return v; };
  const table = ls => { const count = new Uint16Array(16), next = new Uint16Array(16), sym = []; for (const l of ls) count[l]++; count[0] = 0; for (let i = 1; i < 16; i++) next[i] = next[i - 1] + count[i - 1]; ls.forEach((l, s) => { if (l) sym[next[l]++] = s; }); return { count, sym }; };
  const read = t => { let code = 0, first = 0, i = 0; for (let l = 1; l < 16; l++) { code |= bits(1); const c = t.count[l]; if (code - c < first) return t.sym[i + code - first]; i += c; first = (first + c) << 1; code <<= 1; } throw new Error('damaged file'); };
  const LB = [3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258], LE = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0];
  const DB = [1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577], DE = [0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13];
  for (let last = 0; !last;) {
    last = bits(1); const type = bits(2);
    if (type === 0) { if (bit) { bit = 0; at++; } const k = z[at] | (z[at + 1] << 8); at += 4; room(k); out.set(z.subarray(at, at + k), n); n += k; at += k; continue; }
    let lit, dist;
    if (type === 1) { lit = table(Array.from({ length: 288 }, (_, i) => i < 144 ? 8 : i < 256 ? 9 : i < 280 ? 7 : 8)); dist = table(Array(30).fill(5)); }
    else { const a = bits(5) + 257, b = bits(5) + 1, c = bits(4) + 4, cl = Array(19).fill(0); for (let i = 0; i < c; i++) cl[[16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15][i]] = bits(3);
      const t = table(cl), ls = []; while (ls.length < a + b) { const s = read(t); if (s < 16) ls.push(s); else { const v = s === 16 ? ls[ls.length - 1] : 0, k = s === 16 ? 3 + bits(2) : s === 17 ? 3 + bits(3) : 11 + bits(7); for (let i = 0; i < k; i++) ls.push(v); } } lit = table(ls.slice(0, a)); dist = table(ls.slice(a)); }
    for (;;) { const s = read(lit); if (s === 256) break; if (s < 256) { room(1); out[n++] = s; continue; } const l = LB[s - 257] + bits(LE[s - 257]), d = read(dist), back = DB[d] + bits(DE[d]); room(l); for (let i = 0; i < l; i++, n++) out[n] = out[n - back]; }
  }
  return out.slice(0, n);
}
/// Undoes tools/pack.py.
async function model(name) {
  const raw = await unzip(await bytes(name + '.bin')), v = new DataView(raw.buffer, raw.byteOffset), n = v.getInt32(0, true), m = v.getInt32(4, true), skinned = v.getInt32(8, true) === 1;
  const low = [12, 16, 20].map(o => v.getFloat32(o, true)), size = v.getFloat32(24, true), stride = skinned ? 24 : 16, data = new Uint8Array(n * stride), index = new Uint16Array(m); let o = 28;
  const wide = to => { let s = 0; for (let i = 0; i < n; i++) { s = (s + raw[o + i] + (raw[o + n + i] << 8)) & 65535; data[i * stride + to] = s & 255; data[i * stride + to + 1] = s >> 8; } o += 2 * n; };
  const small = to => { let s = 0; for (let i = 0; i < n; i++) { s = (s + raw[o + i]) & 255; data[i * stride + to] = s; } o += n; };
  wide(0); wide(2); wide(4); small(8); small(9); small(10); small(12); small(13); small(14); small(15); if (skinned) for (let k = 16; k < 24; k++) small(k);
  const t = m / 3, w = k => raw[o + k] + (raw[o + t + k] << 8); let s = 0; for (let i = 0; i < t; i++) { s = (s + w(i)) & 65535; index[i * 3] = s; } o += 2 * t; for (let c = 1; c < 3; c++) { for (let i = 0; i < t; i++) index[i * 3 + c] = index[i * 3] + w(i); o += 2 * t; }
  return { n, m, skinned, low, size, stride, data, index };
}

// stage.js
// The old warehouse gym, the two boxers, camera, sparks and dust. Plain WebGL 2, no engine.
const BLOOD = true;       // false: no blood at all, for a lower age rating
const TONE = `vec3 tm(vec3 a){a=max(a*1.08,0.);a=clamp((a*(2.51*a+.03))/(a*(2.43*a+.59)+.14),0.,1.);return mix(1.055*pow(max(a,1e-5),vec3(1./2.4))-.055,a*12.92,step(a,vec3(.0031308)));}`;
const HEAD = '#version 300 es\nprecision highp float;\n';
const BODY_V = HEAD + `layout(location=0) in vec3 p;layout(location=1) in vec3 n;layout(location=2) in vec4 k;layout(location=3) in uvec4 b;layout(location=4) in vec4 w;
uniform mat4 vp,m,bones[15];uniform mat3 view;uniform vec3 eye,low;uniform float size;uniform bool skinned;out vec3 N,E;out vec4 C;
void main(){mat4 M=skinned?bones[b.x]*w.x+bones[b.y]*w.y+bones[b.z]*w.z+bones[b.w]*w.w:m;vec4 q=M*vec4(p*size+low,1.);N=view*(mat3(M)*n);E=view*(eye-q.xyz);C=k;gl_Position=vp*q;}`;
const BODY_F = HEAD + TONE + `in vec3 N,E;in vec4 C;uniform mat3 view;uniform vec3 skinC,gearC,trimC;uniform float gloss,glow,fade,shade;out vec4 o;
void main(){if(shade>0.){o=vec4(0.,0.,0.,shade);return;}vec3 k=smoothstep(.42,.58,C.xyz),n=normalize(N),e=normalize(E);float ao=C.w,base=max(0.,1.-k.x-k.y-k.z);vec3 al=skinC*base+gearC*k.x+trimC*k.y+vec3(.028,.028,.034)*k.z;
vec3 kl=normalize(view*vec3(-.55,1.,.62)),up=view*vec3(0.,1.,0.);float d=max(dot(n,kl),0.)*mix(.45,1.,ao),f=max(dot(n,e),0.),sp=pow(max(dot(n,normalize(kl+e)),0.),mix(26.,55.,step(.4,gloss)))*gloss*ao;
float L=(d*1.25+(.15+.10*dot(n,up))*ao+.22*f*ao)*.86,r=1.-f,s=abs(n.x),rim=(r*r*(.25+1.1*s*s)*.95+r*r*r*r*.7)*ao;vec3 c=al*L+sp*.8+rim*vec3(.62,.50,.36)*.55;c+=glow*vec3(1.6,.42,.10)*(.35+.9*r);o=vec4(tm(vec3(c.x*1.06,c.y,c.z*.93)*fade),1.);}`;
const FLAT_V = HEAD + `layout(location=0) in vec3 p;layout(location=1) in vec2 t;layout(location=2) in vec4 c;uniform mat4 vp;out vec2 T;out vec4 C;void main(){T=t;C=c;gl_Position=vp*vec4(p,1.);}`;
const FLAT_F = HEAD + TONE + `in vec2 T;in vec4 C;uniform sampler2D map;uniform int kind;out vec4 o;
void main(){float r=length(T-.5)*2.;if(kind==0)o=vec4(tm(texture(map,T).rgb*C.rgb),1.);else if(kind==1)o=C*vec4(1.,1.,1.,r<.35?mix(1.,.4,r/.35):.4*max(0.,1.-(r-.35)/.65));else if(kind==2)o=vec4(0.,0.,0.,C.a*(r<.45?mix(.78,.42,r/.45):.42*max(0.,1.-(r-.45)/.55)));else if(kind==5)o=vec4(tm(C.rgb),C.a*(1.-smoothstep(.8,1.,r)));else if(kind==3){o=texture(map,T)*C;}else o=vec4(tm(C.rgb),1.);}`;

/// Where the player may look from: angle round the ring and height. The last one is through his own eyes.
const VIEWS = [[-1.08, .27], [-2, .46], [0, .10], [-1.08, .27]], EYES = 3;
const TILT = [.42, .46];     // the lamp stands to the left in front: this is how far shadows lean

class Figure {
  constructor(mirrored) { this.mirrored = mirrored; this.last = null; this.sway = [-.5, -.75, 0]; this.glow = [0, 0]; this.flash = 0; this.trim = [.85, .85, .85]; }
  paint(skin, gear, band, rear) { this.skin = skin; this.gear = [gear, rear ?? gear]; this.band = band; }
  show(p, flying, time, dt, rest) {
    p = p.slice(); const ph = this.mirrored ? 2 : 0, dir = this.mirrored ? -1 : 1, v = this.last !== null && dt > 0 ? clamp((p[0] - this.last) / dt / 30 * dir, -.2, .2) : 0; this.last = p[0];
    if (!flying) {
      if (Math.abs(v) > .004) for (const [k, m] of [[K.fl, 1], [K.fr, -1]]) { p[k] += m * clamp(v * 1.7, -.12, .12); p[k + 1] += Math.min(.055, Math.abs(v) * (m * v > 0 ? 1.3 : .7)); }
      p[1] -= .011 * (1 + Math.sin(time * 12 + ph)); p[K.dx] += .006 * Math.sin(time * 8.1 + ph);
    }
    this.rig = makeRig(p, !flying, this.mirrored, rest);
    // ribbons lag behind the head
    const want = unit([-dir * .55 - dir * v * 9, -.75 + .1 * Math.sin(time * 12.9), .10 * Math.sin(time * 9)]); this.sway = add(this.sway, mul(sub(want, this.sway), Math.min(1, dt * 14)));
  }
}

class Stage {
  constructor(canvas) {
    this.canvas = canvas; this.me = new Figure(false); this.foe = new Figure(true); this.me.paint([.24, .24, .26], [.78, .014, .018], [.010, .10, .80], BLUE);
    this.rest = makeRig(pose('REST'), false, false); this.models = {}; this.pictures = {}; this.gpu = {}; this.tex = {}; this.parts = [];
    Object.assign(this, { shake: 0, kick: 0, clock: 0, bagPush: 0, bagAt: -10, burstAt: -10, burst: [0, 0, 0], burstSize: 1, burstTint: [1, 1, 1], side: 0, mid: 0, flashFoe: 0, flashMe: 0, quality: 1, slow: 1 / 60, count: 0, before: 0, settled: false, eye: [0, 1, 4], mode: 0, az: VIEWS[0][0], el: VIEWS[0][1], azNow: VIEWS[0][0], elNow: VIEWS[0][1], own: 0, wide: 0, head: null, vp: null });
    const gl = this.gl = canvas.getContext('webgl2', { antialias: true, alpha: false, stencil: true, powerPreference: 'high-performance' }); if (!gl) throw new Error('WebGL 2 is missing');
    canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); this.lost = true; }); canvas.addEventListener('webglcontextrestored', () => { this.lost = false; this.start(); }); this.start();
  }
  start() {
    const gl = this.gl; this.gpu = {}; this.tex = {};
    const program = (v, f) => { const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); gl.attachShader(p, o); } gl.linkProgram(p); return p; };
    const ready = p => { if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error('shader: ' + gl.getProgramInfoLog(p) + gl.getAttachedShaders(p).map(s => gl.getShaderInfoLog(s)).join()); const u = {}; for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) { const n = gl.getActiveUniform(p, i).name; u[n.replace('[0]', '')] = gl.getUniformLocation(p, n); } return { p, u }; };
    gl.vertexAttribI4ui(3, 0, 0, 0, 0); const a = program(BODY_V, BODY_F), b = program(FLAT_V, FLAT_F); this.body = ready(a); this.flat = ready(b);
    this.quads = gl.createVertexArray(); gl.bindVertexArray(this.quads); this.buffer = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer); for (const [i, n, o] of [[0, 3, 0], [1, 2, 12], [2, 4, 20]]) { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, gl.FLOAT, false, 36, o); }
    this.tex.none = this.upload(null, [14, 11, 10, 255]); this.tex.star = this.upload(star()); for (const n in this.models) this.addModel(n, this.models[n]); for (const n in this.pictures) this.addPicture(n, this.pictures[n]);
  }
  upload(image, colour) {
    const gl = this.gl, t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); if (!image) { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(colour)); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST); return t; }
    const photo = !(image instanceof HTMLCanvasElement); gl.texImage2D(gl.TEXTURE_2D, 0, photo ? gl.SRGB8_ALPHA8 : gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    const x = gl.getExtension('EXT_texture_filter_anisotropic'); if (x && photo) gl.texParameterf(gl.TEXTURE_2D, x.TEXTURE_MAX_ANISOTROPY_EXT, 8); return t;
  }
  addPicture(n, image) { this.pictures[n] = image; if (!this.lost) this.tex[n] = this.upload(image); }
  addModel(n, d) {
    this.models[n] = d; if (this.lost) return; const gl = this.gl, vao = gl.createVertexArray(); gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, d.data, gl.STATIC_DRAW); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, d.index, gl.STATIC_DRAW);
    for (const [i, c, t, norm, o] of [[0, 3, gl.UNSIGNED_SHORT, true, 0], [1, 3, gl.BYTE, true, 8], [2, 4, gl.UNSIGNED_BYTE, true, 12]]) { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, c, t, norm, d.stride, o); }
    if (d.skinned) { gl.enableVertexAttribArray(3); gl.vertexAttribIPointer(3, 4, gl.UNSIGNED_BYTE, d.stride, 16); gl.enableVertexAttribArray(4); gl.vertexAttribPointer(4, 4, gl.UNSIGNED_BYTE, true, d.stride, 20); }
    gl.bindVertexArray(null); this.gpu[n] = { vao, count: d.m, low: d.low, size: d.size };
  }

  meet(o) { this.foe.paint(o.skin, o.gear, [.80, .80, .82]); this.foe.last = null; }
  react(e) {
    if (e.t !== 'hit') return; const to = e.mine ? this.foe : this.me, from = e.mine ? this.me : this.foe, fist = from.rig.fists[REAR[e.move] ? 1 : 0], p = e.blocked ? fist : mul(add(to.rig.headAt, fist), .5);
    this.hitAt = p; if (e.blocked) this.shake = Math.max(this.shake, .3); else {
      this.shake = Math.max(this.shake, e.power * (e.mine ? 1.05 : 1.3)); this.kick = e.power * (e.mine ? 1 : -.6); if (e.mine) this.flashFoe = 1; else this.flashMe = 1;
      this.burst = add(p, mul(unit(sub(this.eye, p)), .25)); this.burstTint = e.mine ? [1, 1, 1] : [1, .45, .35]; const heavy = e.power > 1; this.burstSize = (heavy ? .8 + e.power * .6 : .5 + e.power * .5) * (1 - .65 * this.wide); if (heavy) this.blood(p, to.mirrored ? 1 : -1, 6 + Math.round(e.power * 5)); this.burstAt = this.clock;
      const c = e.mine ? [1, .85, .5] : [1, .4, .3]; for (let i = 0; i < (heavy ? 40 : 22); i++) { const d = unit([Math.random() - .5, Math.random() - .5, Math.random() - .5]); this.parts.push({ p, v: mul(d, 1.4 + Math.random() * 1.8), life: .14 + Math.random() * .12, age: 0, c, spark: true }); }
    }
    this.puff(p);
  }
  /// A few drops after a heavy punch. Nothing stays on the floor.
  blood(p, dir, n) { if (!BLOOD) return; for (let i = 0; i < n; i++) this.parts.push({ p, v: [dir * (.5 + Math.random() * 1.9), .3 + Math.random() * 1.7, Math.random() * 1.6 - .8], life: .45 + Math.random() * .3, age: 0, c: [.42, .008, .012], blood: true, size: .010 + Math.random() * .013 }); }
  puff(p) { for (let i = 0; i < 7; i++) this.parts.push({ p: add(p, [Math.random() * .06 - .03, Math.random() * .06 - .03, 0]), v: [Math.random() * .8 - .4, Math.random() * .6 - .2, Math.random() * .8 - .4], life: .8, age: 0, c: [.75, .66, .55], size: .05 + Math.random() * .05 }); }
  thud(who) { this.bagPush = .12; this.bagAt = this.clock; this.shake = Math.max(this.shake, 1.3); const h = who.rig.hips; this.puff([h[0], .1, h[2]]); this.puff([h[0] + .2, .1, h[2]]); }

  /// Next view, or one that was saved.
  look(mode, az = VIEWS[mode][0], el = VIEWS[mode][1]) { this.mode = mode; this.az = clamp(az, -2, 2); this.el = clamp(el, .04, .7); }
  turn(dx, dy) { this.look(this.mode === EYES ? 0 : this.mode, this.az - dx, this.el + dy); }
  /// Where a point of the ring is on the screen, 0 to 1, or nothing when it is behind the camera.
  onScreen(p) { const m = this.vp; if (!m) return null; const w = m[3] * p[0] + m[7] * p[1] + m[11] * p[2] + m[15]; if (w <= 0) return null; return [.5 + (m[0] * p[0] + m[4] * p[1] + m[8] * p[2] + m[12]) / w / 2, .5 - (m[1] * p[0] + m[5] * p[1] + m[9] * p[2] + m[13]) / w / 2]; }
  show(f, dt, real) {
    this.clock += dt; const { me, foe, clock } = this; me.show(f.player.track.pose(f.time), f.player.flying, f.time, dt, this.rest); foe.show(f.rival.track.pose(f.time), f.rival.flying, f.time, dt, this.rest);
    // the glove that is about to hit lights up
    foe.glow = [0, 0]; if (f.warned) foe.glow[REAR[f.warned.move] ? 1 : 0] = clamp((f.time - f.warned.start) / Math.max(.1, (f.warned.contact - f.warned.start) * .5), 0, 1);
    this.flashFoe = Math.max(0, this.flashFoe - dt * 7); this.flashMe = Math.max(0, this.flashMe - dt * 5); foe.flash = Math.max(this.flashFoe, f.counterOpen && !f.over ? .14 + .12 * Math.sin(clock * 22) : 0); me.flash = this.flashMe;
    // camera: where the player put it, at first over the right shoulder; it swings to the side for a knockout
    const out = f.rival.s === 'down', end = out || f.over; this.side += ((end ? 1 : 0) - this.side) * Math.min(1, dt * 3.2); const s = this.side;
    this.mid += ((f.player.home + (out ? f.player.home + GAP : f.rival.home)) * .5 - this.mid) * Math.min(1, dt * 6); this.shake = Math.max(0, this.shake - dt * 5); this.kick *= Math.max(0, 1 - dt * 10);
    const soft = Math.min(1, dt * 10); this.azNow += (this.az - this.azNow) * soft; this.elNow += (this.el - this.elNow) * soft; this.own += ((this.mode === EYES ? 1 : 0) - this.own) * soft;
    const shape = Math.max(.46, this.canvas.width / this.canvas.height), wide = Math.abs(Math.cos(this.azNow)), room = (GAP / 2 * wide + .42 + Math.max(0, wide - .5) * .4) / (.4245 * shape);      // far enough away for both boxers on a narrow phone
    const c = Math.cos(this.azNow), lean = c < 0 ? c * .8 : Math.min(.155, c * .33) * (1 - c * c);            // keeps both boxers in the middle from every side
    const go = (a, b) => a + (b - a) * s, az = go(this.azNow, .72), el = go(this.elNow, .10), D = go(Math.max(3.7, room), 5.3) - this.kick * .2, aim = [this.mid + (1 - s) * lean + s * (f.over ? -.25 : .55), 1.02 - .22 * s, 0], k = this.calm ? .25 : 1, j = mul([Math.sin(clock * 91), Math.sin(clock * 77 + 1), 0], this.shake * .022 * k);
    this.eye = add(add(aim, mul([Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el)], D)), j); this.aim = add(aim, mul(j, .4));
    this.eye = [clamp(this.eye[0], -4.1, 4.1), Math.max(.15, this.eye[1]), clamp(this.eye[2], -2.4, 5.8)];
    // through his own eyes: the camera sits in the head and follows it when he ducks or gets hit
    const h = me.rig.headAt, own = this.own * (1 - s); this.head = this.head ? add(this.head, mul(sub(h, this.head), Math.min(1, dt * (this.calm ? 6 : 16)))) : h; this.wide = own;
    if (own > .001) { const mix = (a, b) => add(a, mul(sub(b, a), own)); this.eye = mix(this.eye, add(add(this.head, [-.10, .22, 0]), j)); this.aim = mix(this.aim, [f.rival.home, 1.40, 0]); }
    for (const q of this.parts) { q.age += dt; q.v = q.blood ? add(q.v, [0, -6.5 * dt, 0]) : q.spark ? add(q.v, [0, -5 * dt, 0]) : add(mul(q.v, 1 - dt * 1.5), [0, .2 * dt, 0]); q.p = add(q.p, mul(q.v, dt)); } this.parts = this.parts.filter(q => q.age < q.life && !(q.blood && q.p[1] < .01)); this.fit(real); if (!this.lost) this.draw();
  }
  /// Sharp on every screen; a slow phone gets fewer pixels before it gets fewer pictures a second.
  fit(real) {
    if (real) { this.slow = this.slow * .97 + real * .03; if (++this.count > 90 && !this.settled) {
      if (this.before && this.slow > this.before * .92) { this.quality = this.was; this.settled = true; }        // fewer pixels did not help (a screen held at 30 pictures a second): back to sharp
      else if (this.slow > .0215 && this.quality > .55) { this.before = this.slow; this.was = this.quality; this.quality *= .82; } else this.before = 0; this.count = 0; } } else this.count = 0;
    const c = this.canvas, dpr = window.devicePixelRatio || 1, r = Math.max(1, Math.min(dpr, 2.5) * this.quality), most = Math.min(1, 2600 / Math.max(c.clientWidth * r, c.clientHeight * r)), w = Math.max(1, Math.round(c.clientWidth * r * most)), h = Math.max(1, Math.round(c.clientHeight * r * most)); if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
  }
  draw() {
    const gl = this.gl, { width: W, height: H } = this.canvas, aspect = W / H, z = unit(sub(this.eye, this.aim)), x = unit(cross([0, 1, 0], z)), y = cross(z, x); this.x = x; this.y = y;
    let t = Math.tan(23 * Math.PI / 180); if (aspect < .46) t *= .46 / aspect; t *= 1 + .32 * this.wide;                    // very narrow windows: step back, both boxers stay in the picture
    const n = .1, far = 30, proj = [1 / (t * aspect), 0, 0, 0, 0, 1 / t, 0, 0, 0, 0, -(far + n) / (far - n), -1, 0, 0, -2 * far * n / (far - n), 0], view = [x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -dot(x, this.eye), -dot(y, this.eye), -dot(z, this.eye), 1], vp = this.vp = times(proj, view), inside = g => g === this.me && len(sub(this.eye, g.rig.headAt)) < .5;
    gl.viewport(0, 0, W, H); gl.clearColor(.09, .09, .1, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT | gl.STENCIL_BUFFER_BIT); gl.enable(gl.DEPTH_TEST); gl.disable(gl.BLEND); gl.depthMask(true); gl.disable(gl.CULL_FACE);
    gl.useProgram(this.flat.p); gl.uniformMatrix4fv(this.flat.u.vp, false, vp); const A = [0, 0, -1], X = [1, 0, 0], Zp = [0, 0, 1], U = [0, 1, 0];
    this.quad(0, this.tex.wall, [[[0, 2.15, -2.6], X, U, 8.6, 4.3, [1, 1, 1, 1]], [[4.3, 2.15, 1.7], Zp, U, 8.6, 4.3, [1, 1, 1, 1]], [[-4.3, 2.15, 1.7], A, U, 8.6, 4.3, [1, 1, 1, 1]], [[0, 2.15, 6], [-1, 0, 0], U, 8.6, 4.3, [1, 1, 1, 1]]]); this.quad(0, this.tex.floor, [[[0, 0, 1.5], X, A, 9, 9, [1.15, 1.15, 1.15, 1]]]);
    gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false);
    const shades = []; for (const g of [this.me, this.foe]) [g.rig.hips, ...g.rig.feet].forEach((q, i) => shades.push([[q[0], .006 + i * .001, q[2]], X, A, i ? .34 : .95, (i ? .34 : .95) * .72, [0, 0, 0, clamp(1 - Math.max(0, q[1] - (i ? .15 : .95)) * .8, 0, 1)]])); this.quad(2, null, shades);
    // the shadow of each boxer: his whole body laid flat on the floor, once per pixel
    const b = this.body.u; gl.useProgram(this.body.p); gl.uniformMatrix4fv(b.vp, false, times(vp, mat([1, 0, 0], [TILT[0], 0, -TILT[1]], [0, 0, 1], [0, .014, 0]))); gl.uniform1f(b.shade, .42); gl.enable(gl.STENCIL_TEST); gl.stencilFunc(gl.EQUAL, 0, 255); gl.stencilOp(gl.KEEP, gl.KEEP, gl.INCR);
    for (const { rig: r } of [this.me, this.foe]) { gl.uniformMatrix4fv(b.bones, false, r.skin.flat()); this.model('body', null); this.model('head', r.head); this.model('glove_l', r.gloves[0]); this.model('glove_r', r.gloves[1]); } gl.disable(gl.STENCIL_TEST); gl.uniform1f(b.shade, 0);
    gl.useProgram(this.flat.p); gl.disable(gl.BLEND); gl.depthMask(true); for (const g of [this.me, this.foe]) if (!inside(g)) this.tail(g);
    gl.useProgram(this.body.p); gl.enable(gl.CULL_FACE); gl.uniformMatrix4fv(b.vp, false, vp); gl.uniformMatrix3fv(b.view, false, [x[0], y[0], z[0], x[1], y[1], z[1], x[2], y[2], z[2]]); gl.uniform3fv(b.eye, this.eye); gl.uniform1f(b.fade, 1);
    for (const g of [this.me, this.foe]) { const r = g.rig; gl.frontFace(g.mirrored ? gl.CW : gl.CCW); gl.uniform3fv(b.skinC, g.skin); gl.uniform3fv(b.trimC, g.trim); gl.uniform3fv(b.gearC, g.gear[0]); gl.uniform1f(b.gloss, .2); gl.uniform1f(b.glow, g.flash * .35);
      gl.uniformMatrix4fv(b.bones, false, r.skin.flat()); this.model('body', null); gl.uniform3fv(b.gearC, g.band); if (!inside(g)) this.model('head', r.head); gl.uniform1f(b.gloss, .5); for (let i = 0; i < 2; i++) { gl.uniform3fv(b.gearC, g.gear[i]); gl.uniform1f(b.glow, g.glow[i]); this.model(i ? 'glove_r' : 'glove_l', r.gloves[i]); } }
    if (this.gpu.bag) { const q = this.clock - this.bagAt, a = .012 * Math.sin(this.clock * 1.1) + (q < 6 ? this.bagPush * Math.exp(-.9 * q) * Math.sin(4.2 * q) : 0); gl.frontFace(gl.CCW); gl.uniform3fv(b.skinC, [.36, .175, .07]); gl.uniform1f(b.gloss, .24); gl.uniform1f(b.glow, 0); gl.uniform1f(b.fade, .55); this.model('bag', times(times(moved(-3, 2.95, -1.75), mat([Math.cos(a), Math.sin(a), 0], [-Math.sin(a), Math.cos(a), 0], [0, 0, 1], [0, 0, 0])), moved(0, -2.95, 0))); }
    gl.disable(gl.CULL_FACE); gl.useProgram(this.flat.p); gl.enable(gl.BLEND); gl.depthMask(false); const dust = [], sparks = [], drops = [];
    for (const q of this.parts) { const k = 1 - q.age / q.life; if (q.blood) { const v = sub(q.v, mul(z, dot(q.v, z))), L = len(v), a = L > .01 ? mul(v, 1 / L) : x; drops.push([q.p, a, cross(z, a), q.size * (1 + L * .5), q.size, [...q.c, Math.min(1, k * 3)]]); } else if (!q.spark) { const s = q.size * (1.6 + q.age * 2) * 2; dust.push([q.p, x, y, s, s, [...q.c, .10 * k]]); } else { const v = sub(q.v, mul(z, dot(q.v, z))), L = len(v), a = L > .01 ? mul(v, 1 / L) : x; sparks.push([q.p, a, cross(z, a), .03 + L * .06, .016, [...q.c, k]]); } }
    this.quad(1, null, dust); this.quad(5, null, drops); gl.blendFunc(gl.SRC_ALPHA, gl.ONE); this.quad(1, null, sparks);
    const q = 1 - (this.clock - this.burstAt) * 9; if (q > 0) { gl.disable(gl.DEPTH_TEST); this.quad(3, this.tex.star, [[this.burst, x, y, .8 * this.burstSize, .8 * this.burstSize, [...this.burstTint, q]]]); } gl.depthMask(true); gl.bindVertexArray(null);
  }
  model(n, m) { const g = this.gpu[n], gl = this.gl, u = this.body.u; if (!g) return; gl.uniform1i(u.skinned, m ? 0 : 1); if (m) gl.uniformMatrix4fv(u.m, false, m); gl.uniform3fv(u.low, g.low); gl.uniform1f(u.size, g.size); gl.bindVertexArray(g.vao); gl.drawElements(gl.TRIANGLES, g.count, gl.UNSIGNED_SHORT, 0); }
  /// Flat pieces: centre, direction right, direction up, width, height, colour.
  quad(kind, tex, list) {
    if (!list.length) return; const gl = this.gl, d = new Float32Array(list.length * 54); let o = 0;
    for (const [c, a, b, w, h, k] of list) for (const [i, j] of [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]]) { for (let q = 0; q < 3; q++) d[o++] = c[q] + a[q] * i * w / 2 + b[q] * j * h / 2; d[o++] = (i + 1) / 2; d[o++] = (1 - j) / 2; for (let q = 0; q < 4; q++) d[o++] = k[q]; }
    gl.bindVertexArray(this.quads); gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer); gl.bufferData(gl.ARRAY_BUFFER, d, gl.DYNAMIC_DRAW); gl.bindTexture(gl.TEXTURE_2D, tex ?? this.tex.none); gl.uniform1i(this.flat.u.kind, kind); gl.drawArrays(gl.TRIANGLES, 0, list.length * 6);
  }
  /// The two loose ends of the headband.
  tail(g) {
    const knot = point(g.rig.head, [0, .020, -.128]), X = unit(g.sway), Z = unit(cross(X, [0, 1, .01])), Y = cross(Z, X), c = mul(g.band, .8), list = [];
    for (const s of [-1, 1]) { const o = .018 * s, a = unit(add(X, add(mul(Y, o * 9), mul(Z, -o * 6)))), p = add(knot, add(mul(a, .07), add(mul(Y, o * .7), mul(Z, o)))), up = unit(sub(Y, mul(a, dot(Y, a)))), side = cross(a, up); list.push([p, a, up, .15, .024, [...c, 1]], [p, a, unit(add(side, mul(up, .3))), .15, .014, [...mul(c, .7), 1]]); } this.quad(4, null, list);
  }
}
function star() {
  const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'); x.translate(128, 128); for (let i = 0; i < 16; i++) { const l = i % 2 ? 74 : 122, w = i % 2 ? 5 : 7; x.save(); x.rotate(i * Math.PI / 8 + (i % 4 === 1 ? .1 : 0)); x.fillStyle = 'rgba(255,237,191,.95)'; x.beginPath(); x.moveTo(0, -w); x.lineTo(l, 0); x.lineTo(0, w); x.fill(); x.restore(); }
  const g = x.createRadialGradient(0, 0, 0, 0, 0, 64); g.addColorStop(0, '#fff'); g.addColorStop(.35, 'rgba(255,255,255,.4)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(-64, -64, 128, 128); return c;
}

// youtube.js
// Everything that talks to YouTube. Outside YouTube the same game runs with the browser's own storage and without ads.
const yt = typeof ytgame !== 'undefined' && ytgame.IN_PLAYABLES_ENV ? ytgame : null, REWARD = 'get-up-3f0c7a52-6b1e-4d0b-9a35-2f8e51c4d7a9', quiet = p => Promise.resolve(p).catch(() => {});
const YT = {
  inside: !!yt, loaded: false, sent: 0,
  firstFrame() { yt?.game.firstFrameReady(); }, ready() { yt?.game.gameReady(); },
  error(e) { console.error(e); yt?.health?.logError(); },
  async load() { try { const s = yt ? await yt.game.loadData() : localStorage.getItem('jabbo'); this.loaded = true; const d = s ? JSON.parse(s) : {}; return d && typeof d === 'object' ? d : {}; } catch (e) { this.error(e); return {}; } },
  save(d) { if (!this.loaded) return; const s = JSON.stringify(d); if (yt) return quiet(yt.game.saveData(s)); try { localStorage.setItem('jabbo', s); } catch { } },
  score(n) { if (yt && n > this.sent) { this.sent = n; quiet(yt.engagement.sendScore({ value: n })); } },
  sound() { return yt ? yt.system.isAudioEnabled() : true; }, onSound(f) { yt?.system.onAudioEnabledChange(f); },
  onPause(f) { yt?.system.onPause(f); }, onResume(f) { yt?.system.onResume(f); },
  async language() { try { return yt ? await yt.system.getLanguage() : new URLSearchParams(location.search).get('lang') ?? 'en'; } catch { return 'en'; } },
  canReward() { return !!yt?.ads?.requestRewardedAd; },
  /// The break between two rounds. YouTube decides whether an ad appears; without one the next round starts at once.
  async between() { if (!yt?.ads?.requestInterstitialAd) return; try { await yt.ads.requestInterstitialAd(); } catch { } },
  async reward() { try { return await yt.ads.requestRewardedAd(REWARD) === true; } catch { return false; } },
};

// sound.js
// Gloves, air and bell. Loaded after the fight has begun, so that nobody waits for it.
const NAMES = ['hit', 'heavy', 'block', 'whoosh', 'dodge', 'thud', 'bell'];
class Sound {
  constructor() { this.on = true; this.raw = {}; this.ready = {}; this.held = false; const O = window.OfflineAudioContext ?? window.webkitOfflineAudioContext; this.reader = O && new O(1, 1, 44100); }
  async load() { for (const n of NAMES) try { this.raw[n] = await bytes(n + '.wav'); this.decode(n); } catch { } }
  async decode(n) { const c = this.reader ?? this.ctx; if (c && this.raw[n]) { const b = this.raw[n]; delete this.raw[n]; try { this.ready[n] = await c.decodeAudioData(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength)); } catch { } } }
  /// Browsers allow sound only after the first touch.
  wake() { if (!this.ctx) { const C = window.AudioContext ?? window.webkitAudioContext; if (!C) return; this.ctx = new C({ latencyHint: 'interactive' }); this.out = this.ctx.createGain(); const press = this.ctx.createDynamicsCompressor(); press.threshold.value = -10; press.ratio.value = 6; press.attack.value = .002; press.release.value = .12; this.out.connect(press).connect(this.ctx.destination); this.enable(this.on); NAMES.forEach(n => this.decode(n)); } if (this.ctx.state !== 'running' && !this.held) this.ctx.resume().catch(() => { }); }
  enable(on) { this.on = on; if (this.out) this.out.gain.value = on ? 1 : 0; }
  hold(h) { this.held = h; if (this.ctx) (h ? this.ctx.suspend() : this.ctx.resume()).catch(() => { }); }
  play(n, volume = 1, pitch = 1) { const b = this.ready[n]; if (!b || !this.ctx || !this.on || this.held) return; const s = this.ctx.createBufferSource(), g = this.ctx.createGain(); s.buffer = b; s.playbackRate.value = pitch * (.96 + Math.random() * .08); g.gain.value = volume; s.connect(g).connect(this.out); s.start(); this.played = (this.played ?? 0) + 1; }
}

// main.js
// Connects thumbs, rules, picture and sound. The fight starts as soon as the two boxers are loaded: no menu, no login.
const TEXT = {
  en: { left: 'LEFT', right: 'RIGHT', swipe: 'SWIPE', tap: 'TAP TO PUNCH', click: 'CLICK TO PUNCH', duck: 'SWIPE DOWN TO DUCK', duckKey: 'PRESS ↓ TO DUCK', back: 'HIT BACK!', counter: 'COUNTER!', level: n => `LEVEL ${n}`, best: 'NEW BEST!', more: n => n === 1 ? '1 MORE K.O. BEATS YOUR BEST' : `${n} MORE K.O.s BEAT YOUR BEST`, next: s => `NEXT ROUND ${s}`, returns: a => `${a} IS BACK`, block: 'BLOCKED', hits: n => `${n} HITS`, view: 'VIEW', views: ['RIGHT SHOULDER', 'LEFT SHOULDER', 'SIDE VIEW', 'YOUR EYES'], drag: 'DRAG THE BUTTON TO TURN', up: 'GET UP!', ad: 'Watch an ad, fight on', again: 'FIGHT AGAIN', paused: 'PAUSED', broken: 'This device cannot show the fight.' },
  zh: { left: '左边', right: '右边', swipe: '右滑', tap: '点一下就出拳', click: '点一下就出拳', duck: '下滑躲拳', duckKey: '按 ↓ 躲拳', back: '反击！', counter: '反击命中！', level: n => `第 ${n} 关`, best: '新纪录！', more: n => `再多击倒 ${n} 个就破纪录`, next: s => `下一局难度 ${s}`, returns: a => `${a} 又来了`, block: '被挡住', hits: n => `${n} 连击`, view: '视角', views: ['右肩视角', '左肩视角', '侧面视角', '第一人称'], drag: '按住按钮拖动可转角度', up: '站起来！', ad: '看一段广告，接着打', again: '再打一局', paused: '已暂停', broken: '这台设备无法显示游戏。' },
};
TEXT.hant = { ...TEXT.zh, left: '左邊', right: '右邊', swipe: '右滑', tap: '點一下就出拳', click: '點一下就出拳', duck: '下滑躲拳', duckKey: '按 ↓ 躲拳', back: '反擊！', counter: '反擊命中！', level: n => `第 ${n} 關`, best: '新紀錄！', more: n => `再多擊倒 ${n} 個就破紀錄`, next: s => `下一局難度 ${s}`, returns: a => `${a} 又來了`, block: '被擋住', hits: n => `${n} 連擊`, view: '視角', views: ['右肩視角', '左肩視角', '側面視角', '第一人稱'], drag: '按住按鈕拖動可轉角度', up: '站起來！', ad: '看一段廣告，接著打', again: '再打一局', paused: '已暫停', broken: '這台裝置無法顯示遊戲。' };
let T = TEXT.en;
const $ = id => document.getElementById(id), set = (id, s) => { const e = $(id); if (e.textContent !== String(s)) e.textContent = s; }, query = new URLSearchParams(YT.inside ? '' : location.search), sound = new Sound();
const arrow = '<svg viewBox="0 0 24 24"><path d="M12 3v15M5 12l7 7 7-7" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>';

const game = {
  data: { best: 0, learned: 0, who: 0, extra: 0 }, now: 0, overAt: 0, shoutEnds: 0, hint: null, hintEnds: 0, thud: null, paused: false, busy: false, revived: false, mouse: matchMedia('(pointer: fine)').matches, running: false,
  begin() {
    Object.assign(stage, { side: 0, mid: 0, shake: 0, parts: [], head: null }); this.row = 0; set('viewText', T.view);                              // straight back to the fighting view
    this.fight = new Fight(undefined, YT.inside ? 0 : Number(query.get('foe') ?? 0), this.data.who, this.data.extra); this.fight.teachDuck = this.data.learned === 0; this.revived = false; this.thud = null; this.newBest = false; this.before = this.data.best; $('over').hidden = true; $('shout').textContent = '';
    this.show(this.data.learned === 0 ? 'tap' : this.data.learned === 1 ? 'combo' : null, this.data.learned === 0 ? Infinity : 5); if (query.has('bot')) this.bot = new Bot(.9, 5);
  },
  show(h, seconds = Infinity) {
    this.hintEnds = this.now + seconds; if (h === this.hint) return; this.hint = h; const e = $('hint'); e.className = h ?? ''; const b = (n, t, c) => `<div class="step ${c}"><b>${n}</b><span>${t}</span></div>`;
    e.innerHTML = h === 'tap' ? `<div class="row"><div class="dot red">${T.left}</div><div class="dot blue">${T.right}</div></div><p>${this.mouse ? T.click : T.tap}</p>` : h === 'duck' ? `<div class="arrow">${arrow}</div><p>${this.mouse ? T.duckKey : T.duck}</p>` : h === 'combo' ? `<div class="row">${b(1, T.left, 'red')}${b(2, T.right, 'blue')}${b(3, T.swipe + ' →', 'red')}</div>` : '';
  },
  say(s, kind = '', seconds = .8, small = '') { const e = $('shout'); e.className = ''; e.textContent = s; if (small) { const i = document.createElement('small'); i.textContent = small; e.append(i); } void e.offsetWidth; e.className = 'on ' + kind; this.shoutEnds = this.now + seconds; },
  frame(t) {
    if (!this.running) return; requestAnimationFrame(q => this.frame(q)); const real = this.last === undefined ? 0 : (t - this.last) / 1000, dt = Math.min(.1, Math.max(0, real)); this.last = t; this.now += dt; this.bot?.play(this.fight, dt); this.fight.step(dt); this.draw(dt, real < .25 ? real : 0);
  },
  draw(dt, real) {
    const f = this.fight, e = f.events; f.events = []; if (e.some(x => x.t === 'arrives')) stage.meet(f.foe); stage.show(f, dt, real); for (const x of e) { stage.react(x); this.handle(x); }
    if (this.thud !== null && f.time >= this.thud) { this.thud = null; stage.thud(f.over ? stage.me : stage.foe); sound.play('thud'); }
    for (const [id, b] of [['me', f.player], ['foe', f.rival]]) { const v = Math.max(0, b.hp / b.full); if (this[id] !== v) { this[id] = v; $(id + 'Bar').style.setProperty('--v', v); $(id + 'Bar').setAttribute('aria-valuenow', Math.round(v * 100)); } }
    if (this.now > this.shoutEnds) $('shout').className = ''; if (f.waiting) this.show('duck'); else if (this.hint === 'duck' || (this.hint && this.now > this.hintEnds)) this.show(null);
  },
  handle(e) {
    const f = this.fight, d = this.data;
    if (e.t === 'whoosh') sound.play('whoosh', .35); else if (e.t === 'warn') sound.play('whoosh', .12);
    else if (e.t === 'hit') { const heavy = e.power > 1; if (e.blocked) sound.play('block', .7); else { sound.play('hit', heavy ? .8 : .9, heavy ? .85 : 1.12); if (heavy) { sound.play('heavy', 1); sound.play('thud', .45, 1.3); } this.flash(e.mine ? heavy ? 'strong' : '' : 'hurt'); } this.struck(e); if (e.mine && this.hint === 'tap') this.show(null); }
    else if (e.t === 'dodged') { sound.play('dodge', .6); if (d.learned === 0) { d.learned = 1; this.save(); } this.say(T.back, 'gold', .7); }
    else if (e.t === 'counter') this.say(T.counter, 'gold');
    else if (e.t === 'combo') { this.say(e.name + '!', 'gold big', .9); if (e.name === '1-2-3' && d.learned === 1) { d.learned = 2; this.save(); if (this.hint === 'combo') this.show(null); } }
    else if (e.t === 'knockout') { set('kos', f.kos); this.say('K.O.', 'big', 1.7); sound.play('bell'); stage.blood(stage.foe.rig.headAt, 1, 16); this.thud = f.time + .85; if (f.kos > d.best && !this.bot) { d.best = f.kos; this.newBest = true; this.save(); YT.score(d.best); } }
    else if (e.t === 'lost') { this.thud = f.time + .8; this.overAt = this.now; this.show(null); sound.play('bell'); stage.blood(stage.me.rig.headAt, -1, 14); this.lost(); }
    else if (e.t === 'arrives') { set('foeName', f.foe.name); set('kos', f.kos); if (f.kos) { this.say(T.level(f.foe.level), '', 1.1, T.returns(f.foe.name)); if (d.learned === 1) this.show('combo', 6); } }
    else if (e.t === 'bell') sound.play('bell', .5);
  },
  /// Every punch that lands says so: a number where it hit, the bar jumps, the phone buzzes.
  struck(e) {
    const f = this.fight; if (!e.blocked) { const b = $(e.mine ? 'foeBar' : 'meBar'); b.classList.remove('struck'); void b.offsetWidth; b.classList.add('struck'); try { if (navigator.userActivation?.hasBeenActive) navigator.vibrate?.(e.power > 1 || !e.mine ? 40 : 18); } catch { } }
    if (!e.mine) { if (!e.blocked) this.row = 0; return; } if (e.blocked) this.row = 0; else { this.row = this.now - this.rowAt < 1.3 ? this.row + 1 : 1; this.rowAt = this.now; }
    const q = stage.onScreen(stage.hitAt); if (!q) return; const n = document.createElement('b'); n.className = e.blocked ? 'block' : e.power > 1 ? 'heavy' : ''; n.textContent = e.blocked ? T.block : e.damage; if (this.row > 1) { const s = document.createElement('small'); s.textContent = T.hits(this.row); n.append(s); }
    n.style.left = Math.min(86, Math.max(14, q[0] * 100 + (this.numbers = -(this.numbers || -1)) * 13)) + '%'; n.style.top = Math.min(80, Math.max(24, q[1] * 100 - 6)) + '%'; const box = $('hits'); while (box.childElementCount > 3) box.firstChild.remove(); box.append(n); setTimeout(() => n.remove(), 720);
  },
  /// A tap on the button takes the next view, a drag turns the camera freely.
  view(mode) { stage.look(mode); this.keepView(); this.say(T.views[mode], '', 1.3, mode === VIEWS.length - 1 ? '' : T.drag); },
  keepView() { this.data.cam = [stage.mode, Math.round(stage.az * 100) / 100, Math.round(stage.el * 100) / 100]; this.save(); },
  flash(c) { if (!c) return; const e = $('flash'); e.className = ''; void e.offsetWidth; e.className = c; },
  lost() {
    // the next round opens with another style and another difficulty
    const f = this.fight, d = this.data, last = (d.who + f.foe.level - 1) % BOXERS; let w = (last + 1) % BOXERS; if (w === d.who) w = (w + 1) % BOXERS; d.who = w; d.extra = nextExtra(d.extra); this.save(); set('score', f.kos); set('line', this.newBest ? T.best : T.more(this.before + 1 - f.kos)); { const n = 1 + Math.min(4, Math.floor(d.extra / .4)); set('next', T.next('★'.repeat(n) + '☆'.repeat(5 - n))); } set('upTitle', T.up); set('upText', T.ad); set('again', T.again); $('up').hidden = this.revived || !YT.canReward(); $('over').hidden = false; $('up').disabled = $('again').disabled = true;
    setTimeout(() => { if (!this.busy) $('up').disabled = $('again').disabled = false; }, 600);                // so that fast thumbs do not press a button by accident
  },
  save() { YT.save({ v: 1, best: this.data.best, learned: this.data.learned, who: this.data.who, extra: this.data.extra, cam: this.data.cam }); },
  async again() { if (this.busy || !this.fight.over) return; this.lock(true); await YT.between(); this.lock(false); this.begin(); },
  async getUp() { if (this.busy || !this.fight.over || this.revived) return; this.lock(true); const ok = await YT.reward(); this.lock(false); if (!ok) return; this.revived = true; this.thud = null; $('over').hidden = true; this.fight.getUp(); },
  lock(b) { this.busy = b; $('up').disabled = $('again').disabled = b; },
  pause() { this.paused = true; this.running = false; this.fight?.block(false); sound.hold(true); this.save(); set('paused', T.paused); $('paused').hidden = false; },
  resume() { this.paused = false; $('paused').hidden = true; sound.hold(false); this.go(); },
  go() { if (this.running || this.paused || !this.fight) return; this.running = true; this.last = undefined; requestAnimationFrame(t => this.frame(t)); },
  // thumbs
  punch(left) { this.fight?.punch(left ? 'jab' : 'cross'); },
  upper() { const p = this.fight.player, rear = p.s === 'punch' && ['cross', 'rearHook', 'rearUpper'].includes(p.move); this.fight.punch(rear ? 'upper' : 'rearUpper'); },
  swipe(x, y) { const f = this.fight; if (!f) return; if (Math.abs(x) > Math.abs(y)) f.punch(x > 0 ? 'hook' : 'rearHook'); else if (y > 0) f.duck(); else this.upper(); },
};

function controls() {
  const c = $('ring'), fingers = new Map(); let blocker = null; const stop = id => { if (blocker === id) { blocker = null; game.fight?.block(false); } };
  c.addEventListener('pointerdown', e => { if (e.button > 0) return; e.preventDefault(); sound.wake(); game.mouse = e.pointerType === 'mouse'; try { c.setPointerCapture(e.pointerId); } catch { } const f = { x: e.clientX, y: e.clientY, used: false }; fingers.set(e.pointerId, f); setTimeout(() => { if (fingers.get(e.pointerId) === f && !f.used && blocker === null) { f.used = true; blocker = e.pointerId; game.fight?.block(true); } }, 170); });
  c.addEventListener('pointermove', e => { const f = fingers.get(e.pointerId); if (!f || (f.used && blocker !== e.pointerId)) return; const x = e.clientX - f.x, y = e.clientY - f.y; if (Math.hypot(x, y) > 24) { f.used = true; stop(e.pointerId); game.swipe(x, y); } });
  c.addEventListener('pointerup', e => { sound.wake(); const f = fingers.get(e.pointerId); fingers.delete(e.pointerId); if (blocker === e.pointerId) stop(e.pointerId); else if (f && !f.used) game.punch(f.x < c.clientWidth / 2); });
  c.addEventListener('pointercancel', e => { fingers.delete(e.pointerId); stop(e.pointerId); }); addEventListener('contextmenu', e => e.preventDefault());
  const keys = { ArrowLeft: () => game.punch(true), ArrowRight: () => game.punch(false), ArrowDown: () => game.fight?.duck(), ArrowUp: () => game.fight && game.upper(), KeyC: () => game.view((stage.mode + 1) % VIEWS.length), KeyA: () => game.fight?.punch('hook'), KeyD: () => game.fight?.punch('rearHook'), KeyS: () => game.fight?.duck(), KeyW: () => game.fight && game.upper(), Space: () => game.fight?.block(true) };
  addEventListener('keydown', e => { if (e.code === 'Escape' || e.metaKey || e.ctrlKey) return; if (game.fight?.over) { if ((e.code === 'Enter' || e.code === 'Space') && !e.repeat && document.activeElement?.tagName !== 'BUTTON' && !$('again').disabled) game.again(); return; } const k = keys[e.code]; if (k) { e.preventDefault(); if (!e.repeat) { sound.wake(); game.mouse = true; k(); } } });
  const v = $('view'); let grip = null;
  v.addEventListener('pointerdown', e => { if (e.button > 0 || grip) return; sound.wake(); try { v.setPointerCapture(e.pointerId); } catch { } grip = { id: e.pointerId, x: e.clientX, y: e.clientY, turned: false }; });
  v.addEventListener('pointermove', e => { if (grip?.id !== e.pointerId) return; const x = e.clientX - grip.x, y = e.clientY - grip.y; if (!grip.turned && Math.hypot(x, y) < 8) return; grip.turned = true; stage?.turn(x * .009, y * .005); grip.x = e.clientX; grip.y = e.clientY; });
  const release = e => { if (grip?.id !== e.pointerId) return; v.turned = grip.turned; if (grip.turned) game.keepView(); grip = null; }; v.addEventListener('pointerup', release); v.addEventListener('pointercancel', release);
  v.addEventListener('click', () => { v.blur(); if (v.turned) { v.turned = false; return; } if (stage && game.fight) game.view((stage.mode + 1) % VIEWS.length); });
  addEventListener('keyup', e => { if (e.code === 'Space') game.fight?.block(false); }); addEventListener('blur', () => { fingers.clear(); blocker = null; game.fight?.block(false); }); $('again').addEventListener('click', () => { sound.wake(); game.again(); }); $('up').addEventListener('click', () => { sound.wake(); game.getUp(); });
}

let stage;
async function start() {
  const later = ms => new Promise(f => setTimeout(f, ms)), boxers = ['body', 'head', 'glove_l', 'glove_r'].map(n => model(n)), room = ['wall', 'floor'].map(n => picture(n + '.jpg')), save = YT.load(), language = YT.language().then(l => { T = /^zh-(Hant|TW|HK|MO)/i.test(l) ? TEXT.hant : /^zh/i.test(l) ? TEXT.zh : TEXT.en; document.documentElement.lang = l; });
  sound.enable(YT.sound()); YT.onSound(on => sound.enable(on)); YT.onPause(() => game.pause()); YT.onResume(() => game.resume()); controls(); const first = () => { if (!first.done) { first.done = true; YT.firstFrame(); } }; requestAnimationFrame(first); setTimeout(first, 60);
  try { stage = new Stage($('ring')); } catch (e) { YT.error(e); set('loading', T.broken); return; } stage.calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  performance.mark('shaders');
  const views = room.map((r, i) => r.then(p => stage.addPicture(['wall', 'floor'][i], p)).catch(e => YT.error(e))), known = save.then(d => { game.data.best = Math.max(game.data.best, Number.isSafeInteger(d.best) ? d.best : 0); game.data.learned = Math.max(game.data.learned, Number(d.learned) || 0); if (!game.fight && Number.isInteger(d.who)) game.data.who = ((d.who % BOXERS) + BOXERS) % BOXERS; if (!game.fight && d.extra >= 0 && d.extra <= 2) game.data.extra = d.extra; if (!game.data.cam && Array.isArray(d.cam) && VIEWS[d.cam[0]] && d.cam.every(Number.isFinite)) { game.data.cam = d.cam; stage.look(...d.cam); } if (query.has('new')) game.data.learned = 0; YT.score(game.data.best); if (game.fight && game.data.learned) { game.fight.teachDuck = false; game.before = game.data.best; } });
  try { (await Promise.all(boxers)).forEach((m, i) => stage.addModel(['body', 'head', 'glove_l', 'glove_r'][i], m)); } catch (e) { YT.error(e); set('loading', T.broken); return; }
  performance.mark('boxers');
  await Promise.race([Promise.all([...views, known, language]), later(250)]);          // the rest may arrive during the fight
  performance.mark('room'); game.begin(); game.draw(0, 0); first(); $('loading').remove(); document.body.classList.add('ready'); game.go(); YT.ready(); performance.mark('ready');
  model('bag').then(m => stage.addModel('bag', m)).catch(() => { }); sound.load(); if (!YT.inside || ytgame.SDK_VERSION === 'mock') window.JABBO = { game, stage, sound };
}
start();
})();
