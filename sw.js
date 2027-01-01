    function renderBitacoraReporte() {
      const filtrados = obtenerMovimientosFiltrados();
      const fuenteTarjetas = filtrados.length > 0 ? filtrados : ultimosMovimientos;
      const tbody = document.getElementById("tablaReporte");
      tbody.innerHTML = "";

      let entradas = 0, salidas = 0;
      let oEnt = 0, oSal = 0, oSat = 0;
      let fEnt = 0, fSal = 0, fCom = 0;

      fuenteTarjetas.forEach(m => {
        const val = Number(m.monto || 0);
        const mNeg = norm(m.negocio);
        const mCat = norm(m.categoria);

        if (val >= 0) entradas += val;
        else salidas += Math.abs(val);

        if (mNeg === "osmotec") {
          if (val >= 0) oEnt += val;
          else oSal += Math.abs(val);
          if (mCat === "pago_sat") oSat += Math.abs(val);
        } else if (mNeg === "farmahorro") {
          if (val >= 0) fEnt += val;
          else fSal += Math.abs(val);
          if (mCat === "comision_bac") fCom += Math.abs(val);
        }
      });

      filtrados.forEach(m => {
        const val = Number(m.monto || 0);
        const mNeg = norm(m.negocio);
        const mCat = norm(m.categoria);
        const tr = document.createElement("tr");
        tr.innerHTML = `
          <td class="p-3 whitespace-nowrap">${m.fecha || ""}</td>
          <td class="p-3 uppercase font-bold ${mNeg === "osmotec" ? "text-blue-700" : "text-emerald-700"}">${mNeg}</td>
          <td class="p-3 whitespace-nowrap">${mCat}</td>
          <td class="p-3 uppercase font-semibold">${norm(m.cuenta)}</td>
          <td class="p-3">${m.nota || ""}</td>
          <td class="p-3 text-right whitespace-nowrap font-bold ${val >= 0 ? "text-emerald-700" : "text-red-600"}">${Q(val)}</td>
          <td class="p-3 text-right whitespace-nowrap text-indigo-700">${Number(m.montoSat || 0) > 0 ? Q(m.montoSat) : "-"}</td>
        `;
        tbody.appendChild(tr);
      });

      document.getElementById("repOEntradas").textContent = Q(oEnt);
      document.getElementById("repOSalidas").textContent = Q(oSal);
      document.getElementById("repOSat").textContent = Q(oSat);
      document.getElementById("repONeto").textContent = Q(oEnt - oSal);

      document.getElementById("repFEntradas").textContent = Q(fEnt);
      document.getElementById("repFSalidas").textContent = Q(fSal);
      document.getElementById("repFCom").textContent = Q(fCom);
      document.getElementById("repFNeto").textContent = Q(fEnt - fSal);

      document.getElementById("repEntradas").textContent = Q(entradas);
      document.getElementById("repSalidas").textContent = Q(salidas);
      document.getElementById("repNeto").textContent = Q(entradas - salidas);
      document.getElementById("repCount").textContent = String(filtrados.length);
    }
