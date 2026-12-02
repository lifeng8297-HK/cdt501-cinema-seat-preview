const Auditorium = (() => {
  function configure(layout) {
    const { columns, pitch, firstRow, spacing, eyeHeight, clearance, extraClearance, width, aspect } = layout;
    const sightlineClearance = clearance + extraClearance;
    const screen = { ...layout.screen, z: 0.54 };
    const imageHeight = Math.min(screen.height, screen.width / aspect);
    screen.image = {
      width: imageHeight * aspect, height: imageHeight,
      bottom: screen.bottom + (screen.height - imageHeight) / 2
    };
    let eye = eyeHeight;
    const rows = layout.seats.map((ranges, index) => {
      const row = index + 1;
      const distance = firstRow + index * spacing;
      if (index) eye = screen.bottom + (eye + sightlineClearance - screen.bottom) * distance / (distance - spacing);
      const floor = eye - eyeHeight;
      const z = screen.z + distance;
      return ranges.flatMap(([first, last, start], group) => {
        return Array.from({ length: first - last + 1 }, (_, offset) => {
          const number = first - offset;
          const slot = start + offset;
          const x = layout.workbookGrid
            ? ((layout.workbookGrid.perRow + 1) / 2 - number) * pitch + (group - 1) * layout.workbookGrid.aisleWidth
            : (slot - (columns + 1) / 2) * pitch;
          return { id: `${row}-${number}`, row, number, slot, x, z, floor };
        });
      });
    });
    const length = rows.at(-1)[0].z + 4.40;
    const treads = rows.map(([seat], index) => ({
      start: index === 0 ? 0 : seat.z - spacing / 2,
      end: index === rows.length - 1 ? length : seat.z + spacing / 2,
      height: seat.floor
    }));
    const speakers = [
      { x: -screen.width * 0.42, z: 0.37, power: 1.15 },
      { x: 0, z: 0.37, power: 1.4 },
      { x: screen.width * 0.42, z: 0.37, power: 1.15 },
      { x: -width / 2 + 0.42, z: length * 0.57, power: 0.55 },
      { x: width / 2 - 0.42, z: length * 0.57, power: 0.55 }
    ];
    const seatMap = new Map(rows.flat().map(seat => [seat.id, seat]));
    if (seatMap.size !== layout.capacity) throw new Error(`Invalid capacity for ${layout.id}`);
    return { ...layout, screen, rows, treads, seatMap, length, speakers };
  }

  const halls = CinemaLayouts.map(configure);
  const radiansToDegrees = value => value * 180 / Math.PI;
  const subtitleHeight = screen => screen.image.bottom + screen.image.height * 0.05;

  function sightline(hall, seat) {
    const { screen, eyeHeight } = hall;
    const depth = seat.z - screen.z;
    const distance = Math.hypot(seat.x, depth);
    const eye = seat.floor + eyeHeight;
    const center = screen.bottom + screen.height / 2;
    const subtitle = subtitleHeight(screen);
    const halfWidth = screen.width / 2;
    const edgeDepth = depth - screen.curve;
    return {
      eye, center, subtitle, distance,
      angle: radiansToDegrees(Math.atan2(-seat.x, depth)),
      span: radiansToDegrees(Math.atan2(halfWidth - seat.x, edgeDepth) - Math.atan2(-halfWidth - seat.x, edgeDepth)),
      centerElevation: radiansToDegrees(Math.atan2(center - eye, distance)),
      subtitleElevation: radiansToDegrees(Math.atan2(subtitle - eye, distance)),
      topElevation: radiansToDegrees(Math.atan2(screen.bottom + screen.height - eye, distance)),
      bottomElevation: radiansToDegrees(Math.atan2(screen.bottom - eye, distance))
    };
  }

  function strength(hall, x, z) {
    return hall.speakers.reduce((total, speaker) => {
      const distanceSquared = (speaker.x - x) ** 2 + (speaker.z - z) ** 2;
      return total + speaker.power / (distanceSquared + 3.8);
    }, 0);
  }

  function buildRoom(hall) {
    const vertices = [];
    const add = (position, color, uv = [0, 0], textured = 0, normal = [0, 1, 0]) => {
      vertices.push(...position, ...color, ...uv, textured, ...normal);
    };
    function quad(a, b, c, d, color, texture, glow = 0) {
      const [start, end, flags] = texture ? [...texture, 1] : [0, 1, glow];
      const u = b.map((value, i) => value - a[i]);
      const v = c.map((value, i) => value - a[i]);
      const cross = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
      const magnitude = Math.hypot(...cross) || 1;
      const normal = cross.map(value => value / magnitude);
      add(a, color, [start, 0], flags, normal);
      add(b, color, [end, 0], flags, normal);
      add(c, color, [end, 1], flags, normal);
      add(a, color, [start, 0], flags, normal);
      add(c, color, [end, 1], flags, normal);
      add(d, color, [start, 1], flags, normal);
    }
    const shade = (color, brightness) => color.map(value => value * brightness);
    function box(x, y, z, width, height, length, color, glow = 0) {
      const left = x - width / 2, right = x + width / 2;
      const bottom = y - height / 2, top = y + height / 2;
      const front = z - length / 2, back = z + length / 2;
      quad([left, bottom, front], [left, top, front], [right, top, front], [right, bottom, front], shade(color, 0.83), null, glow);
      quad([left, bottom, back], [right, bottom, back], [right, top, back], [left, top, back], color, null, glow);
      quad([left, bottom, front], [left, bottom, back], [left, top, back], [left, top, front], shade(color, 0.63), null, glow);
      quad([right, bottom, back], [right, bottom, front], [right, top, front], [right, top, back], shade(color, 0.72), null, glow);
      quad([left, top, back], [right, top, back], [right, top, front], [left, top, front], shade(color, 1.23), null, glow);
      quad([left, bottom, front], [right, bottom, front], [right, bottom, back], [left, bottom, back], shade(color, 0.55), null, glow);
    }
    function cushion(x, y, z, width, height, thickness, color, horizontal = false) {
      const detailed = !horizontal && height > 0.2;
      const segments = detailed ? 20 : 12;
      const rings = detailed
        ? [[1, 0], [0.94, 0.42], [0.70, 0.53], [0, 0.56]]
        : [[1, 0], [0.92, 0.45], [0, 0.56]];
      function point(index, radius, depth, side) {
        const angle = index * Math.PI * 2 / segments;
        const c = Math.cos(angle), s = Math.sin(angle);
        const a = Math.sign(c) * Math.abs(c) ** 0.5 * width / 2 * radius;
        const b = Math.sign(s) * Math.abs(s) ** 0.5 * height / 2 * radius;
        const bulge = depth * thickness * side;
        const rim = radius > 0.97 ? 0.92 : radius > 0.90 ? 0.38 : 0.10;
        const normal = [c * rim, s * rim, side * Math.sqrt(1 - rim * rim)];
        return {
          position: horizontal ? [x + a, y + bulge, z + b] : [x + a, y + b, z + bulge + b * 0.16],
          normal: horizontal ? [normal[0], normal[2], normal[1]] : normal,
          uv: [a / width + 0.5, b / height + 0.5]
        };
      }
      function triangle(a, b, c, side) {
        const points = (side > 0) !== horizontal ? [a, b, c] : [a, c, b];
        for (const p of points) add(p.position, color, p.uv, 4, p.normal);
      }
      for (const side of [-1, 1]) {
        for (let ring = 0; ring < rings.length - 1; ring++) {
          const [outerRadius, outerDepth] = rings[ring];
          const [innerRadius, innerDepth] = rings[ring + 1];
          for (let index = 0; index < segments; index++) {
            const a = point(index, outerRadius, outerDepth, side);
            const b = point(index + 1, outerRadius, outerDepth, side);
            const c = point(index + 1, innerRadius, innerDepth, side);
            const d = point(index, innerRadius, innerDepth, side);
            triangle(a, b, c, side);
            if (innerRadius) triangle(a, c, d, side);
          }
        }
      }
    }

    const { wood, fabric, screen, rows, treads, width, ceiling, length, pitch } = hall;
    const wallX = width / 2;
    const floorColor = [0.117, 0.114, 0.112];
    const wall = [0.093, 0.092, 0.100];
    const dark = [0.041, 0.043, 0.048];
    const brass = [0.57, 0.38, 0.21];
    const amber = [1.0, 0.84, 0.62];
    const stepLight = [0.67, 0.43, 0.23];
    box(0, -0.13, length / 2, width + 0.1, 0.25, length, floorColor);
    box(0, ceiling / 2, 0.15, width + 0.2, ceiling, 0.3, [0.095, 0.092, 0.088]);
    box(0, ceiling / 2, length, width + 0.2, ceiling, 0.23, wall);
    box(0, ceiling, length / 2, width + 0.2, 0.28, length, [0.048, 0.052, 0.062]);
    box(0, 0.15, 1.39, width * 0.91, 0.32, 1.87, [0.15, 0.14, 0.13]);
    box(0, 0.22, 2.34, width * 0.91, 0.04, 0.026, brass);

    for (const side of [-1, 1]) {
      box(side * wallX, ceiling / 2, length / 2, 0.25, ceiling, length, wall);
      const trimX = (wallX + screen.width / 2) / 2;
      box(side * trimX, ceiling / 2, 0.40, wallX - screen.width / 2 - 0.22, ceiling * 0.82, 0.23, wood);
      for (let z = 1.28; z < length - 0.65; z += 1.16) {
        const base = treads.find(tread => z < tread.end).height;
        const panelHeight = ceiling - base - 0.45;
        const lightHeight = Math.min(panelHeight - 0.4, 4.7 + ceiling * 0.22);
        if (lightHeight <= 0) continue;
        const y = base + 0.42 + lightHeight / 2;
        box(side * (wallX - 0.20), base + panelHeight / 2, z, 0.25, panelHeight, 0.94, shade(wood, 0.68));
        box(side * (wallX - 0.36), y, z - 0.45, 0.075, lightHeight + 0.07, 0.18, brass);
        box(side * (wallX - 0.42), y, z - 0.45, 0.042, lightHeight, 0.064, amber, 2);
      }
      for (let z = 3.8; z < length - 0.8; z += 4.25) {
        const x = side * wallX * 0.44;
        box(x, ceiling - 0.19, z, 0.25, 0.11, 0.25, dark);
        box(x, ceiling - 0.252, z, 0.10, 0.018, 0.10, amber, 2);
      }
      box(side * (wallX - 0.60), ceiling - 0.31, length / 2, 0.07, 0.05, length - 1.0, [0.49, 0.37, 0.22]);
      box(side * trimX, ceiling / 2, 0.55, 0.037, ceiling * 0.70, 0.037, brass);
    }

    function screenSurface(border, offset, color, textured) {
      const pieces = screen.curve ? 24 : 1;
      const halfWidth = screen.width / 2 + border;
      const low = screen.bottom - border;
      const high = screen.bottom + screen.height + border;
      const depth = x => screen.z + screen.curve * (x / halfWidth) ** 2 + offset;
      for (let index = 0; index < pieces; index++) {
        const u0 = index / pieces, u1 = (index + 1) / pieces;
        const x0 = halfWidth * (2 * u0 - 1), x1 = halfWidth * (2 * u1 - 1);
        const z0 = depth(x0), z1 = depth(x1);
        quad([x0, low, z0], [x1, low, z1], [x1, high, z1], [x0, high, z0], color, textured ? [u0, u1] : undefined);
      }
    }
    screenSurface(0.20, -0.035, dark, false);
    screenSurface(0, 0, [1, 1, 1], true);

    for (const [index, row] of rows.entries()) {
      if (index === 0) continue;
      const { start, end, height } = treads[index];
      const treadColor = shade(floorColor, index % 2 === 0 ? 1.13 : 0.92);
      box(0, height / 2, (start + end) / 2, width - 0.30, height, end - start, treadColor);
      box(0, height - 0.016, start - 0.006, width - 0.43, 0.025, 0.026, [0.23, 0.19, 0.126]);
      const aisles = [];
      for (const [column, seat] of row.entries()) {
        const next = row[column + 1];
        if (next && next.slot - seat.slot > 1) {
          aisles.push([(seat.x + next.x) / 2, next.x - seat.x - pitch]);
          box((seat.x + next.x) / 2, height + 0.007, start + 0.024,
            next.x - seat.x - pitch, 0.014, 0.038, stepLight, 3);
        }
      }
      const rise = height - treads[index - 1].height;
      const subdivisions = Math.ceil(rise / 0.18);
      for (const [x, aisleWidth] of aisles) {
        for (let step = 1; step < subdivisions; step++) {
          const stepHeight = rise * step / subdivisions;
          const depth = hall.spacing * 0.44 / subdivisions;
          const z = start - depth * (subdivisions - step) + depth / 2;
          box(x, treads[index - 1].height + stepHeight / 2, z,
            aisleWidth * 0.90, stepHeight, depth + 0.004, floorColor);
          box(x, treads[index - 1].height + stepHeight + 0.005, z - depth / 2,
            aisleWidth * 0.80, 0.009, 0.025, stepLight, 3);
        }
      }
    }
    const rowEnds = [vertices.length / 12];
    const seatRanges = new Map();
    for (const [index, row] of rows.entries()) {
      for (const seat of row) {
        const seatStart = vertices.length / 12;
        const { x, z, floor } = seat;
        const charcoal = fabric[0] * 0.2126 + fabric[1] * 0.7152 + fabric[2] * 0.0722;
        const textile = shade([charcoal * 0.79, charcoal * 0.78, charcoal * 0.76], index % 2 === 0 ? 1.08 : 0.95);
        const chairWidth = pitch * 0.79;
        const cushionDepth = 0.60;
        box(x, floor + 0.16, z, chairWidth * 0.62, 0.34, 0.38, dark);
        // A shallow contact patch anchors each chair to its tread.
        quad([x - pitch * 0.44, floor + 0.004, z - 0.40],
          [x - pitch * 0.44, floor + 0.004, z + 0.46],
          [x + pitch * 0.44, floor + 0.004, z + 0.46],
          [x + pitch * 0.44, floor + 0.004, z - 0.40], [0.028, 0.029, 0.030]);
        cushion(x, floor + 0.43, z - 0.08, chairWidth - 0.04, cushionDepth, 0.18, textile, true);
        cushion(x, floor + 0.75, z + 0.29, chairWidth, 0.66, 0.17, textile);
        cushion(x, floor + 0.95, z + 0.32, chairWidth * 0.73, 0.16, 0.19, shade(textile, 1.08));
        for (const direction of [-1, 1]) {
          cushion(x + direction * chairWidth * 0.50, floor + 0.58, z - 0.06, 0.065, cushionDepth - 0.09, 0.10, dark, true);
        }
        seatRanges.set(seat.id, [seatStart, vertices.length / 12 - seatStart]);
      }
      rowEnds.push(vertices.length / 12);
    }
    return { vertices: new Float32Array(vertices), rowEnds, seatRanges };
  }

  function makeFilmFrame(screen, image) {
    const { t, isEnglish } = CinemaLanguage;
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 428;
    const ctx = canvas.getContext('2d');
    const sky = ctx.createLinearGradient(0, 0, 0, 428);
    sky.addColorStop(0, '#10242d');
    sky.addColorStop(0.55, '#356166');
    sky.addColorStop(1, '#191d20');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, 1024, 428);

    let seed = 8251;
    const random = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };
    for (let index = 0; index < 210; index++) {
      const x = random() * 1024, y = random() * 261;
      ctx.fillStyle = `rgba(221,232,222,${0.12 + random() * 0.55})`;
      ctx.fillRect(x, y, index % 17 === 0 ? 2 : 1, 1);
    }
    const glow = ctx.createRadialGradient(740, 150, 19, 740, 150, 150);
    glow.addColorStop(0, '#d2e2b972');
    glow.addColorStop(1, '#d2e2b900');
    ctx.fillStyle = glow;
    ctx.fillRect(570, 0, 340, 325);
    const moon = ctx.createLinearGradient(720, 61, 793, 244);
    moon.addColorStop(0, '#f7e8bd');
    moon.addColorStop(1, '#729e94');
    ctx.beginPath();
    ctx.arc(740, 151, 82, 0, Math.PI * 2);
    ctx.fillStyle = moon;
    ctx.fill();

    function ridge(points, color) {
      ctx.beginPath();
      ctx.moveTo(0, points[0][1]);
      for (const [x, y] of points) ctx.lineTo(x, y);
      ctx.lineTo(1024, 428);
      ctx.lineTo(0, 428);
      ctx.closePath();
      ctx.fillStyle = color;
      ctx.fill();
    }
    ridge([[0, 242], [115, 184], [170, 226], [241, 216], [306, 262], [419, 214], [504, 242],
      [616, 222], [659, 258], [767, 227], [852, 253], [960, 185], [1024, 207]], '#406564');
    ridge([[0, 223], [94, 232], [167, 190], [280, 261], [360, 287], [459, 294], [530, 278],
      [625, 305], [725, 292], [805, 266], [888, 228], [1024, 249]], '#28484a');
    ridge([[0, 277], [103, 291], [187, 256], [251, 284], [310, 328], [499, 348], [637, 328],
      [742, 334], [832, 288], [943, 279], [1024, 240]], '#173135');
    ridge([[0, 354], [88, 332], [168, 349], [248, 372], [361, 391], [540, 382],
      [736, 369], [873, 338], [1024, 335]], '#0d2329');
    const surface = document.createElement('canvas');
    surface.width = 1024;
    surface.height = Math.round(surface.width * screen.height / screen.width);
    const projection = surface.getContext('2d');
    projection.fillStyle = '#071012';
    projection.fillRect(0, 0, surface.width, surface.height);
    const imageWidth = surface.width * screen.image.width / screen.width;
    const imageHeight = surface.height * screen.image.height / screen.height;
    const left = (surface.width - imageWidth) / 2;
    const top = (surface.height - imageHeight) / 2;
    const picture = image ?? canvas;
    const sourceWidth = picture.naturalWidth || picture.width;
    const sourceHeight = picture.naturalHeight || picture.height;
    const scale = image ? Math.min(imageWidth / sourceWidth, imageHeight / sourceHeight) : Math.max(imageWidth / sourceWidth, imageHeight / sourceHeight);
    projection.save();
    projection.beginPath();
    projection.rect(left, top, imageWidth, imageHeight);
    projection.clip();
    projection.drawImage(picture, (surface.width - sourceWidth * scale) / 2,
      (surface.height - sourceHeight * scale) / 2, sourceWidth * scale, sourceHeight * scale);
    if (!image) {
    projection.fillStyle = '#e9f0d6';
    projection.font = '600 54px system-ui, Microsoft YaHei, sans-serif';
    projection.fillText(t('filmName'), left + imageWidth * 0.085, top + imageHeight * 0.43, imageWidth * 0.8);
    if (!isEnglish()) {
      projection.fillStyle = '#d6e8d4';
      projection.font = '500 17px system-ui, sans-serif';
      projection.letterSpacing = '5px';
      projection.fillText('ECHOES OF ORBIT', left + imageWidth * 0.09, top + imageHeight * 0.43 + 37);
    }
    }
    projection.restore();
    projection.font = '500 23px system-ui, Microsoft YaHei, sans-serif';
    projection.textAlign = 'center';
    projection.textBaseline = 'alphabetic';
    projection.strokeStyle = '#0a1818';
    projection.lineWidth = 4;
    projection.fillStyle = '#f7f4df';
    const cue = t('filmCue');
    const subtitleY = surface.height * (1 - (subtitleHeight(screen) - screen.bottom) / screen.height);
    projection.strokeText(cue, surface.width / 2, subtitleY);
    projection.fillText(cue, surface.width / 2, subtitleY);
    return surface;
  }

  function create(canvas) {
    const gl = canvas.getContext('webgl', { alpha: false, antialias: false });
    if (!gl) throw new Error('WebGL unavailable');
    function shader(type, source) {
      const result = gl.createShader(type);
      gl.shaderSource(result, source);
      gl.compileShader(result);
      if (!gl.getShaderParameter(result, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(result));
      return result;
    }
    const vertex = shader(gl.VERTEX_SHADER, `
      attribute vec3 position;
      attribute vec3 color;
      attribute vec2 uv;
      attribute float textured;
      attribute vec3 normal;
      uniform vec3 eye, right, up, forward;
      uniform vec2 scale;
      varying vec3 tint, worldPosition, worldNormal;
      varying vec2 texCoord;
      varying float useTexture, depthFromSeat;
      void main() {
        vec3 delta = position - eye;
        float depth = dot(delta, forward);
        gl_Position = vec4(dot(delta, right) * scale.x, dot(delta, up) * scale.y,
          depth * 1.0016 - 0.1601, depth);
        tint = color;
        worldPosition = position;
        worldNormal = normal;
        texCoord = uv;
        useTexture = textured;
        depthFromSeat = depth;
      }
    `);
    const fragment = shader(gl.FRAGMENT_SHADER, `
      precision mediump float;
      uniform sampler2D film;
      uniform float wallScale, screening, screenHeight, warmth;
      uniform vec3 screenPatches[6];
      uniform vec3 screenGeometry;
      uniform float bounceStrength;
      uniform float highlight;
      uniform highp vec3 eye;
      varying vec3 tint, worldPosition, worldNormal;
      varying vec2 texCoord;
      varying float useTexture, depthFromSeat;
      vec3 screenSpill(vec3 position, vec3 normal) {
        vec3 radiance = vec3(0.0);
        for (int index = 0; index < 6; index++) {
          float column = float(index - (index / 3) * 3);
          float row = float(index / 3);
          vec3 emitter = vec3(((column + 0.5) / 3.0 - 0.5) * screenGeometry.x,
            screenHeight + (0.5 - (row + 0.5) / 2.0) * screenGeometry.y, screenGeometry.z);
          vec3 delta = emitter - position;
          float distanceSquared = max(dot(delta, delta), 1.0);
          vec3 direction = delta * inversesqrt(distanceSquared);
          float incidence = max(0.0, dot(normal, direction));
          float emission = max(0.0, -direction.z);
          float area = screenGeometry.x * screenGeometry.y / 6.0;
          radiance += screenPatches[index] * incidence * emission * min(0.6, area / distanceSquared);
        }
        return radiance * bounceStrength * mix(0.65, 1.25, screening);
      }
      void main() {
        vec3 base;
        if (useTexture > 3.5) {
          vec3 n = normalize(worldNormal);
          vec3 screenDirection = normalize(vec3(-worldPosition.x, screenHeight - worldPosition.y, -worldPosition.z));
          vec3 ceilingDirection = normalize(vec3(0.15, 1.0, 0.35));
          float diffuse = max(0.0, dot(n, screenDirection));
          float overheadLight = max(0.0, dot(n, ceilingDirection));
          float nearScreen = exp(-max(0.0, worldPosition.z) * 0.045);
          vec3 viewDirection = normalize(eye - worldPosition);
          vec3 halfDirection = normalize(screenDirection + viewDirection);
          float sheen = pow(max(0.0, dot(n, halfDirection)), 18.0) * 0.10;
          float rim = pow(1.0 - max(0.0, dot(n, viewDirection)), 3.0) * 0.035;
          float weave = sin(texCoord.x * 460.0) * sin(texCoord.y * 380.0);
          float edge = min(min(texCoord.x, 1.0 - texCoord.x), min(texCoord.y, 1.0 - texCoord.y));
          float seam = 1.0 - 0.14 * exp(-pow((edge - 0.045) * 180.0, 2.0));
          float ambient = mix(0.52, 0.15, screening);
          base = tint * (ambient + overheadLight * mix(0.50, 0.08, screening) + diffuse * nearScreen * 0.64);
          base *= mix(vec3(1.0), vec3(1.06, 0.94, 0.79), warmth);
          float sideGlow = smoothstep(0.1, 0.95, abs(worldPosition.x) * wallScale);
          base += vec3(0.030, 0.020, 0.009) * sideGlow * overheadLight * warmth * (1.0 - screening * 0.8);
          base *= seam * (1.0 + weave * 0.025 / (1.0 + depthFromSeat * 0.3));
          base += mix(vec3(0.82, 0.85, 0.89), vec3(0.96, 0.87, 0.73), warmth) * (sheen * nearScreen + rim) * mix(1.0, 0.46, screening);
          base += screenSpill(worldPosition, n) * (tint + 0.10) * 0.9;
        } else if (useTexture > 2.5) {
          base = tint * mix(1.24, 0.62, screening);
        } else if (useTexture > 1.5) {
          base = tint * mix(1.24, 0.15, screening);
        } else if (useTexture > 0.5) {
          base = texture2D(film, texCoord).rgb * 1.12;
        } else {
          float screenLight = exp(-max(0.0, worldPosition.z) * 0.072);
          float wallLight = smoothstep(0.34, 1.0, abs(worldPosition.x) * wallScale);
          float bands = 0.65 + 0.35 * cos((worldPosition.z - 0.83) * 5.4165);
          float roomLight = 0.77 + 0.28 * screenLight + 0.30 * wallLight;
          vec3 n = normalize(worldNormal);
          float surfaceLight = 0.66 + 0.34 * max(0.0, dot(n, normalize(vec3(0.2, 1.0, -0.3))));
          base = tint * mix(roomLight, 0.25 + 0.40 * screenLight, screening) * surfaceLight;
          base *= mix(vec3(1.0), vec3(1.04, 0.96, 0.84), warmth);
          base += vec3(0.030, 0.044, 0.058) * screenLight;
          base += mix(vec3(0.022), vec3(0.069, 0.046, 0.024), warmth) * wallLight * bands * (1.0 - 0.88 * screening);
          base += screenSpill(worldPosition, n) * (tint + 0.08) * 0.75;
          float nearby = exp(-max(0.0, depthFromSeat) * 0.14);
          float carpet = sin(worldPosition.x * 150.0) * sin(worldPosition.z * 135.0);
          float panels = sin(worldPosition.y * 180.0) * sin(worldPosition.z * 140.0);
          base *= 1.0 + nearby * 0.032 * mix(panels, carpet, abs(n.y));
          float haze = clamp(depthFromSeat * 0.004, 0.0, 0.15);
          base = mix(base, vec3(0.049, 0.055, 0.066), haze);
        }
        if (highlight > 0.5 && useTexture > 3.5) {
          float edge = min(min(texCoord.x, 1.0-texCoord.x), min(texCoord.y, 1.0-texCoord.y));
          vec3 ink = highlight > 1.5 ? vec3(0.88,0.90,0.92) : vec3(0.46,0.52,0.58);
          base = mix(base, ink, highlight > 1.5 ? 0.18 : 0.50);
          base = mix(base, ink, 1.0-smoothstep(0.025,0.055,edge));
        }
        gl_FragColor = vec4(base, 1.0);
      }
    `);
    const program = gl.createProgram();
    gl.attachShader(program, vertex);
    gl.attachShader(program, fragment);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program));
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    for (const [name, size, offset] of [['position', 3, 0], ['color', 3, 3], ['uv', 2, 6], ['textured', 1, 8], ['normal', 3, 9]]) {
      const location = gl.getAttribLocation(program, name);
      gl.enableVertexAttribArray(location);
      gl.vertexAttribPointer(location, size, gl.FLOAT, false, 48, offset * 4);
    }
    const uniforms = Object.fromEntries(['eye', 'right', 'up', 'forward', 'scale', 'film', 'wallScale', 'screening', 'screenHeight', 'warmth', 'screenGeometry', 'bounceStrength', 'screenPatches[0]']
      .map(name => [name, gl.getUniformLocation(program, name)]));
    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.uniform1i(uniforms.film, 0);
    gl.enable(gl.DEPTH_TEST);
    gl.enable(gl.CULL_FACE);
    gl.clearColor(0.025, 0.025, 0.028, 1);

    const highlightUniform = gl.getUniformLocation(program, 'highlight');
    let rowEnds, seatRanges;
    let renderedHall;
    let renderedEnglish;
    let filmImage;
    let filmRevision = 0;
    let renderedRevision = -1;
    let camera;
    const roomAssets = new Map();
    function setHall(hall) {
      const english = document.documentElement.lang;
      if (renderedHall === hall && renderedEnglish === english && renderedRevision === filmRevision) return;
      const assets = roomAssets.get(hall) ?? { mesh: buildRoom(hall), frames: new Map() };
      roomAssets.delete(hall);
      roomAssets.set(hall, assets);
      if (roomAssets.size > 3) roomAssets.delete(roomAssets.keys().next().value);
      const { mesh, frames } = assets;
      if (renderedHall !== hall) {
        gl.bufferData(gl.ARRAY_BUFFER, mesh.vertices, gl.STATIC_DRAW);
        gl.uniform1f(uniforms.wallScale, 2 / hall.width);
        gl.uniform1f(uniforms.screenHeight, hall.screen.bottom + hall.screen.height / 2);
        gl.uniform3f(uniforms.screenGeometry, hall.screen.width, hall.screen.height, hall.screen.z);
        rowEnds = mesh.rowEnds;
        seatRanges = mesh.seatRanges;
      }
      if (!frames.has(english)) frames.set(english, makeFilmFrame(hall.screen, filmImage));
      const frame = frames.get(english);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, frame);
      // Six area samples are computed only when the image/hall/language changes.
      const sampler = document.createElement('canvas');
      sampler.width = 24;
      sampler.height = 16;
      const context = sampler.getContext('2d', { willReadFrequently: true });
      context.drawImage(frame, 0, 0, 24, 16);
      const pixels = context.getImageData(0, 0, 24, 16).data;
      const colors = new Float32Array(18);
      for (let y = 0; y < 16; y++) for (let x = 0; x < 24; x++) {
        const patch = Math.floor(y / 8) * 3 + Math.floor(x / 8);
        for (let channel = 0; channel < 3; channel++) colors[patch * 3 + channel] += Math.pow(pixels[(y * 24 + x) * 4 + channel] / 255, 2.2) / 64;
      }
      gl.uniform3fv(uniforms['screenPatches[0]'], colors);
      renderedHall = hall;
      renderedEnglish = english;
      renderedRevision = filmRevision;
    }

    function draw(hall, pose, moving, seat, screening = 0, screenBounce = true, selected = new Set(), hovered) {
      const { clientWidth, clientHeight } = canvas;
      if (!clientWidth || !clientHeight || gl.isContextLost()) return;
      setHall(hall);
      const displayRatio = window.devicePixelRatio || 1;
      const ratio = moving
        ? Math.min(displayRatio, Math.sqrt(126000 / (clientWidth * clientHeight)))
        : Math.min(1.75, Math.max(1.12, displayRatio));
      const width = Math.max(1, Math.round(clientWidth * ratio));
      const height = Math.max(1, Math.round(clientHeight * ratio));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      gl.viewport(0, 0, width, height);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      const { x, y, z, yaw, pitch, lens, zoom, overhead } = pose;
      const sin = Math.sin(yaw), cos = Math.cos(yaw);
      const aspect = clientWidth / clientHeight;
      const wideMagnification = Math.min(1 / Math.tan(lens / 2), (1.12 - overhead * 0.14) * aspect);
      // A comfortable framing preset, not a physiological model of human vision.
      // Bound both axes: a portrait display crops horizontally rather than widening vertically.
      const naturalMagnification = Math.max(1 / Math.tan(Math.PI / 6), aspect / Math.tan(35 * Math.PI / 180));
      const natural = Math.max(0, Math.min(1, pose.natural ?? 0));
      const magnification = zoom * (wideMagnification + (naturalMagnification - wideMagnification) * natural);
      const pitchSin = Math.sin(pitch), pitchCos = Math.cos(pitch);
      const forward = [sin * pitchCos, pitchSin, -cos * pitchCos];
      const right = [cos, 0, sin];
      const up = [-sin * pitchSin, pitchCos, cos * pitchSin];
      gl.uniform3f(uniforms.eye, x, y, z);
      gl.uniform3f(uniforms.forward, ...forward);
      gl.uniform3f(uniforms.right, ...right);
      gl.uniform3f(uniforms.up, ...up);
      gl.uniform2f(uniforms.scale, magnification / aspect, magnification);
      gl.uniform1f(uniforms.screening, screening);
      gl.uniform1f(uniforms.bounceStrength, screenBounce ? 1 : 0);
      gl.uniform1f(uniforms.warmth, 1 - Math.max(0, Math.min(1, overhead)));
      // A row whose whole bounding box is behind the camera contributes no pixels.
      let visibleRows = hall.rows.length;
      if (forward[2] < -0.01) {
        const horizontalReach = Math.abs(forward[0]) * (hall.width / 2 + Math.abs(x));
        const verticalReach = Math.max(-y * forward[1], (hall.ceiling - y) * forward[1]);
        const backLimit = z - (horizontalReach + verticalReach) / forward[2];
        const firstHidden = hall.rows.findIndex(([seat]) => seat.z - hall.spacing / 2 > backLimit);
        if (firstHidden >= 0) visibleRows = firstHidden;
      }
      gl.uniform1f(highlightUniform, 0);
      gl.drawArrays(gl.TRIANGLES, 0, rowEnds[visibleRows]);
      gl.depthFunc(gl.LEQUAL);
      for (const id of new Set([...selected, hovered].filter(Boolean))) {
        const range = seatRanges.get(id);
        if (!range) continue;
        gl.uniform1f(highlightUniform, id === hovered ? 2 : 1);
        gl.drawArrays(gl.TRIANGLES, ...range);
      }
      gl.depthFunc(gl.LESS);
      gl.uniform1f(highlightUniform, 0);
      camera = { hall, eye: [x, y, z], forward, right, up, aspect, magnification, visibleRows };

      if (!seat || overhead < 0.08) return;
      const dx = seat.x - x, dy = seat.floor + 1.16 - y, dz = seat.z + 0.23 - z;
      const depth = dx * forward[0] + dy * forward[1] + dz * forward[2];
      if (depth < 0.4) return;
      const horizontal = (dx * cos + dz * sin) * magnification / (aspect * depth);
      const vertical = (dx * up[0] + dy * up[1] + dz * up[2]) * magnification / depth;
      if (Math.abs(horizontal) > 0.93 || Math.abs(vertical) > 0.9) return;
      return { x: (horizontal + 1) * clientWidth / 2, y: (1 - vertical) * clientHeight / 2 };
    }

    function rayDistance(eye, ray, minimum, maximum) {
      let near = 0.08, far = Infinity;
      for (let axis = 0; axis < 3; axis++) {
        if (Math.abs(ray[axis]) < 1e-7) {
          if (eye[axis] < minimum[axis] || eye[axis] > maximum[axis]) return Infinity;
          continue;
        }
        const a = (minimum[axis] - eye[axis]) / ray[axis];
        const b = (maximum[axis] - eye[axis]) / ray[axis];
        near = Math.max(near, Math.min(a, b));
        far = Math.min(far, Math.max(a, b));
        if (far < near) return Infinity;
      }
      return near;
    }

    function pickSeat(hall, clientX, clientY, ignore) {
      if (!camera || camera.hall !== hall) return;
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const { eye, forward, right, up, aspect, magnification, visibleRows } = camera;
      const horizontal = (2 * (clientX - rect.left) / rect.width - 1) * aspect / magnification;
      const vertical = (1 - 2 * (clientY - rect.top) / rect.height) / magnification;
      const ray = forward.map((value, axis) => value + right[axis] * horizontal + up[axis] * vertical);
      let nearest = Infinity, hit;
      const backHalfWidth = hall.pitch * 0.395;
      const cushionHalfWidth = hall.pitch * 0.46;
      for (let index = 0; index < visibleRows; index++) {
        for (const seat of hall.rows[index]) {
          if (seat.id === ignore) continue;
          const back = rayDistance(eye, ray, [seat.x - backHalfWidth, seat.floor + 0.42, seat.z + 0.16],
            [seat.x + backHalfWidth, seat.floor + 1.08, seat.z + 0.45]);
          const cushion = rayDistance(eye, ray, [seat.x - cushionHalfWidth, seat.floor + 0.34, seat.z - 0.38],
            [seat.x + cushionHalfWidth, seat.floor + 0.62, seat.z + 0.23]);
          const distance = Math.min(back, cushion);
          if (distance < nearest) {
            nearest = distance;
            hit = seat;
          }
        }
      }
      return hit;
    }

    function setFilmImage(image) {
      filmImage = image;
      filmRevision++;
      for (const assets of roomAssets.values()) assets.frames.clear();
    }
    return { draw, pickSeat, setFilmImage };
  }

  function withExtraClearance(hall, extraClearance) {
    return configure({ ...hall, extraClearance });
  }

  return { halls, sightline, strength, withExtraClearance, create };
})();
