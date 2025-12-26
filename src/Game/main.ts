import { PCFSoftShadowMap, Scene, WebGLRenderer } from "three";
import type { MasterScene } from "./Scenes/scene/MasterScene";
import { Game } from "./Scenes/Game";

export class GameManager {
  public renderer: WebGLRenderer;
  private activeScene!: MasterScene;
  private lastTime = 0;
  running!: boolean;
  constructor(renderElement: HTMLElement) {
    this.renderer = new WebGLRenderer({ antialias: true });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = PCFSoftShadowMap;

    renderElement.appendChild(this.renderer.domElement);
    this.renderer.domElement.addEventListener("click", () => {
      this.renderer.domElement.requestPointerLock();
    });
  }
  async startScene(SceneClass: new (game: GameManager) => MasterScene) {
    this.running = false; // ⛔ stop loop

    const scene = new SceneClass(this);
    await scene.boot(); // ⏳ WAIT FOR CREATE

    this.activeScene = scene;
    this.running = true; // ✅ allow updates

    this.lastTime = performance.now();
    this.renderer.setAnimationLoop(this.update);
  }

  private update = (time: number) => {
    if (!this.running || !this.activeScene) return;

    const dt = (time - this.lastTime) / 1000;
    this.lastTime = time;

    this.activeScene.update(dt);
    this.renderer.render(this.activeScene.scene, this.activeScene.camera);
  };
}
