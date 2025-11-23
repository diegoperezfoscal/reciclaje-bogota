import React, { useState } from 'react';
import './App.css'; 
import { Leaf, Trash2, Users, Heart, CheckCircle, MapPin, AlertCircle } from 'lucide-react';

export default function ReciclajeBogota() {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    localidad: '',
    telefono: '',
    interes: '',
    mensaje: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50">


      {/* Hero Section */}
      <header className="relative overflow-hidden noise">
        <div className="pattern-dots absolute inset-0 opacity-50" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="fade-in stagger-1">
              <div className="inline-flex items-center gap-2 bg-emerald-100 px-4 py-2 rounded-full mb-6">
                <MapPin size={16} className="text-emerald-700" />
                <span className="text-emerald-800 text-sm font-semibold title-font">BOGOTÁ, COLOMBIA</span>
              </div>
              <h1 className="text-5xl lg:text-7xl font-bold title-font mb-6 leading-tight">
                JUNTOS POR UNA
                <span className="gradient-text block">BOGOTÁ LIMPIA</span>
              </h1>
              <p className="text-xl text-gray-700 mb-8 leading-relaxed">
                Un movimiento comunitario para transformar la gestión de residuos en nuestra ciudad. 
                Porque el cambio empieza desde casa, desde nuestros barrios, desde nosotros.
              </p>
              <div className="flex flex-wrap gap-4">
                <a href="#formulario" className="bg-emerald-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-emerald-700 transition-colors shadow-lg hover:shadow-xl">
                  Únete Ahora
                </a>
                <a href="#problema" className="bg-white text-emerald-700 px-8 py-4 rounded-lg font-semibold hover:bg-emerald-50 transition-colors border-2 border-emerald-600">
                  Conoce Más
                </a>
              </div>
            </div>
            <div className="fade-in stagger-2 relative">
              <div className="floating">
                <div className="bg-white rounded-3xl p-8 shadow-2xl">
                  <div className="grid grid-cols-2 gap-6">
                    <div className="text-center p-6 bg-emerald-50 rounded-2xl">
                      <div className="text-4xl font-bold text-emerald-700 title-font mb-2">8.300</div>
                      <div className="text-sm text-gray-600">Toneladas/día de residuos</div>
                    </div>
                    <div className="text-center p-6 bg-red-50 rounded-2xl">
                      <div className="text-4xl font-bold text-red-600 title-font mb-2">18%</div>
                      <div className="text-sm text-gray-600">Tasa de reciclaje actual</div>
                    </div>
                    <div className="text-center p-6 bg-blue-50 rounded-2xl col-span-2">
                      <div className="text-4xl font-bold text-blue-700 title-font mb-2">+7M</div>
                      <div className="text-sm text-gray-600">Habitantes comprometidos</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Problema Section */}
      <section id="problema" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold title-font mb-4">
              <span className="gradient-text">El Desafío que Enfrentamos</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Bogotá enfrenta una crisis socioambiental que afecta nuestra calidad de vida, 
              salud pública y el futuro de nuestras próximas generaciones.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="card-hover bg-gradient-to-br from-red-50 to-orange-50 p-8 rounded-2xl border border-red-100">
              <AlertCircle className="text-red-600 mb-4" size={48} />
              <h3 className="text-2xl font-bold mb-4 text-gray-800">Contaminación Crítica</h3>
              <p className="text-gray-700 leading-relaxed">
                El relleno Doña Juana contamina aire, suelo y agua. La alta concentración vehicular 
                en avenidas principales excede niveles seguros de material particulado, afectando 
                la salud respiratoria de millones.
              </p>
            </div>

            <div className="card-hover bg-gradient-to-br from-amber-50 to-yellow-50 p-8 rounded-2xl border border-amber-100">
              <Trash2 className="text-amber-600 mb-4" size={48} />
              <h3 className="text-2xl font-bold mb-4 text-gray-800">Gestión Ineficiente</h3>
              <p className="text-gray-700 leading-relaxed">
                Solo el 18% de residuos se reciclan. La falta de separación en la fuente y 
                cultura ciudadana genera miles de toneladas diarias de basura que terminan 
                en el relleno, colapsando su capacidad.
              </p>
            </div>

            <div className="card-hover bg-gradient-to-br from-emerald-50 to-teal-50 p-8 rounded-2xl border border-emerald-100">
              <Leaf className="text-emerald-600 mb-4" size={48} />
              <h3 className="text-2xl font-bold mb-4 text-gray-800">Pérdida de Ecosistemas</h3>
              <p className="text-gray-700 leading-relaxed">
                La expansión urbana reduce zonas verdes y humedales vitales. Las localidades 
                de Kennedy, Bosa y Ciudad Bolívar concentran las mayores carencias ambientales 
                y desigualdad.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Solución Section */}
      <section className="py-20 bg-gradient-to-br from-emerald-600 to-teal-600 text-white noise">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold title-font mb-4">
              Nuestra Propuesta de Cambio
            </h2>
            <p className="text-xl text-emerald-100 max-w-3xl mx-auto">
              Un taller comunitario integral que combina educación, práctica y sostenibilidad 
              para transformar hábitos desde la diversidad social y la interculturalidad.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl border border-white/20">
              <div className="bg-white text-emerald-600 w-16 h-16 rounded-full flex items-center justify-center mb-6 text-2xl font-bold title-font">
                01
              </div>
              <h3 className="text-2xl font-bold mb-4">Educación Intercultural</h3>
              <p className="text-emerald-50 leading-relaxed">
                Espacios de diálogo horizontal integrando saberes de recicladores informales, 
                líderes comunitarios y residentes diversos. Economía circular, crisis de residuos 
                y responsabilidad cívica explicadas de forma accesible.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl border border-white/20">
              <div className="bg-white text-emerald-600 w-16 h-16 rounded-full flex items-center justify-center mb-6 text-2xl font-bold title-font">
                02
              </div>
              <h3 className="text-2xl font-bold mb-4">Práctica Guiada</h3>
              <p className="text-emerald-50 leading-relaxed">
                Centro de reciclaje temporal con ejercicios reales de separación. Guías educativas 
                visuales con códigos de color, rutas locales y estrategias domésticas para todos 
                los niveles educativos.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl border border-white/20">
              <div className="bg-white text-emerald-600 w-16 h-16 rounded-full flex items-center justify-center mb-6 text-2xl font-bold title-font">
                03
              </div>
              <h3 className="text-2xl font-bold mb-4">Grupo Ambiental</h3>
              <p className="text-emerald-50 leading-relaxed">
                Formación de red comunitaria permanente con veedores y multiplicadores. 
                Articulación con programas distritales y organizaciones locales para garantizar 
                continuidad e impacto sostenible.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Guía de Separación */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold title-font mb-4">
              <span className="gradient-text">¿Cómo Separar Correctamente?</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Guía práctica de separación en la fuente. Cada color tiene un propósito.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="card-hover bg-white p-8 rounded-2xl shadow-lg border-4 border-emerald-500">
              <div className="w-20 h-20 bg-emerald-500 rounded-full mx-auto mb-6 flex items-center justify-center">
                <Trash2 className="text-white" size={40} />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-center bin-green title-font">VERDE</h3>
              <h4 className="font-semibold mb-3 text-gray-800">Reciclables:</h4>
              <ul className="space-y-2 text-gray-700">
                <li>✓ Papel y cartón limpio</li>
                <li>✓ Plástico (botellas, envases)</li>
                <li>✓ Vidrio</li>
                <li>✓ Metal y aluminio</li>
                <li>✓ Tetra pak</li>
              </ul>
            </div>

            <div className="card-hover bg-white p-8 rounded-2xl shadow-lg border-4 border-gray-400">
              <div className="w-20 h-20 bg-gray-400 rounded-full mx-auto mb-6 flex items-center justify-center">
                <Trash2 className="text-white" size={40} />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-center bin-gray title-font">GRIS</h3>
              <h4 className="font-semibold mb-3 text-gray-800">No Reciclables:</h4>
              <ul className="space-y-2 text-gray-700">
                <li>✓ Papel higiénico usado</li>
                <li>✓ Servilletas sucias</li>
                <li>✓ Colillas de cigarrillo</li>
                <li>✓ Pañales</li>
                <li>✓ Empaques contaminados</li>
              </ul>
            </div>

            <div className="card-hover bg-white p-8 rounded-2xl shadow-lg border-4 border-gray-800">
              <div className="w-20 h-20 bg-gray-800 rounded-full mx-auto mb-6 flex items-center justify-center">
                <Leaf className="text-white" size={40} />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-center bin-black title-font">NEGRO</h3>
              <h4 className="font-semibold mb-3 text-gray-800">Orgánicos:</h4>
              <ul className="space-y-2 text-gray-700">
                <li>✓ Cáscaras de frutas</li>
                <li>✓ Restos de verduras</li>
                <li>✓ Café y té</li>
                <li>✓ Flores y plantas</li>
                <li>✓ Residuos de comida</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Impacto y Diversidad */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl lg:text-5xl font-bold title-font mb-6">
                <span className="gradient-text">Diversidad como Fortaleza</span>
              </h2>
              <p className="text-xl text-gray-700 mb-6 leading-relaxed">
                Nuestro proyecto reconoce que la riqueza cultural y social de Bogotá es un activo 
                fundamental para el cambio ambiental. La verdadera transformación ocurre cuando 
                diversos saberes y actores convergen con un propósito común.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <CheckCircle className="text-emerald-600 flex-shrink-0 mt-1" size={24} />
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-1">Interculturalidad Activa</h4>
                    <p className="text-gray-600">Integramos experiencias de recicladores, migrantes, indígenas y mestizos en diálogo horizontal.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <CheckCircle className="text-emerald-600 flex-shrink-0 mt-1" size={24} />
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-1">Inclusión Real</h4>
                    <p className="text-gray-600">Visibilizamos y valoramos el trabajo de grupos históricamente excluidos como actores clave del cambio.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <CheckCircle className="text-emerald-600 flex-shrink-0 mt-1" size={24} />
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-1">Justicia Ambiental</h4>
                    <p className="text-gray-600">Priorizamos localidades con mayores carencias ambientales: Kennedy, Bosa, Ciudad Bolívar.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-emerald-100 to-teal-100 p-12 rounded-3xl">
              <div className="space-y-6">
                <div className="bg-white p-6 rounded-2xl shadow-lg">
                  <Users className="text-emerald-600 mb-3" size={32} />
                  <div className="text-2xl font-bold text-gray-800 title-font mb-1">Diversidad</div>
                  <div className="text-gray-600">Adultos, adolescentes, recicladores y líderes comunitarios</div>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-lg">
                  <Heart className="text-red-500 mb-3" size={32} />
                  <div className="text-3xl font-bold text-gray-800 title-font mb-1">12</div>
                  <div className="text-gray-600">Miembros del grupo ambiental</div>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-lg">
                  <Leaf className="text-green-600 mb-3" size={32} />
                  <div className="text-2xl font-bold text-gray-800 title-font mb-1">3 Fases</div>
                  <div className="text-gray-600">Educación, práctica y participación comunitaria</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Formulario de Participación */}
      <section id="formulario" className="py-20 bg-gradient-to-br from-teal-50 to-emerald-50 noise">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl lg:text-5xl font-bold title-font mb-4">
              <span className="gradient-text">Únete al Movimiento</span>
            </h2>
            <p className="text-xl text-gray-600">
              Forma parte del cambio. Registra tu interés y te contactaremos para los próximos talleres.
            </p>
          </div>

          <div className="bg-white rounded-3xl shadow-2xl p-8 lg:p-12">
            {submitted ? (
              <div className="text-center py-12">
                <CheckCircle className="text-emerald-600 mx-auto mb-6" size={80} />
                <h3 className="text-3xl font-bold text-gray-800 mb-4 title-font">¡Gracias por unirte!</h3>
                <p className="text-xl text-gray-600">
                  Hemos recibido tu registro. Te contactaremos pronto con información sobre los próximos talleres.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Nombre Completo *
                    </label>
                    <input
                      type="text"
                      name="nombre"
                      required
                      value={formData.nombre}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg transition-all"
                      placeholder="Tu nombre"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Correo Electrónico *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg transition-all"
                      placeholder="tu@email.com"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Localidad *
                    </label>
                    <select
                      name="localidad"
                      required
                      value={formData.localidad}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg transition-all"
                    >
                      <option value="">Selecciona tu localidad</option>
                      <option value="usaquen">Usaquén</option>
                      <option value="chapinero">Chapinero</option>
                      <option value="santa-fe">Santa Fe</option>
                      <option value="san-cristobal">San Cristóbal</option>
                      <option value="usme">Usme</option>
                      <option value="tunjuelito">Tunjuelito</option>
                      <option value="bosa">Bosa</option>
                      <option value="kennedy">Kennedy</option>
                      <option value="fontibon">Fontibón</option>
                      <option value="engativa">Engativá</option>
                      <option value="suba">Suba</option>
                      <option value="barrios-unidos">Barrios Unidos</option>
                      <option value="teusaquillo">Teusaquillo</option>
                      <option value="martires">Los Mártires</option>
                      <option value="antonio-narino">Antonio Nariño</option>
                      <option value="puente-aranda">Puente Aranda</option>
                      <option value="candelaria">La Candelaria</option>
                      <option value="rafael-uribe">Rafael Uribe Uribe</option>
                      <option value="ciudad-bolivar">Ciudad Bolívar</option>
                      <option value="sumapaz">Sumapaz</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Teléfono
                    </label>
                    <input
                      type="tel"
                      name="telefono"
                      value={formData.telefono}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg transition-all"
                      placeholder="300 123 4567"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    ¿Cómo te gustaría participar? *
                  </label>
                  <select
                    name="interes"
                    required
                    value={formData.interes}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg transition-all"
                  >
                    <option value="">Selecciona una opción</option>
                    <option value="taller">Asistir a talleres educativos</option>
                    <option value="grupo">Ser parte del grupo ambiental comunitario</option>
                    <option value="voluntario">Ser voluntario multiplicador</option>
                    <option value="reciclador">Soy reciclador de oficio</option>
                    <option value="lider">Soy líder comunitario</option>
                    <option value="otro">Otra forma de colaboración</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Mensaje (Opcional)
                  </label>
                  <textarea
                    name="mensaje"
                    value={formData.mensaje}
                    onChange={handleChange}
                    rows="4"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg transition-all resize-none"
                    placeholder="Cuéntanos sobre tu interés, experiencia o ideas..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-emerald-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-emerald-700 transition-colors shadow-lg hover:shadow-xl"
                >
                  Enviar Registro
                </button>

                <p className="text-sm text-gray-500 text-center">
                  Al registrarte, aceptas que contactemos contigo para información sobre talleres y actividades ambientales.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-2xl font-bold title-font mb-4 gradient-text">Bogotá Sostenible</h3>
              <p className="text-gray-400">
                Proyecto comunitario de gestión responsable de residuos y educación ambiental intercultural.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Desarrollado por</h4>
              <p className="text-gray-400 text-sm">
                Web desarrollada por estudiantes del Área Andina para la clase Saber Convivir (Live It):<br />
                <br />
                Anyi Lizet Esparza<br />
                Cindy Castiblanco<br />
                Yuber Madrigal<br />
                Yonny Medina
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Localidades Priorizadas</h4>
              <ul className="text-gray-400 text-sm space-y-1">
                <li>• Kennedy</li>
                <li>• Bosa</li>
                <li>• Ciudad Bolívar</li>
                <li>• Y todas las localidades de Bogotá</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-500 text-sm">
            <p>© 2025 Proyecto Reciclaje Comunitario Bogotá - Fundación Universitaria del Área Andina</p>
          </div>
        </div>
      </footer>
    </div>
  );
}