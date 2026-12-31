import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { semMovimento } from './usarVisivel.js';

const hexagono = (r) => {
  const s = new THREE.Shape();
  for (let i = 0; i < 6; i += 1) {
    const a = Math.PI / 2 + (i * Math.PI) / 3;
    s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r);
  }
  s.closePath();
  return s;
};

/** Hexágono de pé, como o da logo, com os cantos arredondados. */
const hexagonoMacio = (r, canto) => {
  const p = Array.from({ length: 6 }, (_, i) => new THREE.Vector2(0, r).rotateAround(new THREE.Vector2(), (i * Math.PI) / 3));
  const s = new THREE.Shape();
  p.forEach((q, i) => {
    const entra = q.clone().lerp(p[(i + 5) % 6], canto);
    const sai = q.clone().lerp(p[(i + 1) % 6], canto);
    s[i ? 'lineTo' : 'moveTo'](entra.x, entra.y);
    s.quadraticCurveTo(q.x, q.y, sai.x, sai.y);
  });
  s.closePath();
  return s;
};

/** O 8 deitado da logo: dois aros que se cruzam no meio. As lentes são os furos. */
const oitoDeitado = (centro, raio, traco) => {
  const a = Math.asin(raio / centro);
  const fora = raio + traco / 2;
  const dentro = raio - traco / 2;
  const meio = traco / 2 / Math.cos(a);
  const abre = Math.PI / 2 + a;
  const s = new THREE.Shape();
  // absarc ignora o moveTo inicial, por isso a reta ate o arco vai explicita
  const ate = (p, cx, r, ang) => p.lineTo(cx + Math.cos(ang) * r, Math.sin(ang) * r);
  s.moveTo(0, meio);
  ate(s, centro, fora, abre);
  s.absarc(centro, 0, fora, abre, -abre, true);
  s.lineTo(0, -meio);
  s.absarc(-centro, 0, fora, -Math.PI + abre, Math.PI - abre, true);
  s.closePath();
  for (const lado of [1, -1]) {
    const lente = new THREE.Path();
    lente.moveTo(lado * (centro - dentro / Math.sin(a)), 0);
    ate(lente, lado * centro, dentro, lado > 0 ? -abre : Math.PI - abre);
    if (lado > 0) lente.absarc(centro, 0, dentro, -abre, abre, false);
    else lente.absarc(-centro, 0, dentro, Math.PI - abre, -Math.PI + abre, false);
    lente.closePath();
    s.holes.push(lente);
  }
  return s;
};
const solido = (forma, depth, bisel, bevelSegments = 8) => {
  const g = new THREE.ExtrudeGeometry(forma, { depth, bevelEnabled: true, bevelSize: bisel, bevelThickness: bisel, bevelSegments, curveSegments: 40 });
  return g.translate(0, 0, -depth / 2);
};
const LONGE = 10.4;
const OLHO = { x: 0.49, y: 0.13 };

function criarRobo() {
  const roxo = new THREE.MeshPhysicalMaterial({ color: '#7a45e6', metalness: 0.25, roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.12 });
  const claro = new THREE.MeshPhysicalMaterial({ color: '#efeaf8', metalness: 0.1, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.15 });
  const metal = new THREE.MeshStandardMaterial({ color: '#b9b4c6', metalness: 1, roughness: 0.25 });
  const moldura = new THREE.MeshStandardMaterial({ color: '#a9a6b4', metalness: 0.9, roughness: 0.34, envMapIntensity: 1.2 });
  const prata = new THREE.MeshStandardMaterial({ color: '#ffffff', metalness: 1, roughness: 0.2, envMapIntensity: 1.9 });
  const vidro = new THREE.MeshPhysicalMaterial({ color: '#020104', metalness: 0, roughness: 0.25, specularIntensity: 0.22 });
  const luz = new THREE.MeshBasicMaterial({ color: '#b8f7ff', toneMapped: false });
  const luzRoxa = new THREE.MeshBasicMaterial({ color: '#c79bff', toneMapped: false });

  const peca = (geo, mat, x = 0, y = 0, z = 0, pai) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    pai.add(m);
    return m;
  };

  const robo = new THREE.Group();
  const cabeca = new THREE.Group();
  cabeca.position.y = 1.2;
  robo.add(cabeca);
  peca(solido(hexagonoMacio(1.02, 0.2), 0.8, 0.22, 12), moldura, 0, 0, 0, cabeca);
  peca(solido(hexagonoMacio(0.97, 0.2), 0.08, 0.05), vidro, 0, 0, 0.6, cabeca);

  // Óculos prateados com o 8 da logo
  peca(solido(oitoDeitado(OLHO.x, 0.325, 0.085), 0.07, 0.035, 10), prata, 0, OLHO.y, 0.76, cabeca);

  const olhos = [-OLHO.x, OLHO.x].map((x) => peca(new THREE.CapsuleGeometry(0.1, 0.1, 8, 24), luz, x, OLHO.y, 0.74, cabeca));
  olhos.forEach((o) => { o.scale.z = 0.25; });
  const boca = peca(new THREE.TorusGeometry(0.16, 0.034, 12, 32, Math.PI), luz, 0, -0.4, 0.71, cabeca);
  boca.rotation.z = Math.PI;

  // Fone de atendente
  for (const lado of [-1, 1]) {
    const fone = peca(new THREE.CylinderGeometry(0.36, 0.36, 0.26, 40), roxo, lado * 1.17, 0, 0, cabeca);
    fone.rotation.z = Math.PI / 2;
    const anel = peca(new THREE.TorusGeometry(0.22, 0.035, 12, 40), luzRoxa, lado * 1.305, 0, 0, cabeca);
    anel.rotation.y = Math.PI / 2;
  }
  const aro = hexagonoMacio(1.36, 0.16).getPoints(12).filter((p) => p.y > -0.05).sort((p, q) => p.x - q.x || (p.x < 0 ? p.y - q.y : q.y - p.y));
  peca(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(aro.map((p) => new THREE.Vector3(p.x, p.y, 0)), false, 'centripetal'), 120, 0.075, 16), roxo, 0, 0, 0, cabeca);
  const curva = new THREE.CatmullRomCurve3([[1.2, -0.3, 0.1], [1.08, -0.66, 0.55], [0.74, -0.8, 0.86], [0.44, -0.74, 0.95]].map((p) => new THREE.Vector3(...p)));
  peca(new THREE.TubeGeometry(curva, 32, 0.032, 10), metal, 0, 0, 0, cabeca);
  peca(new THREE.SphereGeometry(0.085, 24, 24), roxo, 0.42, -0.74, 0.95, cabeca);
  peca(new THREE.CylinderGeometry(0.03, 0.03, 0.3, 16), metal, 0, 1.45, 0, cabeca);
  const antena = peca(new THREE.SphereGeometry(0.1, 24, 24), luzRoxa, 0, 1.65, 0, cabeca);

  const corpo = new THREE.Group();
  corpo.position.y = -0.62;
  robo.add(corpo);
  peca(new THREE.CylinderGeometry(0.28, 0.34, 0.3, 32), metal, 0, 0.72, 0, corpo);
  peca(new RoundedBoxGeometry(1.45, 1.35, 1.05, 10, 0.46), roxo, 0, 0, 0, corpo);
  const base = peca(new THREE.SphereGeometry(0.5, 40, 24, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), claro, 0, -0.62, 0, corpo);
  base.scale.set(1.05, 0.55, 0.8);
  const propulsor = peca(new THREE.TorusGeometry(0.26, 0.05, 12, 40), luzRoxa, 0, -0.86, 0, corpo);
  propulsor.rotation.x = Math.PI / 2;

  // Placa com a marca no peito
  const placa = peca(new THREE.ExtrudeGeometry(hexagono(0.38), { depth: 0.06, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 4 }), metal, 0, 0.04, 0.5, corpo);
  const escuro = new THREE.MeshStandardMaterial({ color: '#3a2166', metalness: 0.6, roughness: 0.35 });
  const infinito = new THREE.CatmullRomCurve3(Array.from({ length: 40 }, (_, i) => {
    const t = (i / 40) * Math.PI * 2;
    const d = 1 + Math.sin(t) ** 2;
    return new THREE.Vector3((0.2 * Math.cos(t)) / d, (0.24 * Math.sin(t) * Math.cos(t)) / d, 0);
  }), true);
  peca(new THREE.TubeGeometry(infinito, 90, 0.026, 10, true), escuro, 0.07, -0.02, 0.1, placa);
  peca(new THREE.CapsuleGeometry(0.024, 0.11, 6, 12), escuro, -0.2, -0.04, 0.1, placa);
  peca(new THREE.SphereGeometry(0.03, 16, 16), escuro, -0.2, 0.09, 0.1, placa);

  const braco = (lado) => {
    const ombro = new THREE.Group();
    ombro.position.set(lado * 0.82, 0.36, 0);
    corpo.add(ombro);
    peca(new THREE.SphereGeometry(0.2, 28, 28), metal, 0, 0, 0, ombro);
    peca(new THREE.CapsuleGeometry(0.135, 0.42, 10, 24), claro, lado * 0.06, -0.38, 0, ombro);
    peca(new THREE.SphereGeometry(0.215, 32, 32), roxo, lado * 0.08, -0.78, 0, ombro);
    return ombro;
  };
  const esquerdo = braco(-1);
  const direito = braco(1);
  return { robo, cabeca, olhos, antena, esquerdo, direito, propulsor };
}

export default function Robo() {
  const caixa = useRef(null);
  useEffect(() => {
    const el = caixa.current;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return undefined;
    }
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
    el.append(renderer.domElement);

    const cena = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    cena.environment = pmrem.fromScene(new RoomEnvironment(), 0.03).texture;
    cena.environmentIntensity = 0.75;
    const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 50);
    camera.position.set(0, 0.6, LONGE);
    const foco = new THREE.DirectionalLight('#ffffff', 2.2);
    foco.position.set(3, 5, 6);
    const contra = new THREE.PointLight('#a45bff', 60, 14);
    contra.position.set(-3.4, 1.5, -2);
    const frio = new THREE.PointLight('#55d6ff', 26, 12);
    frio.position.set(3.6, -0.6, 1.5);
    cena.add(foco, contra, frio);

    const r = criarRobo();
    r.robo.position.y = -0.05;
    cena.add(r.robo);

    const alvo = { x: 0, y: 0 };
    const olhar = { x: 0, y: 0 };
    const mover = (e) => {
      const b = el.getBoundingClientRect();
      alvo.x = THREE.MathUtils.clamp((e.clientX - (b.left + b.width / 2)) / (innerWidth / 2), -1, 1);
      alvo.y = THREE.MathUtils.clamp((e.clientY - (b.top + b.height / 3)) / (innerHeight / 2), -1, 1);
    };
    const parado = semMovimento();
    const relogio = { inicio: performance.now() };
    const desenhar = () => {
      const t = parado ? 1.4 : (performance.now() - relogio.inicio) / 1000;
      olhar.x += (alvo.x - olhar.x) * 0.07;
      olhar.y += (alvo.y - olhar.y) * 0.07;
      r.robo.position.y = -0.05 + Math.sin(t * 1.5) * 0.07;
      r.robo.rotation.y = -0.16 + olhar.x * 0.28;
      r.cabeca.rotation.set(olhar.y * 0.28, olhar.x * 0.5, Math.sin(t * 0.8) * 0.03);
      r.olhos.forEach((o, i) => {
        o.position.x = (i ? OLHO.x : -OLHO.x) + olhar.x * 0.06;
        o.position.y = OLHO.y - olhar.y * 0.04;
        o.scale.y = t % 4.2 < 0.13 ? 0.12 : 1;
      });
      const acena = Math.max(0, Math.sin(((t % 7) / 2.6) * Math.PI)) * (t % 7 < 2.6 ? 1 : 0);
      r.direito.rotation.z = 0.24 + acena * (2.25 + Math.sin(t * 11) * 0.22);
      r.esquerdo.rotation.z = -0.24 - Math.sin(t * 1.5) * 0.06;
      r.antena.scale.setScalar(1 + Math.sin(t * 4) * 0.12);
      renderer.render(cena, camera);
    };
    const ajustar = () => {
      const { clientWidth: w, clientHeight: h } = el;
      if (!w || !h) return;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.position.z = LONGE * Math.max(1, 0.8 / camera.aspect);
      camera.updateProjectionMatrix();
      desenhar();
    };
    const tamanho = new ResizeObserver(ajustar);
    tamanho.observe(el);
    const visao = new IntersectionObserver(([e]) => renderer.setAnimationLoop(e.isIntersecting && !parado ? desenhar : null));
    visao.observe(el);
    addEventListener('pointermove', mover, { passive: true });
    return () => {
      tamanho.disconnect();
      visao.disconnect();
      removeEventListener('pointermove', mover);
      renderer.setAnimationLoop(null);
      renderer.dispose();
      pmrem.dispose();
    };
  }, []);
  return <div className="robo" ref={caixa} role="img" aria-label="Robô atendente da i8 com cabeça hexagonal, óculos prateados em forma de 8 e fone de ouvido, acenando" />;
}
