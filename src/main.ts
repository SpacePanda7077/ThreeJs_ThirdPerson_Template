import {
  Scene,
  PerspectiveCamera,
  WebGLRenderer,
  BoxGeometry,
  MeshBasicMaterial,
  Mesh,
  AmbientLight,
} from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

import { GameManager } from "./Game/main";
import { Game } from "./Game/Scenes/Game";
const game = new GameManager(document.body);
game.startScene(Game);
