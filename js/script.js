document.addEventListener("DOMContentLoaded", () => {

    
    const btnCalcularCarb = document.getElementById("btnCalcularCarb");
    const btnLimpiarCarb = document.getElementById("btnLimpiarCarb");
    const resCarburante = document.getElementById("resCarburante");

    if (btnCalcularCarb) {
        btnCalcularCarb.addEventListener("click", () => {
            const reservaInicial = parseFloat(document.getElementById("reservaInicial").value);
            const consumoDiario = parseFloat(document.getElementById("consumoDiario").value);
            const reabastecimiento = parseFloat(document.getElementById("reabastecimiento").value);
            const nivelCritico = parseFloat(document.getElementById("nivelCritico").value);

            // Validaciones básicas [cite: 183]
            if (isNaN(reservaInicial) || isNaN(consumoDiario) || isNaN(reabastecimiento) || isNaN(nivelCritico) ||
                reservaInicial <= 0 || consumoDiario <= 0 || reabastecimiento < 0 || nivelCritico < 0) {
                resCarburante.innerHTML = `<div class="mensaje-error-box"><p style="color:#c62828;">⚠️ Ingrese valores numéricos válidos y positivos.</p></div>`;
                return;
            }

            
            if (consumoDiario <= reabastecimiento) {
                resCarburante.innerHTML = `
                    <div class="tarjeta-resultado animate-fade">
                        <div class="alerta-nivel afectacion-baja">🟩 Sostenible: El reabastecimiento cubre o supera la demanda diaria. El combustible no se agotará.</div>
                    </div>`;
                return;
            }

            
            const consumoNeto = consumoDiario - reabastecimiento;
            
            const diasCriticos = (reservaInicial - nivelCritico) / consumoNeto;
            
            const diasTotales = reservaInicial / consumoNeto;

            let colorClase = diasCriticos <= 10 ? "afectacion-alta" : "afectacion-media";
            let estadoMsg = diasCriticos <= 10 ? "CRÍTICO / ALERTA DE AGOTAMIENTO" : "Moderado";

            resCarburante.innerHTML = `
                <div class="tarjeta-resultado animate-fade">
                    <h4 class="resultado-titulo">⛽ Diagnóstico de Suministro</h4>
                    <div class="resultado-bloque-datos">
                        <p>• <strong>Consumo neto diario:</strong> ${consumoNeto.toFixed(2)} Litros/día</p>
                        <p>• <strong>Días para nivel crítico:</strong> ${diasCriticos.toFixed(1)} días</p>
                        <p>• <strong>Autonomía total:</strong> ${diasTotales.toFixed(1)} días</p>
                    </div>
                    <div class="alerta-nivel ${colorClase}">
                        <strong>🚨 Estado:</strong> ${estadoMsg}
                    </div>
                </div>`;
        });

        btnLimpiarCarb.addEventListener("click", () => {
            document.getElementById("formCarburante").reset();
            resCarburante.innerHTML = `<p class="texto-espera">Ingrese los datos para calcular la duración de la reserva.</p>`;
        });
    }

    
    const btnCalcularAlim = document.getElementById("btnCalcularAlim");
    const btnLimpiarAlim = document.getElementById("btnLimpiarAlim");
    const resAlimentos = document.getElementById("resAlimentos");

    if (btnCalcularAlim) {
        btnCalcularAlim.addEventListener("click", () => {
            const producto = document.getElementById("producto").value;
            const precioAnterior = parseFloat(document.getElementById("precioAnterior").value);
            const precioActual = parseFloat(document.getElementById("precioActual").value);
            const cantidadMensual = parseInt(document.getElementById("cantidadMensual").value);

            if (!producto || isNaN(precioAnterior) || isNaN(precioActual) || isNaN(cantidadMensual) ||
                precioAnterior <= 0 || precioActual <= 0 || cantidadMensual <= 0) {
                resAlimentos.innerHTML = `<div class="mensaje-error-box"><p style="color:#c62828;">⚠️ Complete todos los campos con valores válidos.</p></div>`;
                return;
            }

            // Modelo matemático oficial [cite: 189, 191]
            const incremento = precioActual - precioAnterior;
            const porcentaje = (incremento / precioAnterior) * 100;
            const gastoExtra = incremento * cantidadMensual;

            let colorClase = porcentaje > 40 ? "afectacion-alta" : (porcentaje > 15 ? "afectacion-media" : "afectacion-baja");
            let afectacionText = porcentaje > 40 ? "Alto / Crítico" : (porcentaje > 15 ? "Medio" : "Bajo");

            resAlimentos.innerHTML = `
                <div class="tarjeta-resultado animate-fade">
                    <h4 class="resultado-titulo">🍎 Canasta Familiar: ${producto}</h4>
                    <div class="resultado-bloque-datos">
                        <p>• <strong>Subida por unidad:</strong> ${incremento.toFixed(2)} Bs.</p>
                        <p>• <strong>Porcentaje de aumento:</strong> ${porcentaje.toFixed(2)}%</p>
                    </div>
                    <div class="caja-alerta-extra">
                        <p><strong>Gasto extra al mes:</strong> +${gastoExtra.toFixed(2)} Bs. de presupuesto familiar.</p>
                    </div>
                    <div class="alerta-nivel ${colorClase}">
                        <strong>🚨 Impacto:</strong> ${afectacionText}
                    </div>
                </div>`;
        });

        btnLimpiarAlim.addEventListener("click", () => {
            document.getElementById("formAlimentos").reset();
            resAlimentos.innerHTML = `<p class="texto-espera">Ingrese los datos para evaluar el impacto en la canasta familiar.</p>`;
        });
    }

                                
    const btnCalcularTrans = document.getElementById("btnCalcularTrans");
    const btnLimpiarTrans = document.getElementById("btnLimpiarTrans");
    const resTransporte = document.getElementById("resTransporte");

    if (btnCalcularTrans) {
        btnCalcularTrans.addEventListener("click", () => {
            const distanciaNormal = parseFloat(document.getElementById("distanciaNormal").value);
            const distanciaDesvio = parseFloat(document.getElementById("distanciaDesvio").value);
            const costoKm = parseFloat(document.getElementById("costoKm").value);
            const viajesSemana = parseInt(document.getElementById("viajesSemana").value);

            if (isNaN(distanciaNormal) || isNaN(distanciaDesvio) || isNaN(costoKm) || isNaN(viajesSemana) ||
                distanciaNormal <= 0 || distanciaDesvio <= 0 || costoKm <= 0 || viajesSemana <= 0) {
                resTransporte.innerHTML = `<div class="mensaje-error-box"><p style="color:#c62828;">⚠️ Verifique e ingrese valores positivos en transporte.</p></div>`;
                return;
            }

            
            const gastoNormalSemanal = distanciaNormal * costoKm * viajesSemana;
            const gastoDesvioSemanal = distanciaDesvio * costoKm * viajesSemana;
            const gastoExtraSemanal = gastoDesvioSemanal - gastoNormalSemanal;
            const gastoExtraMensual = gastoExtraSemanal * 4; 

            let colorClase = gastoExtraSemanal > 50 ? "afectacion-alta" : "afectacion-media";

            resTransporte.innerHTML = `
                <div class="tarjeta-resultado animate-fade">
                    <h4 class="resultado-titulo">🚌 Impacto Logístico Vial</h4>
                    <div class="resultado-bloque-datos">
                        <p>• <strong>Costo Normal Semanal:</strong> ${gastoNormalSemanal.toFixed(2)} Bs.</p>
                        <p>• <strong>Costo con Desvíos:</strong> ${gastoDesvioSemanal.toFixed(2)} Bs.</p>
                    </div>
                    <div class="caja-alerta-extra">
                        <p>• <strong>Pérdida Semanal:</strong> +${gastoExtraSemanal.toFixed(2)} Bs.</p>
                        <p>• <strong>Pérdida Mensual Estimada:</strong> <span class="resaltar-dinero">${gastoExtraMensual.toFixed(2)} Bs.</span></p>
                    </div>
                    <div class="alerta-nivel ${colorClase}">
                        <strong>🚨 Alerta por Desvíos:</strong> Sobrecosto Crítico en Movilidad
                    </div>
                </div>`;
        });

        btnLimpiarTrans.addEventListener("click", () => {
            document.getElementById("formTransporte").reset();
            resTransporte.innerHTML = `<p class="texto-espera">Ingrese los datos para calcular el incremento logístico.</p>`;
        });
    }
});