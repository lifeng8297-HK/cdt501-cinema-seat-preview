const ExitGuide = (() => {
  function exits(hall) {
    if (Array.isArray(hall.exits)) return hall.exits.filter(exit => !exit.blocked && Number.isFinite(exit.x) && Number.isFinite(exit.z));
    const edge = hall.width / 2 - 0.65;
    const front = hall.screen.z + 2.65;
    const back = hall.length - 0.85;
    return [
      { id: 'A', x: -edge, z: front, towardScreen: true },
      { id: 'B', x: edge, z: front, towardScreen: true },
      { id: 'C', x: -edge, z: back, towardScreen: false },
      { id: 'D', x: edge, z: back, towardScreen: false }
    ];
  }

  function route(hall, seat) {
    if (!seat) return null;
    const gapZ = seat.z - Math.min(0.46, hall.spacing * 0.43);
    const candidates = exits(hall).map(exit => ({
      exit, distance: seat.z - gapZ + Math.abs(seat.x - exit.x) + Math.abs(gapZ - exit.z),
      points: [[seat.x, seat.z], [seat.x, gapZ], [exit.x, gapZ], [exit.x, exit.z]]
    }));
    return candidates.length ? candidates.reduce((best, candidate) => candidate.distance < best.distance ? candidate : best) : null;
  }

  function draw(canvas, hall, seats, active, path, progress = 1, lineProgress = progress) {
    const { clientWidth: width, clientHeight: height } = canvas;
    if (!width || !height) return;
    const dpi = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpi);
    canvas.height = Math.round(height * dpi);
    const ctx = canvas.getContext('2d');
    ctx.scale(dpi, dpi);
    const scale = Math.min((width - 42) / hall.width, (height - 48) / hall.length);
    const left = (width - hall.width * scale) / 2;
    const top = (height - hall.length * scale) / 2;
    const point = (x, z) => [width / 2 + x * scale, top + z * scale];
    const center = (x, y, radius, color) => {
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, 2 * Math.PI);
      ctx.fillStyle = color;
      ctx.fill();
    };

    ctx.fillStyle = '#242424';
    ctx.fillRect(left, top, hall.width * scale, hall.length * scale);
    ctx.strokeStyle = '#5b5b5b';
    ctx.strokeRect(left, top, hall.width * scale, hall.length * scale);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '12px system-ui, sans-serif';
    ctx.fillStyle = '#c6c6c6';
    ctx.fillText(CinemaLanguage.t('screen'), width / 2, top - 11);
    ctx.fillRect(width / 2 - hall.screen.width * scale / 2, top + 4, hall.screen.width * scale, 2);

    const seatSize = Math.max(1.5, hall.pitch * scale * 0.74);
    for (const row of hall.rows) {
      for (const seat of row) {
        const [x, y] = point(seat.x, seat.z);
        ctx.fillStyle = '#696969';
        ctx.fillRect(x - seatSize / 2, y - seatSize / 2, seatSize, seatSize);
      }
    }

    const marks = seats.map(seat => point(seat.x, seat.z));
    for (const [x, z] of marks) center(x, z, 3, '#f1f1f1');
    const track = path ? path.points.map(([x, z]) => point(x, z)) : [];
    const partial = [];
    let remaining = path ? path.distance * Math.max(0, Math.min(1, lineProgress)) : 0;
    if (path) partial.push(track[0]);
    let direction = [0, -1];
    if (path) for (let index = 1; index < path.points.length; index++) {
      const a = path.points[index-1], b = path.points[index];
      const length = Math.hypot(b[0]-a[0], b[1]-a[1]);
      if (!length) continue;
      const fraction = Math.min(1, remaining / length);
      partial.push([track[index-1][0]+(track[index][0]-track[index-1][0])*fraction, track[index-1][1]+(track[index][1]-track[index-1][1])*fraction]);
      direction = [(b[0]-a[0])/length, (b[1]-a[1])/length];
      remaining -= length;
      if (remaining <= 0) break;
    }
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    if (partial.length) ctx.moveTo(...partial[0]);
    for (const position of partial.slice(1)) ctx.lineTo(...position);
    ctx.lineWidth = 6;
    ctx.strokeStyle = '#1d1d1d';
    ctx.stroke();
    // Stroke the route before the arrow starts its own canvas path.
    ctx.lineWidth = 3.5;
    ctx.strokeStyle = '#eeeeee';
    ctx.stroke();

    if (path && progress < 1 && partial.length > 1) {
      let arrowRemaining = path.distance * Math.max(0, progress);
      let position = track[0];
      for (let index = 1; index < path.points.length; index++) {
        const a = path.points[index-1], b = path.points[index];
        const length = Math.hypot(b[0]-a[0], b[1]-a[1]);
        if (!length) continue;
        const fraction = Math.min(1, arrowRemaining / length);
        position = [track[index-1][0]+(track[index][0]-track[index-1][0])*fraction, track[index-1][1]+(track[index][1]-track[index-1][1])*fraction];
        direction = [(b[0]-a[0])/length, (b[1]-a[1])/length];
        arrowRemaining -= length;
        if (arrowRemaining <= 0) break;
      }
      const [x,y] = position;
      ctx.save(); ctx.translate(x,y); ctx.rotate(Math.atan2(direction[1], direction[0]));
      ctx.beginPath(); ctx.moveTo(8,0); ctx.lineTo(-5,-5); ctx.lineTo(-5,5); ctx.closePath();
      ctx.fillStyle = '#f3f3f3'; ctx.fill();
      ctx.strokeStyle = '#202124'; ctx.lineWidth = 1.2; ctx.stroke(); ctx.restore();
    }

    for (const exit of exits(hall)) {
      const [x, y] = point(exit.x, exit.z);
      const selected = exit.id === path?.exit.id;
      ctx.fillStyle = selected ? '#eeeeee' : '#3d3d3d';
      ctx.fillRect(x - 9, y - 9, 18, 18);
      ctx.strokeStyle = selected ? '#f9f9f9' : '#949494';
      ctx.lineWidth = 1;
      ctx.strokeRect(x - 9, y - 9, 18, 18);
      ctx.font = '700 12px system-ui, sans-serif';
      ctx.fillStyle = selected ? '#212121' : '#e8e8e8';
      ctx.fillText(exit.id, x, y);
    }
    if (!active) return;
    const [startX, startY] = point(active.x, active.z);
    center(startX, startY, 5, '#212121');
    center(startX, startY, 3.5, '#eeeeee');
  }

  return { route, draw };
})();
