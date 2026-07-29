"use client";

import { useRef, type PointerEvent } from "react";

export function DeskScene() {
  const sceneRef = useRef<HTMLDivElement>(null);

  function updatePointer(event: PointerEvent<HTMLDivElement>) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const bounds = event.currentTarget.getBoundingClientRect();
    const pointerX = (event.clientX - bounds.left) / bounds.width - 0.5;
    const pointerY = (event.clientY - bounds.top) / bounds.height - 0.5;

    sceneRef.current?.style.setProperty("--pointer-x", pointerX.toFixed(3));
    sceneRef.current?.style.setProperty("--pointer-y", pointerY.toFixed(3));
  }

  function resetPointer() {
    sceneRef.current?.style.setProperty("--pointer-x", "0");
    sceneRef.current?.style.setProperty("--pointer-y", "0");
  }

  return (
    <div
      ref={sceneRef}
      className="desk-scene"
      aria-hidden="true"
      onPointerMove={updatePointer}
      onPointerLeave={resetPointer}
    >
      <div className="desk-grain" />
      <div className="cutting-mat">
        <span className="mat-mark mat-mark-top">ПРОФИЛЬ · 70 мм</span>
        <span className="mat-mark mat-mark-side">УФА-ОКНО / 01</span>
        <span className="mat-measure measure-a">120</span>
        <span className="mat-measure measure-b">140</span>
      </div>

      <div className="scene-shadow shadow-window" />
      <div className="mini-window scene-object">
        <div className="window-sash window-sash-left" />
        <div className="window-sash window-sash-right" />
        <div className="window-handle" />
        <div className="window-sticker">СОХРАНЯЕТ ТЕПЛО</div>
      </div>

      <div className="scene-shadow shadow-toy" />
      <div className="toy-builder scene-object">
        <div className="toy-cap" />
        <div className="toy-head">
          <span className="toy-nose" />
          <span className="toy-moustache" />
        </div>
        <div className="toy-body">
          <span>У</span>
        </div>
        <div className="toy-arm toy-arm-left" />
        <div className="toy-arm toy-arm-right" />
        <div className="toy-legs" />
      </div>

      <div className="scene-shadow shadow-hammer" />
      <div className="tiny-hammer scene-object">
        <span className="hammer-head" />
        <span className="hammer-handle" />
      </div>

      <div className="scene-shadow shadow-cloth" />
      <div className="cleaning-cloth scene-object">
        <span />
      </div>

      <p className="scene-note">Готовые окна<br />для тёплых домов</p>
    </div>
  );
}
