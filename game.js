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
    this.wantsBlock = false; this.slowLeft = 0; this.slowRate = 1; this.nextFoeAt = null; this.recent = []; this.blockEnds = 0; this.guard = 0;
    this.player = { hp: 100, full: 100, s: 'ready', track: new Track(at(pose('GU'), -.62)), home: -.62, flying: false };
    this.rival = { hp: this.foe.hp, full: this.foe.hp, s: 'ready', track: new Track(at(this.him('OPEN'), .62)), home: .62, flying: false };
  }
  him(n) { return having(pose(n), K.sc, this.foe.size); }
  get counterOpen() { return this.time < this.counterUntil; }
  say(t, o) { this.events.push({ t, ...o }); }

  // what the player does
  /// `lead`: how long the thumb was already on the glass; the punch lands that much sooner.
  punch(m, lead = 0) {
    const p = this.player, t = this.time; if (this.over || p.s === 'down') return;
    if (this.waiting) this.goOn();
    if (p.s === 'ready' || p.s === 'block' || (p.s === 'punch' && t >= p.free)) return this.begin(m, lead);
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
  begin(m, lead = 0) {
    const s0 = MOVES[m], early = Math.min(Math.max(0, lead), .045), s = { ...s0, contact: s0.contact - early, free: s0.free - early, end: s0.end - early }, p = this.player, r = this.rival, t = this.time; if (r.s === 'down' || r.s === 'arriving') return;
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
    const p = this.player, r = this.rival, t = this.time; if (p.s !== 'block') this.guard = Math.max(0, this.guard - 1 / 120);          // arms rest while they are down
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
    // arms get tired: the third punch in a row on the same guard goes through
    const through = p.s === 'block' && this.guard > 1.5; if (through) { this.guard = 0; this.say('broken'); }
    if (p.s === 'block' && !through) { this.guard++; p.hp = Math.max(1, p.hp - this.foe.damage * .15); p.home -= .05; r.home -= .05; p.track.play(t, [[.07, at(pose('BLK'), p.home), 'out']]); this.say('hit', { mine: false, move: m, power: .5, blocked: true, guard: this.guard }); return this.freeze(.03); }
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
/// The same body with far fewer triangles, for shadows and slow phones: all corners inside one small cell become one of them.
function fewer(d, cell) {
  const k = d.size * 65535 ** -1 / cell, { stride: s, data, index } = d, v = new DataView(data.buffer, data.byteOffset), first = new Map(), to = new Uint16Array(d.n), out = new Uint16Array(index.length); let n = 0;
  for (let i = 0; i < d.n; i++) { const o = i * s, q = c => Math.floor(v.getUint16(o + c, true) * k), paint = [12, 13, 14].reduce((a, c) => a * 2 + (data[o + c] > 127 ? 1 : 0), 0), key = ((q(0) * 512 + q(2)) * 512 + q(4)) * 128 + paint * 16 + (d.skinned ? data[o + 16] : 0); if (!first.has(key)) first.set(key, i); to[i] = first.get(key); }
  for (let i = 0; i < index.length; i += 3) { const a = to[index[i]], b = to[index[i + 1]], c = to[index[i + 2]]; if (a !== b && b !== c && a !== c) { out[n++] = a; out[n++] = b; out[n++] = c; } } return out.slice(0, n);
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

// ring.js
// The boxing ring: corner posts, pads and four ropes a side, built here so that nothing has to be downloaded.
const SIDE = 2.45;          // from the middle to the ropes
const ROPES = [.42, .76, 1.10, 1.42], PLAIN = [0, 0, 0], GEAR = [1, 0, 0], TRIM = [0, 1, 0], DARK = [0, 0, 1];
/// Collects tubes and boxes, then packs them like the models that come from files.
class Shape {
  constructor() { this.v = []; this.i = []; }
  tube(path, r, n, c, ao = 1) {
    const at = this.v.length; path.forEach((p, k) => { const a = path[Math.max(0, k - 1)], b = path[Math.min(path.length - 1, k + 1)], d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], L = Math.hypot(...d), t = d.map(x => x / L), up = Math.abs(t[1]) > .9 ? [1, 0, 0] : [0, 1, 0];
      let s = [t[1] * up[2] - t[2] * up[1], t[2] * up[0] - t[0] * up[2], t[0] * up[1] - t[1] * up[0]]; const S = Math.hypot(...s); s = s.map(x => x / S); const u = [s[1] * t[2] - s[2] * t[1], s[2] * t[0] - s[0] * t[2], s[0] * t[1] - s[1] * t[0]];
      for (let j = 0; j < n; j++) { const q = j / n * 2 * Math.PI, m = [0, 1, 2].map(i => s[i] * Math.cos(q) + u[i] * Math.sin(q)); this.v.push([p.map((x, i) => x + m[i] * r), m, c, ao]); } });
    for (let k = 0; k + 1 < path.length; k++) for (let j = 0; j < n; j++) { const a = at + k * n + j, b = at + k * n + (j + 1) % n; this.i.push(a, a + n, b, b, a + n, b + n); }
  }
  box(o, x, z, h, c, round = .035) {          // an upright cushion with round edges: half axes x and z, half height h
    const at = this.v.length, n = 20, rows = [[-h, .72, -.7], [-h + round, 1, -.15], [h - round, 1, .15], [h, .72, .7]]; const norm = a => { const L = Math.hypot(...a); return a.map(q => q / L); };
    for (const [y, k, ny] of rows) for (let j = 0; j < n; j++) { const q = j / n * 2 * Math.PI, f = w => Math.sign(w) * Math.abs(w) ** .45, a = f(Math.cos(q)) * k, b = f(Math.sin(q)) * k; this.v.push([[o[0] + x[0] * a + z[0] * b, o[1] + y, o[2] + x[2] * a + z[2] * b], norm([x[0] / Math.hypot(...x) * Math.cos(q) + z[0] / Math.hypot(...z) * Math.sin(q), ny, x[2] / Math.hypot(...x) * Math.cos(q) + z[2] / Math.hypot(...z) * Math.sin(q)]), c, 1]); }
    for (let k = 0; k < 3; k++) for (let j = 0; j < n; j++) { const a = at + k * n + j, b = at + k * n + (j + 1) % n; this.i.push(a, a + n, b, b, a + n, b + n); } for (const r of [0, 3]) for (let j = 1; j < n - 1; j++) this.i.push(at + r * n, at + r * n + j, at + r * n + j + 1);
  }
  pack() {
    const low = [0, 1, 2].map(i => Math.min(...this.v.map(v => v[0][i]))), size = Math.max(...[0, 1, 2].map(i => Math.max(...this.v.map(v => v[0][i])) - low[i])), n = this.v.length, data = new Uint8Array(n * 16), w = new DataView(data.buffer);
    this.v.forEach(([p, m, c, ao], k) => { for (let i = 0; i < 3; i++) { w.setUint16(k * 16 + i * 2, Math.round((p[i] - low[i]) / size * 65535), true); w.setInt8(k * 16 + 8 + i, Math.round(m[i] * 127)); data[k * 16 + 12 + i] = c[i] * 255; } data[k * 16 + 15] = ao * 255; });
    return { n, m: this.i.length, skinned: false, low, size, stride: 16, data, index: new Uint16Array(this.i) };
  }
}
/// One side, at z = -SIDE; the other three are the same, turned.
function ropes() {
  const s = new Shape(), e = SIDE - .13; for (const y of ROPES) { const p = []; for (let i = 0; i <= 10; i++) { const x = -1 + i / 5; p.push([x * e, y - .022 * (1 - x * x), -SIDE]); } s.tube(p, .021, 8, PLAIN); for (const x of [-1, 1]) s.tube([[x * e, y, -SIDE], [x * (e - .16), y - .004, -SIDE]], .029, 8, GEAR); }
  for (const x of [-.8, .8]) s.tube(ROPES.map(y => [x, y - .02, -SIDE]), .009, 5, TRIM); return s.pack();
}
/// One corner, at (-SIDE, -SIDE), its cushion looks to the middle.
function corner() {
  const s = new Shape(), h = Math.SQRT1_2, o = SIDE + .06; s.tube([[-o, 0, -o], [-o, 1.62, -o]], .055, 12, DARK); s.tube([[-o, 0, -o], [-o, .03, -o]], .13, 12, DARK); for (const y of ROPES) s.tube([[-o, y, -o], [-o + .16, y, -o + .16]], .016, 6, TRIM);
  const c = o - .15; s.box([-c, .94, -c], [.125 * h, 0, -.125 * h], [.06 * h, 0, .06 * h], .60, GEAR); return s.pack();
}

// stage.js
// The old warehouse gym, the two boxers, camera, sparks and dust. Plain WebGL 2, no engine.
const BLOOD = true;       // false: no blood at all, for a lower age rating
const TONE = `vec3 tm(vec3 a){a=max(a*1.08,0.);a=clamp((a*(2.51*a+.03))/(a*(2.43*a+.59)+.14),0.,1.);return mix(1.055*pow(max(a,1e-5),vec3(1./2.4))-.055,a*12.92,step(a,vec3(.0031308)));}`;
const HEAD = '#version 300 es\nprecision highp float;\n';
// The lamp over the ring: every boxer throws a real shadow, on the floor, on the other one and on himself.
const KEY = unit([-.18, 1.15, .70]), LAMP = { w: 2.7, h: 1.75, d: 4, W: 1280, H: 832 };
const SHADE = `uniform highp sampler2DShadow dark;uniform mat4 lamp;uniform vec4 boom;uniform bool rich;const vec3 KEY=vec3(${KEY.map(v => v.toFixed(4)).join()});
float lit(vec3 p,float r){vec3 s=(lamp*vec4(p,1.)).xyz*.5+.5;if(s.x<.01||s.y<.01||s.x>.99||s.y>.99||s.z>1.)return 1.;if(!rich)return texture(dark,s);vec2 t=r*vec2(1./${LAMP.W}.,1./${LAMP.H}.);
return (texture(dark,s)*2.+texture(dark,s+vec3(t.x,t.y*.4,0.))+texture(dark,s+vec3(-t.x,-t.y*.4,0.))+texture(dark,s+vec3(-t.x*.4,t.y,0.))+texture(dark,s+vec3(t.x*.4,-t.y,0.)))/6.;}
float noise(vec3 p){return .5+.25*sin(p.x+2.1*sin(p.y*.7+p.z*.4))*sin(p.y*1.3+1.7*sin(p.z*.9))+.25*sin(p.z*1.1+1.9*sin(p.x*.8+p.y*.5));}
`;
const BODY_V = HEAD + `layout(location=0) in vec3 p;layout(location=1) in vec3 n;layout(location=2) in vec4 k;layout(location=3) in uvec4 b;layout(location=4) in vec4 w;
uniform mat4 vp,m,bones[15];uniform vec3 eye,low;uniform float size;uniform bool skinned;out vec3 N,E,P,O;out vec4 C;
void main(){mat4 M=skinned?bones[b.x]*w.x+bones[b.y]*w.y+bones[b.z]*w.z+bones[b.w]*w.w:m;O=p*size+low;vec4 q=M*vec4(O,1.);N=mat3(M)*n;E=eye-q.xyz;P=q.xyz;C=k;gl_Position=vp*q;}`;
const DARK_F = '#version 300 es\nprecision mediump float;void main(){}';
const BODY_F = HEAD + TONE + SHADE + `in vec3 N,E,P,O;in vec4 C;uniform vec3 skinC,gearC,trimC;uniform float gloss,glow,fade,alpha,sweat;out vec4 o;
void main(){vec3 k=smoothstep(.42,.58,C.xyz),n=normalize(N),e=normalize(E);float ao=C.w,base=max(0.,1.-k.x-k.y-k.z),f=max(dot(n,e),0.),r=1.-f;vec3 al=skinC*base+gearC*k.x+trimC*k.y+vec3(.028,.028,.034)*k.z;
float s=lit(P+n*.014,1.3),kd=dot(n,KEY),d=max(kd,0.)*s,wet=rich?sweat*base*smoothstep(.35,.75,noise(O*41.)*.6+noise(O.zxy*97.)*.4):0.;
vec3 L=vec3(1.46,1.34,1.17)*d*mix(.55,1.,ao)+(mix(vec3(.10,.075,.06),vec3(.13,.16,.22),n.y*.5+.5)+.20*f)*ao;
// two lamps behind the ring draw the outline: cold on one side, warm on the other
vec3 B=normalize(vec3(.75,.55,-.9)),A=normalize(vec3(-.95,.45,-.5));float edge=r*r*ao;L+=vec3(.30,.55,1.25)*max(dot(n,B),0.)*(.25+1.6*edge)+vec3(1.1,.62,.30)*max(dot(n,A),0.)*(.12+1.3*edge);
vec3 h=normalize(KEY+e);float g=gloss+wet*.55,nh=max(dot(n,h),0.),F=.35+.65*r*r*r*r*r;vec3 c=al*L+vec3(1.,.94,.82)*s*step(0.,kd)*ao*(pow(nh,22.)*g*.55+pow(nh,140.)*(g*g*2.2+wet*1.1));
// the strip lights of the gym mirror in leather and sweat
vec3 q=reflect(-e,n);float bar=smoothstep(.16,.02,abs(q.x-.15))*smoothstep(.35,.6,q.y)+.7*smoothstep(.13,.02,abs(q.z+.55))*smoothstep(.15,.4,q.y);c+=bar*g*g*F*ao*vec3(.80,.86,1.)*.9+edge*edge*g*vec3(.5,.55,.65)*.5;
vec3 b=boom.xyz-P;c+=boom.w*max(dot(n,normalize(b))*.8+.2,0.)/(1.+9.*dot(b,b))*(al+.05)*vec3(3.4,2.3,1.2);
c=mix(c,dot(c,vec3(.4))*vec3(1.,.22,.03),min(glow,1.))+glow*vec3(1.7,.30,.03)*(.35+.9*r);o=vec4(tm(c*fade),alpha);}`;
const FLAT_V = HEAD + `layout(location=0) in vec3 p;layout(location=1) in vec2 t;layout(location=2) in vec4 c;uniform mat4 vp;out vec2 T;out vec4 C;out vec3 P;void main(){T=t;C=c;P=p;gl_Position=vp*vec4(p,1.);}`;
const FLAT_F = HEAD + TONE + SHADE + `in vec2 T;in vec4 C;in vec3 P;uniform sampler2D map;uniform vec3 eye;uniform int kind;out vec4 o;
void main(){float r=length(T-.5)*2.;if(kind==0){float up=exp(-pow(P.y-1.5,2.)*.55);o=vec4(tm(texture(map,T).rgb*C.rgb*(.75+.75*up)+vec3(.016,.010,.005)*up),1.);}
else if(kind==1)o=C*vec4(1.,1.,1.,r<.35?mix(1.,.4,r/.35):.4*max(0.,1.-(r-.35)/.65));else if(kind==2)o=vec4(0.,0.,0.,C.a*(r<.45?mix(.78,.42,r/.45):.42*max(0.,1.-(r-.45)/.55)));else if(kind==5)o=vec4(tm(C.rgb),C.a*(1.-smoothstep(.8,1.,r)));else if(kind==3){o=texture(map,T)*C;}
else if(kind==6){vec3 a=texture(map,T).rgb*C.rgb,e=normalize(eye-P),h=normalize(KEY+e);float pool=exp(-dot(P.xz,P.xz)*.17),s=lit(P+vec3(0.,.01,0.),2.6);vec3 b=boom.xyz-P;
o=vec4(tm(a*(vec3(1.62,1.48,1.26)*pool*s+vec3(.15,.18,.24)*(.35+.65*pool)+boom.w*vec3(1.5,1.,.5)/(1.+3.*dot(b,b)))+vec3(.9,.85,.75)*pow(max(h.y,0.),30.)*.045*pool*s*C.a),1.);}
else o=vec4(tm(C.rgb),1.);}`;

/// Where the player may look from: angle round the ring and height.
const VIEWS = [[-1.08, .27], [-2, .46], [0, .10]];
const HOOK = [-3.45, 2.95, -2.75];        // where the heavy bag hangs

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
    Object.assign(this, { shake: 0, kick: 0, clock: 0, bagPush: 0, bagAt: -10, burstAt: -10, burst: [0, 0, 0], burstSize: 1, burstTint: [1, 1, 1], side: 0, mid: 0, flashFoe: 0, flashMe: 0, quality: 1, rich: true, slow: 1 / 60, count: 0, before: 0, settled: false, eye: [0, 1, 4], boom: [0, 1, 0, 0], motes: Array.from({ length: 46 }, () => [Math.random(), Math.random(), Math.random(), Math.random()]), mode: 0, az: VIEWS[0][0], el: VIEWS[0][1], azNow: VIEWS[0][0], elNow: VIEWS[0][1], vp: null });
    const gl = this.gl = canvas.getContext('webgl2', { antialias: true, alpha: false, powerPreference: 'high-performance' }); if (!gl) throw new Error('WebGL 2 is missing');
    canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); this.lost = true; }); canvas.addEventListener('webglcontextrestored', () => { this.lost = false; this.start(); }); this.start();
  }
  start() {
    const gl = this.gl; this.gpu = {}; this.tex = {};
    const program = (v, f) => { const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); gl.attachShader(p, o); } gl.linkProgram(p); return p; };
    const ready = p => { if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error('shader: ' + gl.getProgramInfoLog(p) + gl.getAttachedShaders(p).map(s => gl.getShaderInfoLog(s)).join()); const u = {}; for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) { const n = gl.getActiveUniform(p, i).name; u[n.replace('[0]', '')] = gl.getUniformLocation(p, n); } return { p, u }; };
    gl.vertexAttribI4ui(3, 0, 0, 0, 0); const a = program(BODY_V, BODY_F), b = program(FLAT_V, FLAT_F), c = program(BODY_V, DARK_F); this.body = ready(a); this.flat = ready(b); this.dark = ready(c);
    for (const { p, u } of [this.body, this.flat]) { gl.useProgram(p); gl.uniform1i(u.dark, 1); } this.shadow = gl.createTexture(); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, this.shadow); gl.texImage2D(gl.TEXTURE_2D, 0, gl.DEPTH_COMPONENT24, LAMP.W, LAMP.H, 0, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT, null);
    for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE], [gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL]]) gl.texParameteri(gl.TEXTURE_2D, k, v); gl.activeTexture(gl.TEXTURE0);
    this.night = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, this.night); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, this.shadow, 0); gl.drawBuffers([gl.NONE]); gl.readBuffer(gl.NONE); gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    this.quads = gl.createVertexArray(); gl.bindVertexArray(this.quads); this.buffer = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer); for (const [i, n, o] of [[0, 3, 0], [1, 2, 12], [2, 4, 20]]) { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, gl.FLOAT, false, 36, o); }
    this.tex.none = this.upload(null, [14, 11, 10, 255]); this.tex.star = this.upload(star()); this.tex.mat = this.upload(canvas()); this.models.ropes ??= ropes(); this.models.corner ??= corner(); for (const n in this.models) this.addModel(n, this.models[n]); for (const n in this.pictures) this.addPicture(n, this.pictures[n]);
  }
  upload(image, colour) {
    const gl = this.gl, t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); if (!image) { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(colour)); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST); return t; }
    const photo = !(image instanceof HTMLCanvasElement) || image.width > 256; gl.texImage2D(gl.TEXTURE_2D, 0, photo ? gl.SRGB8_ALPHA8 : gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    const x = gl.getExtension('EXT_texture_filter_anisotropic'); if (x && photo) gl.texParameterf(gl.TEXTURE_2D, x.TEXTURE_MAX_ANISOTROPY_EXT, 8); return t;
  }
  addPicture(n, image) { this.pictures[n] = image; if (!this.lost) this.tex[n] = this.upload(image); }
  addModel(n, d) {
    this.models[n] = d; if (this.lost) return; const gl = this.gl, vao = gl.createVertexArray(); gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, d.data, gl.STATIC_DRAW); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, d.index, gl.STATIC_DRAW);
    for (const [i, c, t, norm, o] of [[0, 3, gl.UNSIGNED_SHORT, true, 0], [1, 3, gl.BYTE, true, 8], [2, 4, gl.UNSIGNED_BYTE, true, 12]]) { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, c, t, norm, d.stride, o); }
    if (d.skinned) { gl.enableVertexAttribArray(3); gl.vertexAttribIPointer(3, 4, gl.UNSIGNED_BYTE, d.stride, 16); gl.enableVertexAttribArray(4); gl.vertexAttribPointer(4, 4, gl.UNSIGNED_BYTE, true, d.stride, 20); }
    // two lighter versions behind the full one: [0] full, [1] for slow phones, [2] for the shadow
    const levels = [[0, d.m]]; if (d.m > 9000) { d.less ??= [{ head: .006, body: .014 }[n] ?? .011, .021].map(c => fewer(d, c)); let at = d.index.byteLength; gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, at + d.less.reduce((a, l) => a + l.byteLength, 0), gl.STATIC_DRAW); gl.bufferSubData(gl.ELEMENT_ARRAY_BUFFER, 0, d.index); for (const l of d.less) { gl.bufferSubData(gl.ELEMENT_ARRAY_BUFFER, at, l); levels.push([at, l.length]); at += l.byteLength; } }
    gl.bindVertexArray(null); this.gpu[n] = { vao, levels, low: d.low, size: d.size };
  }

  meet(o) { this.foe.paint(o.skin, o.gear, [.80, .80, .82]); this.foe.last = null; }
  react(e) {
    if (e.t !== 'hit') return; if (e.guard) this.flashMe = .3 * e.guard; const to = e.mine ? this.foe : this.me, from = e.mine ? this.me : this.foe, fist = from.rig.fists[REAR[e.move] ? 1 : 0], p = e.blocked ? fist : mul(add(to.rig.headAt, fist), .5);
    this.hitAt = p; if (e.blocked) this.shake = Math.max(this.shake, .3); else {
      this.shake = Math.max(this.shake, e.power * (e.mine ? 1.05 : 1.3)); this.kick = e.power * (e.mine ? 1 : -.6); if (e.mine) this.flashFoe = 1; else this.flashMe = 1;
      this.burst = add(p, mul(unit(sub(this.eye, p)), .25)); this.burstTint = e.mine ? [1, 1, 1] : [1, .45, .35]; const heavy = e.power > 1; this.burstSize = (heavy ? .8 + e.power * .6 : .5 + e.power * .5); if (heavy) this.blood(p, to.mirrored ? 1 : -1, 6 + Math.round(e.power * 5)); this.burstAt = this.clock; this.boom = [...add(p, mul(unit(sub(this.eye, p)), .12)), heavy ? .85 : .45];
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
  turn(dx, dy) { this.look(this.mode, this.az - dx, this.el + dy); }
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
    const soft = Math.min(1, dt * 10); this.azNow += (this.az - this.azNow) * soft; this.elNow += (this.el - this.elNow) * soft;
    const shape = Math.max(.46, this.canvas.width / this.canvas.height), wide = Math.abs(Math.cos(this.azNow)), room = (GAP / 2 * wide + .42 + Math.max(0, wide - .5) * .4) / (.4245 * shape);      // far enough away for both boxers on a narrow phone
    const c = Math.cos(this.azNow), lean = c < 0 ? c * .8 : Math.min(.155, c * .33) * (1 - c * c);            // keeps both boxers in the middle from every side
    const drift = this.calm ? 0 : 1, go = (a, b) => a + (b - a) * s, az = go(this.azNow, .72) + drift * .035 * Math.sin(clock * .55), el = go(this.elNow, .10) + drift * .012 * Math.sin(clock * .8), D = go(Math.max(3.7, room), 5.3) - this.kick * .2, aim = [this.mid + (1 - s) * lean + s * (f.over ? -.25 : .55), 1.02 - .22 * s, 0], k = this.calm ? .25 : 1, j = mul([Math.sin(clock * 91), Math.sin(clock * 77 + 1), 0], this.shake * .022 * k);
    this.eye = add(add(aim, mul([Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el)], D)), j); this.aim = add(aim, mul(j, .4));
    this.eye = [clamp(this.eye[0], -4.7, 4.7), Math.max(.15, this.eye[1]), clamp(this.eye[2], -3.1, 6.2)];
    for (const q of this.parts) { q.age += dt; q.v = q.blood ? add(q.v, [0, -6.5 * dt, 0]) : q.spark ? add(q.v, [0, -5 * dt, 0]) : add(mul(q.v, 1 - dt * 1.5), [0, .2 * dt, 0]); q.p = add(q.p, mul(q.v, dt)); } this.parts = this.parts.filter(q => q.age < q.life && !(q.blood && q.p[1] < .01)); this.fit(real); if (!this.lost) this.draw();
  }
  /// Sharp on every screen; a slow phone gets fewer pixels before it gets fewer pictures a second.
  fit(real) {
    if (real) { this.slow = this.slow * .97 + real * .03; if (++this.count > (this.slow > .028 ? 40 : 90) && !this.settled) {
      if (this.before && this.slow > this.before * .92) { this.quality = this.was; this.settled = true; }        // fewer pixels did not help (a screen held at 30 pictures a second): back to sharp
      else if (this.slow > .0215 && this.rich) this.rich = false;           // simple shadows and skin first
      else if (this.slow > .0215 && this.quality > .55) { this.before = this.slow; this.was = this.quality; this.quality *= .82; } else this.before = 0; this.count = 0; } } else this.count = 0;
    const c = this.canvas, dpr = window.devicePixelRatio || 1, r = Math.max(1, Math.min(dpr, 2.5) * this.quality), most = Math.min(1, 2600 / Math.max(c.clientWidth * r, c.clientHeight * r)), w = Math.max(1, Math.round(c.clientWidth * r * most)), h = Math.max(1, Math.round(c.clientHeight * r * most)); if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
  }
  draw() {
    const gl = this.gl, { width: W, height: H } = this.canvas, aspect = W / H, z = unit(sub(this.eye, this.aim)), x = unit(cross([0, 1, 0], z)), y = cross(z, x); this.x = x; this.y = y;
    let t = Math.tan(23 * Math.PI / 180); if (aspect < .46) t *= .46 / aspect;                    // very narrow windows: step back, both boxers stay in the picture
    const n = .1, far = 30, proj = [1 / (t * aspect), 0, 0, 0, 0, 1 / t, 0, 0, 0, 0, -(far + n) / (far - n), -1, 0, 0, -2 * far * n / (far - n), 0], view = [x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -dot(x, this.eye), -dot(y, this.eye), -dot(z, this.eye), 1], vp = this.vp = times(proj, view);
    const A = [0, 0, -1], X = [1, 0, 0], U = [0, 1, 0], Zp = [0, 0, 1], hang = this.clock - this.bagAt, swing = .012 * Math.sin(this.clock * 1.1) + (hang < 6 ? this.bagPush * Math.exp(-.9 * hang) * Math.sin(4.2 * hang) : 0), bag = times(times(moved(...HOOK), mat([Math.cos(swing), Math.sin(swing), 0], [-Math.sin(swing), Math.cos(swing), 0], Zp, [0, 0, 0])), moved(0, -HOOK[1], 0));
    // first the lamp looks at the boxers: what it cannot see lies in the shadow
    const la = unit(cross(U, KEY)), lb = cross(KEY, la), lo = [this.mid, .8, 0], row = (v, k) => [v[0] / k, v[1] / k, v[2] / k, -dot(v, lo) / k], [r0, r1, r2] = [row(la, LAMP.w), row(lb, LAMP.h), row(KEY, -LAMP.d)], lamp = [0, 1, 2, 3].flatMap(i => [r0[i], r1[i], r2[i], i === 3 ? 1 : 0]);
    gl.disable(gl.BLEND); gl.disable(gl.CULL_FACE); gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, null); gl.activeTexture(gl.TEXTURE0); gl.bindFramebuffer(gl.FRAMEBUFFER, this.night); gl.viewport(0, 0, LAMP.W, LAMP.H); gl.clear(gl.DEPTH_BUFFER_BIT); gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(2, 4);
    this.now = this.dark; gl.useProgram(this.dark.p); gl.uniformMatrix4fv(this.dark.u.vp, false, lamp); for (const { rig: r } of [this.me, this.foe]) { gl.uniformMatrix4fv(this.dark.u.bones, false, r.skin.flat()); this.model('body', null); this.model('head', r.head); this.model('glove_l', r.gloves[0]); this.model('glove_r', r.gloves[1]); }
    gl.disable(gl.POLYGON_OFFSET_FILL); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, this.shadow); gl.activeTexture(gl.TEXTURE0); this.now = this.body;
    const flash = [...this.boom.slice(0, 3), this.boom[3] * Math.max(0, 1 - (this.clock - this.burstAt) * 5.5)];
    gl.viewport(0, 0, W, H); gl.clearColor(.03, .03, .035, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); const F = this.flat.u, b = this.body.u;
    gl.useProgram(this.body.p); gl.uniformMatrix4fv(b.vp, false, vp); gl.uniformMatrix4fv(b.lamp, false, lamp); gl.uniform3fv(b.eye, this.eye); gl.uniform4fv(b.boom, flash); gl.uniform1f(b.alpha, 1); gl.uniform1f(b.sweat, 0); gl.uniform1i(b.rich, this.rich ? 1 : 0);
    gl.useProgram(this.flat.p); gl.uniform1i(F.rich, this.rich ? 1 : 0); gl.uniformMatrix4fv(F.vp, false, vp); gl.uniformMatrix4fv(F.lamp, false, lamp); gl.uniform3fv(F.eye, this.eye); gl.uniform4fv(F.boom, flash); const w = 9.9, y0 = 2.475, one = [1, 1, 1, 1];
    gl.useProgram(this.flat.p); gl.disable(gl.BLEND); gl.depthMask(true); for (const g of [this.me, this.foe]) this.tail(g);
    gl.useProgram(this.body.p); gl.enable(gl.CULL_FACE); gl.uniform1f(b.fade, 1);
    for (const g of [this.me, this.foe]) { const r = g.rig; gl.frontFace(g.mirrored ? gl.CW : gl.CCW); gl.uniform3fv(b.skinC, g.skin); gl.uniform3fv(b.trimC, g.trim); gl.uniform3fv(b.gearC, g.gear[0]); gl.uniform1f(b.gloss, .26); gl.uniform1f(b.sweat, 1); gl.uniform1f(b.glow, g.flash * .35);
      gl.uniformMatrix4fv(b.bones, false, r.skin.flat()); this.model('body', null); gl.uniform3fv(b.gearC, g.band); this.model('head', r.head); gl.uniform1f(b.gloss, .78); gl.uniform1f(b.sweat, 0); for (let i = 0; i < 2; i++) { gl.uniform3fv(b.gearC, g.gear[i]); gl.uniform1f(b.glow, g.glow[i]); this.model(i ? 'glove_r' : 'glove_l', r.gloves[i]); } }
    if (this.gpu.bag) { gl.frontFace(gl.CCW); gl.uniform3fv(b.skinC, [.36, .175, .07]); gl.uniform1f(b.gloss, .34); gl.uniform1f(b.glow, 0); gl.uniform1f(b.fade, .5); this.model('bag', bag); }
    gl.disable(gl.CULL_FACE); gl.useProgram(this.flat.p);
    this.quad(0, this.tex.wall, [[[0, y0, -3.4], X, U, w, 4.95, one], [[4.95, y0, 1.55], Zp, U, w, 4.95, one], [[-4.95, y0, 1.55], A, U, w, 4.95, one], [[0, y0, 6.5], [-1, 0, 0], U, w, 4.95, one]]);
    this.quad(6, this.tex.floor, [[[0, -.02, 1.55], X, A, w, w, [.9, .9, .9, 1.6]]]); this.quad(6, this.tex.mat, [[[0, 0, 0], X, A, SIDE * 2 + .5, SIDE * 2 + .5, one]]);
    gl.enable(gl.BLEND); gl.depthMask(false); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); const shades = []; for (const g of [this.me, this.foe]) [g.rig.hips, ...g.rig.feet].forEach((q, i) => shades.push([[q[0], .006 + i * .001, q[2]], X, A, i ? .34 : .95, (i ? .34 : .95) * .72, [0, 0, 0, (i ? .85 : .42) * clamp(1 - Math.max(0, q[1] - (i ? .15 : .95)) * .8, 0, 1)]])); this.quad(2, null, shades);
    gl.disable(gl.BLEND); gl.depthMask(true); gl.useProgram(this.body.p);
    // the ring; ropes and posts between the camera and the boxers fade away
    gl.disable(gl.CULL_FACE); gl.uniform1f(b.glow, 0); gl.uniform1f(b.fade, .8); gl.uniform1f(b.gloss, .3); gl.uniform3fv(b.skinC, [.66, .64, .60]); gl.uniform3fv(b.trimC, [.5, .5, .5]); const show = [0, 1, 2, 3].map(i => { const n = [[0, -1], [1, 0], [0, 1], [-1, 0]][i]; return clamp((SIDE - .05 - this.eye[0] * n[0] - this.eye[2] * n[1]) / .5, 0, 1); });
    for (let i = 0; i < 4; i++) { const c = [1, 0, -1, 0][i], s = [0, 1, 0, -1][i], m = mat([c, 0, s], U, [-s, 0, c], [0, 0, 0]), at = [-SIDE * c + SIDE * s, -SIDE * s - SIDE * c], far = clamp((Math.hypot(at[0] - this.eye[0], at[1] - this.eye[2]) - 1.7) / .6, 0, 1), a = Math.max(show[i], show[(i + 3) % 4]) * far;
      gl.uniform3fv(b.gearC, [[.60, .60, .62], [.012, .06, .62], [.60, .60, .62], [.70, .012, .016]][i]); for (const [n, k] of [['ropes', show[i]], ['corner', a]]) { if (k <= .01) continue; if (k < 1) gl.enable(gl.BLEND); gl.uniform1f(b.alpha, k); this.model(n, m); gl.disable(gl.BLEND); } } gl.uniform1f(b.alpha, 1);
    gl.disable(gl.CULL_FACE); gl.useProgram(this.flat.p); gl.enable(gl.BLEND); gl.depthMask(false); const dust = [], sparks = [], drops = [];
    for (const q of this.parts) { const k = 1 - q.age / q.life; if (q.blood) { const v = sub(q.v, mul(z, dot(q.v, z))), L = len(v), a = L > .01 ? mul(v, 1 / L) : x; drops.push([q.p, a, cross(z, a), q.size * (1 + L * .5), q.size, [...q.c, Math.min(1, k * 3)]]); } else if (!q.spark) { const s = q.size * (1.6 + q.age * 2) * 2; dust.push([q.p, x, y, s, s, [...q.c, .10 * k]]); } else { const v = sub(q.v, mul(z, dot(q.v, z))), L = len(v), a = L > .01 ? mul(v, 1 / L) : x; sparks.push([q.p, a, cross(z, a), .03 + L * .06, .016, [...q.c, k]]); } }
    for (const [a, c, d, e] of this.motes) { const q = this.clock * (.02 + e * .03); sparks.push([[a * 5 - 2.5 + .2 * Math.sin(q * 9 + e * 6), .3 + (c + q) % 1 * 2.3, d * 5 - 2.6], x, y, .018, .018, [1, .85, .6, .10 + .14 * e]]); } this.quad(1, null, dust); this.quad(5, null, drops); gl.blendFunc(gl.SRC_ALPHA, gl.ONE); this.quad(1, null, sparks);
    const q = 1 - (this.clock - this.burstAt) * 9; if (q > 0) { gl.disable(gl.DEPTH_TEST); this.quad(3, this.tex.star, [[this.burst, x, y, .8 * this.burstSize, .8 * this.burstSize, [...this.burstTint, q]]]); } gl.depthMask(true); gl.bindVertexArray(null);
  }
  model(n, m) { const g = this.gpu[n], gl = this.gl, u = this.now.u; if (!g) return; gl.uniform1i(u.skinned, m ? 0 : 1); if (m) gl.uniformMatrix4fv(u.m, false, m); gl.uniform3fv(u.low, g.low); gl.uniform1f(u.size, g.size); gl.bindVertexArray(g.vao); const [at, count] = g.levels[this.now === this.dark ? 2 : this.rich ? 0 : 1] ?? g.levels[0]; gl.drawElements(gl.TRIANGLES, count, gl.UNSIGNED_SHORT, at); }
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
/// The canvas of the ring: worn cloth, a coloured border, the name in the middle.
function canvas() {
  const c = document.createElement('canvas'), S = c.width = c.height = 1024, x = c.getContext('2d'), rnd = (a, b) => a + Math.random() * (b - a); x.fillStyle = '#6f757e'; x.fillRect(0, 0, S, S);
  for (let i = 0; i < 90; i++) { const r = rnd(30, 170), a = rnd(0, S), b = rnd(0, S), g = x.createRadialGradient(a, b, 0, a, b, r), k = i % 3 ? '40,42,48' : '190,190,185'; g.addColorStop(0, `rgba(${k},${rnd(.04, .13)})`); g.addColorStop(1, `rgba(${k},0)`); x.fillStyle = g; x.fillRect(a - r, b - r, 2 * r, 2 * r); }
  x.lineCap = 'round'; for (let i = 0; i < 90; i++) { const a = rnd(120, S - 120), b = rnd(120, S - 120), q = rnd(0, 6.3), l = rnd(8, 46); x.strokeStyle = `rgba(30,30,34,${rnd(.03, .13)})`; x.lineWidth = rnd(1, 5); x.beginPath(); x.moveTo(a, b); x.quadraticCurveTo(a + Math.cos(q) * l * .5 + rnd(-6, 6), b + Math.sin(q) * l * .5 + rnd(-6, 6), a + Math.cos(q) * l, b + Math.sin(q) * l); x.stroke(); }
  x.strokeStyle = 'rgba(150,18,22,.85)'; x.lineWidth = 12; x.beginPath(); x.arc(S / 2, S / 2, 215, 0, 7); x.stroke(); x.strokeStyle = '#232a38'; x.lineWidth = 88; x.strokeRect(0, 0, S, S); x.strokeStyle = 'rgba(150,18,22,.9)'; x.lineWidth = 8; x.strokeRect(52, 52, S - 104, S - 104); return c;
}

// youtube.js
// Everything that talks to YouTube. Outside YouTube the same game runs with the browser's own storage and without ads.
const yt = typeof ytgame !== 'undefined' && ytgame.IN_PLAYABLES_ENV ? ytgame : null, REWARD = 'get-up-3f0c7a52-6b1e-4d0b-9a35-2f8e51c4d7a9', LESSON = 'cVqBW7n9JYg', quiet = p => Promise.resolve(p).catch(() => {});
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
  /// Opens one of Jabbo's own videos: the SDK allows videos, never links to other sites. LESSON is "3 Boxing Combos: Slow, Then Full Speed".
  canWatch() { return !yt || !!yt.engagement?.openYTContent; },
  watch() { if (yt) return quiet(yt.engagement.openYTContent({ id: LESSON, contentType: yt.engagement.ContentType?.VIDEO })); open('https://www.youtube.com/shorts/' + LESSON, '_blank', 'noopener'); },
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
  en: { left: 'LEFT', right: 'RIGHT', swipe: 'SWIPE', tap: 'TAP TO PUNCH', click: 'CLICK TO PUNCH', duck: 'SWIPE DOWN TO DUCK', duckKey: 'PRESS ↓ TO DUCK', back: 'HIT BACK!', counter: 'COUNTER!', level: n => `LEVEL ${n}`, best: 'NEW BEST!', more: n => n === 1 ? '1 MORE K.O. BEATS YOUR BEST' : `${n} MORE K.O.s BEAT YOUR BEST`, next: s => `NEXT ROUND ${s}`, returns: a => `${a} IS BACK`, block: 'BLOCKED', broken: 'GUARD DOWN!', upper: 'SWIPE UP: UPPERCUT', upperKey: 'PRESS ↑: UPPERCUT', hold: 'HOLD', guard: 'HOLD TO BLOCK', guardKey: 'HOLD SPACE TO BLOCK', hits: n => `${n} HITS`, view: 'VIEW', views: ['RIGHT SHOULDER', 'LEFT SHOULDER', 'SIDE VIEW'], drag: 'DRAG THE BUTTON TO TURN', up: 'GET UP!', ad: 'Watch an ad, fight on', again: 'FIGHT AGAIN', watch: 'LEARN 3 REAL COMBOS WITH JABBO', paused: 'PAUSED', unable: 'This device cannot show the fight.' },
  zh: { left: '左边', right: '右边', swipe: '右滑', tap: '点一下就出拳', click: '点一下就出拳', duck: '下滑躲拳', duckKey: '按 ↓ 躲拳', back: '反击！', counter: '反击命中！', level: n => `第 ${n} 关`, best: '新纪录！', more: n => `再多击倒 ${n} 个就破纪录`, next: s => `下一局难度 ${s}`, returns: a => `${a} 又来了`, block: '被挡住', broken: '防守被打穿！', upper: '上滑出勾拳', upperKey: '按 ↑ 出勾拳', hold: '按住', guard: '按住屏幕防守', guardKey: '按住空格防守', hits: n => `${n} 连击`, view: '视角', views: ['右肩视角', '左肩视角', '侧面视角'], drag: '按住按钮拖动可转角度', up: '站起来！', ad: '看一段广告，接着打', again: '再打一局', watch: '看 Jabbo 教 3 个实战组合', paused: '已暂停', unable: '这台设备无法显示游戏。' },
};
TEXT.hant = { ...TEXT.zh, left: '左邊', right: '右邊', swipe: '右滑', tap: '點一下就出拳', click: '點一下就出拳', duck: '下滑躲拳', duckKey: '按 ↓ 躲拳', back: '反擊！', counter: '反擊命中！', level: n => `第 ${n} 關`, best: '新紀錄！', more: n => `再多擊倒 ${n} 個就破紀錄`, next: s => `下一局難度 ${s}`, returns: a => `${a} 又來了`, block: '被擋住', broken: '防守被打穿！', upper: '上滑出勾拳', upperKey: '按 ↑ 出勾拳', hold: '按住', guard: '按住螢幕防守', guardKey: '按住空白鍵防守', hits: n => `${n} 連擊`, view: '視角', views: ['右肩視角', '左肩視角', '側面視角'], drag: '按住按鈕拖動可轉角度', up: '站起來！', ad: '看一段廣告，接著打', again: '再打一局', watch: '看 Jabbo 教 3 個實戰組合', paused: '已暫停', unable: '這台裝置無法顯示遊戲。' };
let T = TEXT.en; const today = () => Math.floor(Date.now() / 864e5);
const $ = id => document.getElementById(id), set = (id, s) => { const e = $(id); if (e.textContent !== String(s)) e.textContent = s; }, query = new URLSearchParams(YT.inside ? '' : location.search), sound = new Sound();
const arrow = '<svg viewBox="0 0 24 24"><path d="M12 3v15M5 12l7 7 7-7" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>';

const game = {
  data: { best: 0, learned: 0, who: 0, extra: 0 }, now: 0, overAt: 0, shoutEnds: 0, hint: null, hintEnds: 0, thud: null, paused: false, busy: false, revived: false, mouse: matchMedia('(pointer: fine)').matches, running: false,
  begin() {
    Object.assign(stage, { side: 0, mid: 0, shake: 0, parts: [] }); this.row = 0; set('viewText', T.view);                              // straight back to the fighting view
    this.fight = new Fight(undefined, YT.inside ? 0 : Number(query.get('foe') ?? 0), this.data.who, this.data.extra); this.fight.teachDuck = this.data.learned === 0; this.revived = false; this.thud = null; this.newBest = false; this.before = this.data.best; $('over').hidden = true; $('shout').textContent = '';
    this.show(['tap', 'combo', 'upper', 'guard'][this.data.learned] ?? null, this.data.learned === 0 ? Infinity : 5); if (query.has('bot')) this.bot = new Bot(.9, 5);
  },
  show(h, seconds = Infinity) {
    this.hintEnds = this.now + seconds; if (h === this.hint) return; this.hint = h; const e = $('hint'); e.className = h ?? ''; const b = (n, t, c) => `<div class="step ${c}"><b>${n}</b><span>${t}</span></div>`;
    e.innerHTML = h === 'tap' ? `<div class="row"><div class="dot red">${T.left}</div><div class="dot blue">${T.right}</div></div><p>${this.mouse ? T.click : T.tap}</p>` : h === 'duck' ? `<div class="arrow">${arrow}</div><p>${this.mouse ? T.duckKey : T.duck}</p>` : h === 'upper' ? `<div class="arrow up">${arrow}</div><p>${this.mouse ? T.upperKey : T.upper}</p>` : h === 'guard' ? `<div class="row"><div class="dot red hold">${T.hold}</div></div><p>${this.mouse ? T.guardKey : T.guard}</p>` : h === 'combo' ? `<div class="row">${b(1, T.left, 'red')}${b(2, T.right, 'blue')}${b(3, T.swipe + ' →', 'red')}</div>` : '';
  },
  say(s, kind = '', seconds = .8, small = '') { const e = $('shout'); e.className = ''; e.textContent = s; if (small) { const i = document.createElement('small'); i.textContent = small; e.append(i); } void e.offsetWidth; e.className = 'on ' + kind; this.shoutEnds = this.now + seconds; },
  frame(t) {
    if (!this.running) return; requestAnimationFrame(q => this.frame(q)); const real = this.last === undefined ? 0 : (t - this.last) / 1000, dt = Math.min(.1, Math.max(0, real)); this.last = t; this.now += dt; this.bot?.play(this.fight, dt); this.fight.step(dt); this.draw(dt, real < .25 ? real : 0);
  },
  draw(dt, real) {
    const f = this.fight, e = f.events; f.events = []; if (e.some(x => x.t === 'arrives')) stage.meet(f.foe); stage.show(f, dt, real); for (const x of e) { stage.react(x); this.handle(x); }
    if (this.thud !== null && f.time >= this.thud) { this.thud = null; stage.thud(f.over ? stage.me : stage.foe); sound.play('thud'); }
    for (const [id, b] of [['me', f.player], ['foe', f.rival]]) { const v = Math.max(0, b.hp / b.full); if (this[id] !== v) { this[id] = v; $(id + 'Bar').style.setProperty('--v', v); $(id + 'Bar').setAttribute('aria-valuenow', Math.round(v * 100)); $(id + 'Bar').classList.toggle('danger', v > 0 && v <= .3); } }
    if (this.now > this.shoutEnds) $('shout').className = ''; if (f.waiting) this.show('duck'); else if (this.hint === 'duck' || (this.hint && this.now > this.hintEnds)) this.show(null);
  },
  handle(e) {
    const f = this.fight, d = this.data;
    if (e.t === 'whoosh') sound.play('whoosh', .35); else if (e.t === 'warn') sound.play('whoosh', .12);
    else if (e.t === 'hit') { const heavy = e.power > 1; if (e.blocked) sound.play('block', .7); else { sound.play('hit', heavy ? .8 : .9, heavy ? .85 : 1.12); if (heavy) { sound.play('heavy', 1); sound.play('thud', .45, 1.3); } this.flash(e.mine ? heavy ? 'strong' : '' : 'hurt'); } this.struck(e); if (e.mine && this.hint === 'tap') this.show(null); if (e.mine && /upper/i.test(e.move)) this.learn(2, 'upper'); if (!e.mine && e.blocked) this.learn(3, 'guard'); }
    else if (e.t === 'broken') { this.say(T.broken, '', 1); sound.play('heavy', .8, .8); }
    else if (e.t === 'dodged') { sound.play('dodge', .6); if (d.learned === 0) { d.learned = 1; this.save(); } this.say(T.back, 'gold', .7); }
    else if (e.t === 'counter') this.say(T.counter, 'gold');
    else if (e.t === 'combo') { this.say(e.name + '!', 'gold big', .9); if (e.name === '1-2-3' && d.learned === 1) { d.learned = 2; this.save(); if (this.hint === 'combo') this.show(null); } }
    else if (e.t === 'knockout') { set('kos', f.kos); this.say('K.O.', 'big', 1.7); sound.play('bell'); stage.blood(stage.foe.rig.headAt, 1, 16); this.thud = f.time + .85; if (f.kos > d.best && !this.bot) { d.best = f.kos; this.newBest = true; this.save(); YT.score(d.best); } }
    else if (e.t === 'lost') { this.thud = f.time + .8; this.overAt = this.now; this.show(null); sound.play('bell'); stage.blood(stage.me.rig.headAt, -1, 14); this.lost(); }
    else if (e.t === 'arrives') { set('foeName', f.foe.name); set('kos', f.kos); if (f.kos) { this.say(T.level(f.foe.level), '', 1.1, T.returns(f.foe.name)); const next = [null, 'combo', 'upper', 'guard'][d.learned]; if (next) this.show(next, 6); } }
    else if (e.t === 'bell') sound.play('bell', .5);
  },
  /// One control after another is shown until it has been used once.
  learn(n, hint) { const d = this.data; if (d.learned !== n) return; d.learned = n + 1; this.save(); if (this.hint === hint) this.show(null); },
  /// Every punch that lands says so: a number where it hit, the bar jumps, the phone buzzes.
  struck(e) {
    const f = this.fight; if (!e.blocked) { const b = $(e.mine ? 'foeBar' : 'meBar'); b.classList.remove('struck'); void b.offsetWidth; b.classList.add('struck'); try { if (navigator.userActivation?.hasBeenActive) navigator.vibrate?.(e.power > 1 || !e.mine ? 40 : 18); } catch { } }
    if (!e.mine) { if (!e.blocked) this.row = 0; return; } if (e.blocked) this.row = 0; else { this.row = this.now - this.rowAt < 1.3 ? this.row + 1 : 1; this.rowAt = this.now; }
    const q = stage.onScreen(stage.hitAt); if (!q) return; const n = document.createElement('b'); n.className = e.blocked ? 'block' : e.power > 1 ? 'heavy' : ''; n.textContent = e.blocked ? T.block : e.damage; if (this.row > 1) { const s = document.createElement('small'); s.textContent = T.hits(this.row); n.append(s); }
    n.style.left = Math.min(86, Math.max(14, q[0] * 100 + (this.numbers = -(this.numbers || -1)) * 13)) + '%'; n.style.top = Math.min(80, Math.max(24, q[1] * 100 - 6)) + '%'; const box = $('hits'); while (box.childElementCount > 3) box.firstChild.remove(); box.append(n); setTimeout(() => n.remove(), 720);
  },
  /// A tap on the button takes the next view, a drag turns the camera freely.
  view(mode) { stage.look(mode); this.keepView(); this.say(T.views[mode], '', 1.3, T.drag); },
  keepView() { this.data.cam = [stage.mode, Math.round(stage.az * 100) / 100, Math.round(stage.el * 100) / 100]; this.save(); },
  flash(c) { if (!c) return; const e = $('flash'); e.className = ''; void e.offsetWidth; e.className = c; },
  lost() {
    // the next round opens with another style and another difficulty
    const f = this.fight, d = this.data, last = (d.who + f.foe.level - 1) % BOXERS; let w = (last + 1) % BOXERS; if (w === d.who) w = (w + 1) % BOXERS; d.who = w; d.extra = nextExtra(d.extra); this.save(); set('score', f.kos); set('line', this.newBest ? T.best : T.more(this.before + 1 - f.kos)); { const n = 1 + Math.min(4, Math.floor(d.extra / .4)); set('next', T.next('★'.repeat(n) + '☆'.repeat(5 - n))); } set('upTitle', T.up); set('upText', T.ad); set('again', T.again); set('watch', '▶ ' + T.watch); $('watch').hidden = !YT.canWatch(); $('up').hidden = this.revived || !YT.canReward(); $('over').hidden = false; $('up').disabled = $('again').disabled = $('watch').disabled = true;
    setTimeout(() => { if (!this.busy) $('up').disabled = $('again').disabled = $('watch').disabled = false; }, 600);                // so that fast thumbs do not press a button by accident
  },
  save() { YT.save({ v: 1, best: this.data.best, learned: this.data.learned, who: this.data.who, extra: this.data.extra, cam: this.data.cam, slow: !stage || stage.rich ? 0 : Math.round(stage.quality * 100) / 100, slowDay: this.slowDay ?? today() }); },
  async again() { if (this.busy || !this.fight.over) return; this.lock(true); await YT.between(); this.lock(false); this.begin(); },
  async getUp() { if (this.busy || !this.fight.over || this.revived) return; this.lock(true); const ok = await YT.reward(); this.lock(false); if (!ok) return; this.revived = true; this.thud = null; $('over').hidden = true; this.fight.getUp(); },
  lock(b) { this.busy = b; $('up').disabled = $('again').disabled = $('watch').disabled = b; },
  pause() { this.paused = true; this.running = false; this.fight?.block(false); sound.hold(true); this.save(); set('paused', T.paused); $('paused').hidden = false; },
  resume() { this.paused = false; $('paused').hidden = true; sound.hold(false); this.go(); },
  go() { if (this.running || this.paused || !this.fight) return; this.running = true; this.last = undefined; requestAnimationFrame(t => this.frame(t)); },
  // thumbs
  punch(left, lead) { this.fight?.punch(left ? 'jab' : 'cross', lead); },
  upper(lead) { const p = this.fight.player, rear = p.s === 'punch' && ['cross', 'rearHook', 'rearUpper'].includes(p.move); this.fight.punch(rear ? 'upper' : 'rearUpper', lead); },
  swipe(x, y, lead) { const f = this.fight; if (!f) return; if (Math.abs(x) > Math.abs(y)) f.punch(x > 0 ? 'hook' : 'rearHook', lead); else if (y > 0) f.duck(); else this.upper(lead); },
};

function controls() {
  const c = $('ring'), fingers = new Map(); let blocker = null; const stop = id => { if (blocker === id) { blocker = null; game.fight?.block(false); } };
  c.addEventListener('pointerdown', e => { if (e.button > 0) return; e.preventDefault(); sound.wake(); game.mouse = e.pointerType === 'mouse'; try { c.setPointerCapture(e.pointerId); } catch { } const f = { x: e.clientX, y: e.clientY, t: e.timeStamp, used: false }; fingers.set(e.pointerId, f); setTimeout(() => { if (fingers.get(e.pointerId) === f && !f.used && blocker === null) { f.used = true; blocker = e.pointerId; game.fight?.block(true); } }, 170); });
  c.addEventListener('pointermove', e => { const f = fingers.get(e.pointerId); if (!f || (f.used && blocker !== e.pointerId)) return; const x = e.clientX - f.x, y = e.clientY - f.y; if (Math.hypot(x, y) > (f.used ? 24 : 18)) { f.used = true; stop(e.pointerId); game.swipe(x, y, (e.timeStamp - f.t) / 1000); } });
  c.addEventListener('pointerup', e => { sound.wake(); const f = fingers.get(e.pointerId); fingers.delete(e.pointerId); if (blocker === e.pointerId) stop(e.pointerId); else if (f && !f.used) game.punch(f.x < c.clientWidth / 2, (e.timeStamp - f.t) / 1000); });
  c.addEventListener('pointercancel', e => { fingers.delete(e.pointerId); stop(e.pointerId); }); addEventListener('contextmenu', e => e.preventDefault());
  const keys = { ArrowLeft: () => game.punch(true), ArrowRight: () => game.punch(false), ArrowDown: () => game.fight?.duck(), ArrowUp: () => game.fight && game.upper(), KeyC: () => game.view((stage.mode + 1) % VIEWS.length), KeyA: () => game.fight?.punch('hook'), KeyD: () => game.fight?.punch('rearHook'), KeyS: () => game.fight?.duck(), KeyW: () => game.fight && game.upper(), Space: () => game.fight?.block(true) };
  addEventListener('keydown', e => { if (e.code === 'Escape' || e.metaKey || e.ctrlKey) return; if (game.fight?.over) { if ((e.code === 'Enter' || e.code === 'Space') && !e.repeat && document.activeElement?.tagName !== 'BUTTON' && !$('again').disabled) game.again(); return; } const k = keys[e.code]; if (k) { e.preventDefault(); if (!e.repeat) { sound.wake(); game.mouse = true; k(); } } });
  const v = $('view'); let grip = null;
  v.addEventListener('pointerdown', e => { if (e.button > 0 || grip) return; sound.wake(); try { v.setPointerCapture(e.pointerId); } catch { } grip = { id: e.pointerId, x: e.clientX, y: e.clientY, turned: false }; });
  v.addEventListener('pointermove', e => { if (grip?.id !== e.pointerId) return; const x = e.clientX - grip.x, y = e.clientY - grip.y; if (!grip.turned && Math.hypot(x, y) < 8) return; grip.turned = true; stage?.turn(x * .009, y * .005); grip.x = e.clientX; grip.y = e.clientY; });
  const release = e => { if (grip?.id !== e.pointerId) return; v.turned = grip.turned; if (grip.turned) game.keepView(); grip = null; }; v.addEventListener('pointerup', release); v.addEventListener('pointercancel', release);
  v.addEventListener('click', () => { v.blur(); if (v.turned) { v.turned = false; return; } if (stage && game.fight) game.view((stage.mode + 1) % VIEWS.length); });
  addEventListener('keyup', e => { if (e.code === 'Space') game.fight?.block(false); }); addEventListener('blur', () => { fingers.clear(); blocker = null; game.fight?.block(false); }); $('watch').addEventListener('click', () => { $('watch').blur(); if (!game.busy) YT.watch(); }); $('again').addEventListener('click', () => { sound.wake(); game.again(); }); $('up').addEventListener('click', () => { sound.wake(); game.getUp(); });
}

let stage;
async function start() {
  const later = ms => new Promise(f => setTimeout(f, ms)), boxers = ['body', 'head', 'glove_l', 'glove_r'].map(n => model(n)), room = ['wall', 'floor'].map(n => picture(n + '.jpg')), save = YT.load(), language = YT.language().then(l => { T = /^zh-(Hant|TW|HK|MO)/i.test(l) ? TEXT.hant : /^zh/i.test(l) ? TEXT.zh : TEXT.en; document.documentElement.lang = l; });
  sound.enable(YT.sound()); YT.onSound(on => sound.enable(on)); YT.onPause(() => game.pause()); YT.onResume(() => game.resume()); controls(); const first = () => { if (!first.done) { first.done = true; YT.firstFrame(); } }; requestAnimationFrame(first); setTimeout(first, 60);
  try { stage = new Stage($('ring')); } catch (e) { YT.error(e); set('loading', T.unable); return; } stage.calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  performance.mark('shaders');
  const views = room.map((r, i) => r.then(p => stage.addPicture(['wall', 'floor'][i], p)).catch(e => YT.error(e))), known = save.then(d => { game.data.best = Math.max(game.data.best, Number.isSafeInteger(d.best) ? d.best : 0); game.data.learned = Math.max(game.data.learned, Number(d.learned) || 0); if (!game.fight && Number.isInteger(d.who)) game.data.who = ((d.who % BOXERS) + BOXERS) % BOXERS; if (!game.fight && d.extra >= 0 && d.extra <= 2) game.data.extra = d.extra; if (!game.data.cam && Array.isArray(d.cam) && VIEWS[d.cam[0]] && d.cam.every(Number.isFinite)) { game.data.cam = d.cam; stage.look(...d.cam); } if (d.slow > .4 && d.slow <= 1 && today() - d.slowDay < 3) { stage.rich = false; stage.quality = d.slow; game.slowDay = d.slowDay; }          // slow last time: smooth from the first second; tried again in full after three days
    if (query.has('new')) game.data.learned = 0; YT.score(game.data.best); if (game.fight && game.data.learned) { game.fight.teachDuck = false; game.before = game.data.best; } });
  try { (await Promise.all(boxers)).forEach((m, i) => stage.addModel(['body', 'head', 'glove_l', 'glove_r'][i], m)); } catch (e) { YT.error(e); set('loading', T.unable); return; }
  performance.mark('boxers');
  await Promise.race([Promise.all([...views, known, language]), later(250)]);          // the rest may arrive during the fight
  performance.mark('room'); game.begin(); game.draw(0, 0); first(); $('loading').remove(); document.body.classList.add('ready'); game.go(); YT.ready(); performance.mark('ready');
  model('bag').then(m => stage.addModel('bag', m)).catch(() => { }); sound.load(); if (!YT.inside || ytgame.SDK_VERSION === 'mock') window.JABBO = { game, stage, sound };
}
start();
})();
