'use client';

import { type LegalCopy, LegalPage } from '@/components/legal/legal-page';
import type { Locale } from '@/lib/i18n';

const CONTACT_EMAIL = 'inkduel.app@gmail.com';
const DELETE_ACCOUNT_URL = 'https://inkduel.com/delete-account';

const copies: Record<Locale, LegalCopy> = {
  es: {
    backToHome: 'Volver al inicio',
    eyebrow: 'Política de privacidad',
    title: 'Cómo InkDuel recopila, usa y protege tus datos.',
    intro:
      'Esta política explica qué datos podemos tratar cuando usas InkDuel, por qué los tratamos y qué opciones tienes sobre tu información.',
    lastUpdatedLabel: 'Última actualización',
    lastUpdatedValue: '10 de diciembre de 2026',
    contactLabel: 'Contacto de privacidad',
    contactValue: CONTACT_EMAIL,
    sections: [
      {
        title: '1. Quién es responsable de InkDuel',
        paragraphs: [
          'InkDuel es una app móvil y una plataforma digital para retos y duelos de escritura. Esta política se aplica al sitio web, a la app móvil y a los servicios relacionados publicados bajo la marca InkDuel.',
          'El objetivo de InkDuel es ayudar a los usuarios a desarrollar sus habilidades de escritura mediante retos creativos, retroalimentación y progreso visible. El tratamiento de datos está orientado a sostener y mejorar esa experiencia.',
          'Al usar InkDuel, trataremos tu información según lo descrito en esta política y conforme a la normativa aplicable en tu jurisdicción.',
        ],
      },
      {
        title: '2. Qué información podemos recopilar',
        paragraphs: [
          'La información que tratamos depende de cómo uses InkDuel y de las funciones que tengas activadas.',
        ],
        bullets: [
          'Datos de cuenta, como correo electrónico, identificadores de autenticación y proveedor de inicio de sesión.',
          'Datos de perfil, como nombre de usuario, idioma preferido, biografía, foto u otra información que decidas completar.',
          'Datos de uso y actividad, como historial básico de interacción, participación en duelos, votos, rankings, resultados y preferencias dentro de la app.',
          'Datos técnicos, como identificadores de dispositivo, registros básicos de actividad, información de errores, rendimiento, versión de la app y configuraciones generales.',
          'Datos de notificaciones, como el token necesario para enviarte avisos sobre resultados, actividad relevante o mensajes operativos.',
          'Datos de lectura de obras, como, por cada obra y lector, el último capítulo abierto, la posición alcanzada en él, cuándo lo abriste y cuándo terminaste un capítulo. Son privados: solo los ves tú, y los usamos para ofrecerte «Continúa leyendo» y para calcular «Lo más leído».',
        ],
      },
      {
        title: '3. Contenido generado por los usuarios',
        paragraphs: [
          'El contenido generado por los usuarios, como relatos, obras y sus capítulos, imágenes de portada, respuestas a consignas, votos, resultados de duelos, estadísticas y reportes, puede ser tratado para operar las funcionalidades principales de InkDuel, incluyendo la participación en duelos, la evaluación de resultados, la generación de retroalimentación, la prevención de abusos y la mejora de la experiencia creativa.',
          'InkDuel no reclama la titularidad sobre los relatos o textos que los usuarios crean dentro de la plataforma. Sin embargo, al usar el servicio, el usuario nos autoriza a procesar, mostrar, almacenar y organizar dicho contenido en la medida necesaria para prestar las funciones de la app.',
          'Los relatos enviados en modos solitarios (como Sprint de Tinta) pueden ser reutilizados como la respuesta del rival en duelos posteriores de otros usuarios. En esos casos puede mostrarse tu nombre de usuario como autor original. Estos relatos pueden retirarse en cualquier momento mediante el sistema de reportes o por decisiones de moderación.',
          'Si subes una imagen de portada para una obra, esa imagen también es contenido tuyo. Antes de publicarla, la analizamos con herramientas automáticas de un proveedor externo (Google Cloud Vision) para detectar contenido que no se permite en InkDuel, como desnudez o violencia explícita. Si el análisis no es concluyente, una persona del equipo de InkDuel revisa la imagen antes de aprobarla o rechazarla. Una portada rechazada no se publica. Las imágenes de portada rechazadas o reemplazadas se eliminan de nuestro almacenamiento.',
        ],
      },
      {
        title: '4. Cómo usamos tu información',
        paragraphs: [
          'Usamos la información para operar InkDuel, permitir el acceso a tu cuenta y ofrecer las funciones principales del producto.',
          'Algunas funciones de InkDuel pueden utilizar procesos automatizados para analizar contenido, comparar relatos, calcular resultados de duelos, generar retroalimentación y mantener una experiencia justa y dinámica. Estos procesos se utilizan para operar el producto y ayudar a los usuarios a desarrollar sus habilidades de escritura.',
          'Los resultados de los duelos pueden generarse total o parcialmente mediante procesos automatizados. Estos resultados forman parte de la experiencia competitiva de InkDuel y no producen efectos legales sobre los usuarios.',
          'También podemos utilizar información de forma agregada o anonimizada para analizar el funcionamiento de InkDuel, mejorar la calidad de los duelos, detectar errores, prevenir abusos y desarrollar nuevas funcionalidades.',
          'Para evaluar y mejorar la calidad de la retroalimentación automática, personal autorizado de InkDuel puede revisar ocasionalmente una muestra limitada de relatos junto con la retroalimentación generada para ellos. El material de revisión se mantiene bajo acceso restringido, no se publica ni se utiliza para entrenar modelos de inteligencia artificial, y se elimina al finalizar la revisión o en un plazo máximo de 14 días.',
        ],
        bullets: [
          'Crear y mantener tu cuenta.',
          'Emparejar duelos, mostrar resultados, rankings y guardar tu progreso.',
          'Personalizar idioma, experiencia, consignas, configuraciones y visibilidad del perfil.',
          'Enviar comunicaciones operativas, incluidas notificaciones relacionadas con la actividad de la app.',
          'Generar evaluaciones, recomendaciones y resultados dentro de la experiencia de InkDuel.',
          'Prevenir fraude, abuso, accesos no autorizados y otros usos indebidos.',
          'Utilizar herramientas de analítica básica, monitoreo de errores y rendimiento para entender cómo se usan la app y el sitio web (ver la sección 5), detectar fallos técnicos y mejorar la estabilidad del servicio.',
          'Medir y optimizar nuestros anuncios de la app en Instagram y Facebook (ver la sección 7).',
        ],
      },
      {
        title: '5. Analítica del sitio web y cookies',
        paragraphs: [
          'En el sitio web inkduel.com usamos Google Analytics 4, un servicio de Google, para medir cuántas personas lo visitan y qué funciones usan, como escribir capítulos, dejar Marcas o jugar duelos. La app móvil usa Google Analytics para Firebase con el mismo fin.',
          'Solo medimos visitas desde países fuera del Espacio Económico Europeo, el Reino Unido y Suiza. Si te conectas desde esas regiones, o si no podemos determinar tu país, el sitio no carga Google Analytics ni envía datos de medición. Para decidirlo usamos tu país aproximado, según la dirección IP de la conexión, y guardamos solo el resultado (medir o no medir) en el almacenamiento de la pestaña hasta que la cierras.',
          'Cuando la medición está activa, se tratan estos datos:',
        ],
        bullets: [
          'Cookies de Google Analytics (_ga y _ga_<ID>), que guardan un identificador aleatorio de tu navegador para distinguir visitas. Duran hasta dos años, salvo que las borres.',
          'Páginas visitadas, sin los parámetros de la dirección (salvo etiquetas de campaña utm_*), sin códigos de verificación ni tokens de invitación y sin el título de la página.',
          'Acciones dentro del sitio, como iniciar sesión, publicar un capítulo, dejar una Marca, seguir una obra o enviar un relato, con identificadores técnicos (por ejemplo, de la obra o del capítulo) y datos como tu rango o la duración de la escritura. Nunca el texto que escribes, tu correo electrónico ni tu nombre de usuario.',
          'Si inicias sesión, el identificador interno de tu cuenta de InkDuel, para relacionar el uso del sitio con el de la app.',
          'Datos técnicos que Google recibe con cualquier conexión: dirección IP (Google Analytics 4 no la registra ni la almacena), tipo de navegador y dispositivo, idioma, resolución de pantalla y ubicación aproximada.',
          'No usamos estos datos para publicidad: la publicidad personalizada, los datos de usuario para anuncios y Google Signals están desactivados. La medición de anuncios de la app con Meta se explica en la sección 7.',
          'Puedes bloquear o borrar estas cookies desde tu navegador, usar el complemento de inhabilitación de Google Analytics (tools.google.com/dlpage/gaoptout) o escribirnos para ejercer tus derechos. Las páginas de verificación de correo, cambio de contraseña e invitaciones a duelos nunca envían datos de medición.',
        ],
      },
      {
        title: '6. Qué información puede ser visible para otros usuarios y en la web',
        paragraphs: [
          'Algunas funciones de InkDuel implican que cierta información sea visible para otros usuarios, como nombre de usuario, perfil público, relatos publicados, participación en duelos, resultados, rankings, votos o estadísticas asociadas a la actividad dentro de la plataforma.',
          'Las obras que publicas tienen una página pública en inkduel.com. Cualquier persona con el enlace, tenga o no cuenta en InkDuel, puede ver la ficha de la obra (por ejemplo, título, portada, sinopsis y tu nombre de usuario como autor) y leer el capítulo 1. Estas páginas pueden aparecer en buscadores como Google. Para leer los demás capítulos hace falta una cuenta de InkDuel, y tus borradores y capítulos sin publicar siguen siendo privados.',
          'Si eliminas una obra, su página pública deja de estar disponible en InkDuel. Los buscadores pueden tardar un tiempo en retirarla de sus resultados.',
          '«Lo más leído» muestra las obras con más lectores distintos que terminaron un capítulo en los últimos 7 días. Es un recuento agregado: nunca mostramos quién leyó qué, ni a ti ni a otros usuarios, ni al autor de la obra.',
          'La visibilidad concreta puede depender de la configuración del producto, de la naturaleza pública o competitiva de determinadas funciones y de los ajustes de privacidad que ofrezca la app en cada momento.',
        ],
      },
      {
        title: '7. Cuándo compartimos información',
        paragraphs: [
          'No vendemos tus datos personales. Podemos compartir información solo en los supuestos necesarios para prestar el servicio, operar funciones específicas o cumplir obligaciones legales.',
          'Para operar ciertas funciones, InkDuel puede procesar contenido mediante sistemas automatizados propios o de proveedores externos. Esto puede incluir el análisis de relatos e imágenes de portada, comparación de respuestas, generación de retroalimentación, detección de abuso y cálculo de resultados de duelos.',
          'Podemos revisar contenido, reportes o actividad de usuarios cuando sea necesario para moderar la plataforma, investigar abusos o hacer cumplir nuestras reglas.',
        ],
        bullets: [
          'Con proveedores de infraestructura y autenticación que nos ayudan a operar InkDuel, como Firebase, Google Cloud y proveedores de inicio de sesión.',
          'Con proveedores que intervienen en notificaciones, almacenamiento seguro, analítica básica, monitoreo de errores, rendimiento o soporte técnico.',
          'Con Meta Platforms, para medir y optimizar nuestros anuncios de la app en Instagram y Facebook. La app para Android incluye el SDK de Meta, que le envía la instalación y la apertura de la app, el registro de una cuenta nueva y el primer duelo que completas, junto con el identificador de publicidad del dispositivo y datos técnicos como el modelo, el sistema operativo y la dirección IP. Meta usa estos datos para saber qué anuncios generaron instalaciones y para mostrar nuestros anuncios a personas con más probabilidad de jugar. No le enviamos tu nombre, tu correo, el identificador de tu cuenta ni nada de lo que escribes. El SDK no se activa si la configuración regional de tu teléfono corresponde al Espacio Económico Europeo, el Reino Unido, Suiza o Brasil, ni si no podemos determinarla, y por ahora tampoco en iPhone. Puedes limitarlo cuando quieras: restablece o elimina el identificador de publicidad desde los ajustes de Google de tu teléfono, revisa tu actividad fuera de Meta en el Centro de cuentas de Meta o escríbenos.',
          'Con proveedores externos de procesamiento automatizado, cuando sea necesario para operar funciones del producto.',
          'Cuando exista una obligación legal, un requerimiento válido de autoridad o una necesidad razonable de proteger derechos, seguridad y funcionamiento de InkDuel, de sus usuarios o de terceros.',
          'Como parte de una reorganización, fusión o transferencia del negocio, si eso llegara a ocurrir.',
        ],
      },
      {
        title: '8. Edad mínima',
        paragraphs: [
          'InkDuel no está dirigida a menores de 13 años ni a personas que no alcancen la edad mínima requerida para consentir el tratamiento de datos personales en su jurisdicción.',
          'Si detectamos que recopilamos información de un menor sin el consentimiento correspondiente, tomaremos medidas razonables para eliminarla.',
        ],
      },
      {
        title: '9. Conservación y eliminación de datos',
        paragraphs: [
          'Conservamos la información durante el tiempo necesario para operar InkDuel, mantener la seguridad del servicio y cumplir obligaciones legales o de prevención de fraude.',
          'Si solicitas eliminar tu cuenta desde la app o a través de nuestros canales de privacidad, la desactivamos de forma permanente: queda marcada como eliminada, ya no puedes iniciar sesión con ella, tu perfil deja de mostrarse y dejamos de enviarte notificaciones.',
          'Al eliminar la cuenta, eliminamos las imágenes de portada de tus obras y tu progreso de lectura, cancelamos las portadas que estuvieran en revisión y despublicamos tus obras, que dejan de mostrarse en InkDuel y en la web.',
          'Conservamos, sin mostrarlos públicamente, el registro de la cuenta eliminada, el texto de tus obras y capítulos y los registros vinculados a duelos, rankings, reportes, moderación, seguridad y prevención de abuso, para preservar la integridad del servicio. Si quieres que eliminemos también esa información, puedes pedirlo a través de nuestros canales de privacidad: la eliminaremos o anonimizaremos, salvo lo que debamos conservar por motivos legales, de seguridad o de prevención de abuso.',
          `También puedes solicitar la eliminación de tu cuenta o datos desde nuestro canal web: ${DELETE_ACCOUNT_URL}`,
        ],
        cta: {
          href: '/delete-account',
          label: 'Solicitar eliminación de cuenta o datos',
        },
      },
      {
        title: '10. Tus opciones y derechos',
        paragraphs: [
          'Según tu país o región, puedes tener derecho a acceder, corregir, eliminar u oponerte a determinados tratamientos de datos personales.',
          'También puedes actualizar parte de tu información desde la propia app, como idioma, ajustes del perfil y solicitud de eliminación de cuenta.',
        ],
      },
      {
        title: '11. Seguridad',
        paragraphs: [
          'Aplicamos medidas técnicas y organizativas razonables para proteger la información contra acceso no autorizado, pérdida, alteración o divulgación indebida.',
          'Aun así, ningún sistema es completamente infalible, por lo que no podemos garantizar seguridad absoluta.',
        ],
      },
      {
        title: '12. Transferencias internacionales',
        paragraphs: [
          'Algunos de nuestros proveedores pueden procesar información en distintos países. Cuando eso ocurre, adoptamos medidas razonables para que la transferencia y el tratamiento mantengan un nivel adecuado de protección.',
        ],
      },
      {
        title: '13. Cambios en esta política',
        paragraphs: [
          'Podemos actualizar esta política cuando cambien nuestras prácticas, el producto o los requisitos legales. Publicaremos la versión vigente en esta misma página e indicaremos la fecha de última actualización.',
        ],
      },
    ],
  },
  en: {
    backToHome: 'Back to home',
    eyebrow: 'Privacy Policy',
    title: 'How InkDuel collects, uses, and protects your data.',
    intro:
      'This policy explains what data we may process when you use InkDuel, why we process it, and what choices you have over your information.',
    lastUpdatedLabel: 'Last updated',
    lastUpdatedValue: 'December 10, 2026',
    contactLabel: 'Privacy contact',
    contactValue: CONTACT_EMAIL,
    sections: [
      {
        title: '1. Who is responsible for InkDuel',
        paragraphs: [
          'InkDuel is a mobile app and digital platform for writing challenges and duels. This policy applies to the website, the mobile app, and related services published under the InkDuel brand.',
          'InkDuel is designed to help users develop their skills as writers through creative challenges, feedback, and visible progress. Our data processing is aimed at supporting and improving that experience.',
          'When you use InkDuel, we will process your information as described in this policy and in accordance with the laws that apply in your jurisdiction.',
        ],
      },
      {
        title: '2. What information we may collect',
        paragraphs: [
          'The information we process depends on how you use InkDuel and which features you enable.',
        ],
        bullets: [
          'Account data, such as email address, authentication identifiers, and sign-in provider.',
          'Profile data, such as username, preferred language, bio, photo, or any other information you choose to complete.',
          'Usage and activity data, such as basic interaction history, duel participation, votes, rankings, results, and preferences within the app.',
          'Technical data, such as device identifiers, basic activity logs, crash information, performance data, app version, and general settings.',
          'Notification data, such as the token needed to send you results, relevant activity updates, or operational messages.',
          'Reading data for works, such as, for each work and reader, the last chapter opened, the position reached in it, when you opened it and when you finished a chapter. It is private: only you can see it, and we use it to offer you “Continue reading” and to calculate “Most read”.',
        ],
      },
      {
        title: '3. User-generated content',
        paragraphs: [
          'User-generated content, such as stories, works and their chapters, cover images, responses to prompts, votes, duel results, statistics, and reports, may be processed in order to operate InkDuel’s core features, including duel participation, result evaluation, feedback generation, abuse prevention, and improvement of the creative experience.',
          'InkDuel does not claim ownership over the stories or texts that users create within the platform. However, by using the service, the user authorizes us to process, display, store, and organize that content to the extent necessary to provide the app’s features.',
          'Stories submitted in solo modes (such as Tinta Sprint) may be reused as the rival’s response in later duels played by other users. In such cases, your username may be shown as the original author. These stories can be removed at any time through the reporting system or moderation decisions.',
          'If you upload a cover image for a work, that image is also your content. Before publishing it, we analyze it with automated tools from an external provider (Google Cloud Vision) to detect content that is not allowed on InkDuel, such as nudity or graphic violence. If the analysis is inconclusive, a member of the InkDuel team reviews the image before approving or rejecting it. A rejected cover is not published. Cover images that are rejected or replaced are deleted from our storage.',
        ],
      },
      {
        title: '4. How we use your information',
        paragraphs: [
          'We use information to operate InkDuel, give you access to your account, and provide the core product experience.',
          'Some InkDuel features may use automated processes to analyze content, compare stories, calculate duel outcomes, generate feedback, and maintain a fair and dynamic experience. These processes are used to operate the product and help users develop their writing skills.',
          'Duel results may be generated fully or partially through automated processes. These results are part of InkDuel’s competitive experience and do not produce legal effects on users.',
          'We may also use information in aggregated or anonymized form to analyze how InkDuel works, improve duel quality, detect errors, prevent abuse, and develop new features.',
          'To evaluate and improve the quality of automated feedback, authorized InkDuel staff may occasionally review a limited sample of stories together with the feedback generated for them. Review material is kept under restricted access, is not published or used to train artificial intelligence models, and is deleted when the review ends or within 14 days at most.',
        ],
        bullets: [
          'Create and maintain your account.',
          'Match duels, show results, rankings, and store your progress.',
          'Personalize language, experience, prompts, settings, and profile visibility.',
          'Send operational communications, including notifications related to app activity.',
          'Generate evaluations, recommendations, and results within the InkDuel experience.',
          'Prevent fraud, abuse, unauthorized access, and other misuse.',
          'Use basic analytics, error monitoring, and performance tools to understand how the app and the website are used (see section 5), detect technical issues, and improve service stability.',
          'Measure and optimize our app ads on Instagram and Facebook (see section 7).',
        ],
      },
      {
        title: '5. Website analytics and cookies',
        paragraphs: [
          'On the inkduel.com website we use Google Analytics 4, a Google service, to measure how many people visit and which features they use, such as writing chapters, leaving Marks, or playing duels. The mobile app uses Google Analytics for Firebase for the same purpose.',
          'We only measure visits from countries outside the European Economic Area, the United Kingdom, and Switzerland. If you connect from those regions, or if we cannot determine your country, the website does not load Google Analytics and sends no measurement data. To decide, we use your approximate country based on the IP address of the connection, and we keep only the result (measure or not) in the tab storage until you close it.',
          'When measurement is active, the following data is processed:',
        ],
        bullets: [
          'Google Analytics cookies (_ga and _ga_<ID>), which store a random identifier for your browser to tell visits apart. They last up to two years unless you delete them.',
          'Pages visited, without address parameters (except utm_* campaign tags), without verification codes or invitation tokens, and without the page title.',
          'Actions on the website, such as signing in, publishing a chapter, leaving a Mark, following a work, or submitting a story, with technical identifiers (for example, of the work or chapter) and data such as your rank or writing duration. Never the text you write, your email address, or your username.',
          'If you sign in, the internal identifier of your InkDuel account, to relate website usage to app usage.',
          'Technical data Google receives with any connection: IP address (Google Analytics 4 does not log or store it), browser and device type, language, screen resolution, and approximate location.',
          'We do not use this data for advertising: ad personalization, user data for ads, and Google Signals are turned off. App ad measurement with Meta is explained in section 7.',
          'You can block or delete these cookies in your browser, use the Google Analytics opt-out add-on (tools.google.com/dlpage/gaoptout), or contact us to exercise your rights. Email verification, password reset, and duel invitation pages never send measurement data.',
        ],
      },
      {
        title: '6. What information may be visible to other users and on the web',
        paragraphs: [
          'Some InkDuel features imply that certain information may be visible to other users, such as username, public profile, published stories, duel participation, results, rankings, votes, or statistics associated with activity within the platform.',
          'Works you publish have a public page on inkduel.com. Anyone with the link, whether or not they have an InkDuel account, can see the work’s page (for example, title, cover, synopsis, and your username as the author) and read chapter 1. These pages may appear in search engines such as Google. Reading the other chapters requires an InkDuel account, and your drafts and unpublished chapters remain private.',
          'If you delete a work, its public page is no longer available on InkDuel. Search engines may take some time to remove it from their results.',
          '“Most read” shows the works with the most distinct readers who finished a chapter in the last 7 days. It is an aggregated count: we never show who read what, neither to you nor to other users, nor to the author of the work.',
          'The specific visibility of this information may depend on product configuration, the public or competitive nature of certain features, and the privacy settings made available by the app at any given time.',
        ],
      },
      {
        title: '7. When we share information',
        paragraphs: [
          'We do not sell your personal data. We may share information only when needed to provide the service, operate specific features, or comply with legal obligations.',
          'To operate certain features, InkDuel may process content through our own automated systems or those of external providers. This may include analysis of stories and cover images, response comparison, feedback generation, abuse detection, and duel result calculation.',
          'We may review content, reports, or user activity when needed to moderate the platform, investigate abuse, or enforce our rules.',
        ],
        bullets: [
          'With infrastructure and authentication providers that help us operate InkDuel, such as Firebase, Google Cloud, and sign-in providers.',
          'With providers involved in notifications, secure storage, basic analytics, error monitoring, performance, or technical support.',
          'With Meta Platforms, to measure and optimize our app ads on Instagram and Facebook. The Android app includes the Meta SDK, which sends Meta the app install and app opens, new account sign-ups, and the first duel you complete, together with the device advertising identifier and technical data such as device model, operating system, and IP address. Meta uses this data to tell which ads led to installs and to show our ads to people more likely to play. We do not send your name, your email, your account identifier, or anything you write. The SDK does not turn on if your phone region is set to the European Economic Area, the United Kingdom, Switzerland, or Brazil, or if we cannot determine it, and for now it does not run on iPhone. You can limit it at any time: reset or delete the advertising identifier in your phone Google settings, review your off-Meta activity in the Meta Accounts Center, or contact us.',
          'With external automated processing providers when necessary to operate product features.',
          'When required by law, a valid authority request, or a reasonable need to protect the rights, safety, or operation of InkDuel, its users, or third parties.',
          'As part of a reorganization, merger, or transfer of the business, if that ever occurs.',
        ],
      },
      {
        title: '8. Minimum age',
        paragraphs: [
          'InkDuel is not directed to children under 13 or to people who have not reached the minimum age required to consent to personal data processing in their jurisdiction.',
          'If we detect that we have collected information from a minor without the required consent, we will take reasonable steps to delete it.',
        ],
      },
      {
        title: '9. Data retention and account deletion',
        paragraphs: [
          'We keep information for as long as needed to operate InkDuel, maintain service security, and comply with legal obligations or fraud-prevention needs.',
          'If you request deletion of your account from inside the app or through our privacy channels, we deactivate it permanently: it is marked as deleted, you can no longer sign in with it, your profile stops being shown and we stop sending you notifications.',
          'When the account is deleted, we delete the cover images of your works and your reading progress, cancel any covers still under review, and unpublish your works, which stop being shown on InkDuel and on the web.',
          'We keep, without showing them publicly, the record of the deleted account, the text of your works and chapters, and records related to duels, rankings, reports, moderation, security and abuse prevention, to preserve the integrity of the service. If you want us to delete that information as well, you can ask through our privacy channels: we will delete or anonymize it, except for what we must keep for legal, security or abuse-prevention reasons.',
          `You can also request deletion of your account or related data through our web channel: ${DELETE_ACCOUNT_URL}`,
        ],
        cta: {
          href: '/delete-account',
          label: 'Request account or data deletion',
        },
      },
      {
        title: '10. Your choices and rights',
        paragraphs: [
          'Depending on your country or region, you may have rights to access, correct, delete, or object to certain processing of personal data.',
          'You can also update part of your information directly in the app, including language, profile settings, and account deletion requests.',
        ],
      },
      {
        title: '11. Security',
        paragraphs: [
          'We apply reasonable technical and organizational measures to protect information against unauthorized access, loss, alteration, or improper disclosure.',
          'Even so, no system is completely fail-safe, and we cannot guarantee absolute security.',
        ],
      },
      {
        title: '12. International transfers',
        paragraphs: [
          'Some of our providers may process information in different countries. When that happens, we take reasonable steps to ensure that the transfer and processing maintain an appropriate level of protection.',
        ],
      },
      {
        title: '13. Changes to this policy',
        paragraphs: [
          'We may update this policy when our practices, product, or legal requirements change. We will publish the current version on this page and indicate the latest update date.',
        ],
      },
    ],
  },
  pt: {
    backToHome: 'Voltar ao inicio',
    eyebrow: 'Politica de Privacidade',
    title: 'Como o InkDuel coleta, usa e protege os seus dados.',
    intro:
      'Esta politica explica quais dados podemos tratar quando voce usa o InkDuel, por que tratamos esses dados e quais escolhas voce tem sobre as suas informacoes.',
    lastUpdatedLabel: 'Ultima atualizacao',
    lastUpdatedValue: '10 de dezembro de 2026',
    contactLabel: 'Contato de privacidade',
    contactValue: CONTACT_EMAIL,
    sections: [
      {
        title: '1. Quem e responsavel pelo InkDuel',
        paragraphs: [
          'InkDuel e um app movel e uma plataforma digital para desafios e duelos de escrita. Esta politica se aplica ao site, ao app movel e aos servicos relacionados publicados sob a marca InkDuel.',
          'O objetivo do InkDuel e ajudar usuarios a desenvolver suas habilidades de escrita por meio de desafios criativos, feedback e progresso visivel. O tratamento de dados e orientado a sustentar e melhorar essa experiencia.',
          'Ao usar o InkDuel, trataremos suas informacoes conforme descrito nesta politica e de acordo com a legislacao aplicavel na sua jurisdicao.',
        ],
      },
      {
        title: '2. Quais informacoes podemos coletar',
        paragraphs: [
          'As informacoes tratadas dependem de como voce usa o InkDuel e das funcoes que estiverem ativas.',
        ],
        bullets: [
          'Dados da conta, como endereco de e-mail, identificadores de autenticacao e provedor de login.',
          'Dados de perfil, como nome de usuario, idioma preferido, biografia, foto ou qualquer outra informacao que voce decidir preencher.',
          'Dados de uso e atividade, como historico basico de interacao, participacao em duelos, votos, rankings, resultados e preferencias dentro do app.',
          'Dados tecnicos, como identificadores do dispositivo, registros basicos de atividade, informacoes de erros, desempenho, versao do app e configuracoes gerais.',
          'Dados de notificacoes, como o token necessario para enviar resultados, atividade relevante ou mensagens operacionais.',
          'Dados de leitura de obras, como, por obra e leitor, o ultimo capitulo aberto, a posicao alcancada nele, quando voce o abriu e quando terminou um capitulo. Sao privados: so voce os ve, e os usamos para oferecer "Continue lendo" e para calcular "Mais lidas".',
        ],
      },
      {
        title: '3. Conteudo gerado pelos usuarios',
        paragraphs: [
          'O conteudo gerado pelos usuarios, como historias, obras e seus capitulos, imagens de capa, respostas a consignas, votos, resultados de duelos, estatisticas e denuncias, pode ser tratado para operar as funcionalidades principais do InkDuel, incluindo participacao em duelos, avaliacao de resultados, geracao de feedback, prevencao de abusos e melhoria da experiencia criativa.',
          'O InkDuel nao reivindica a titularidade sobre as historias ou textos criados pelos usuarios dentro da plataforma. No entanto, ao usar o servico, o usuario nos autoriza a processar, exibir, armazenar e organizar esse conteudo na medida necessaria para prestar as funcoes do app.',
          'Os textos enviados em modos solo (como o Sprint de Tinta) podem ser reutilizados como a resposta do rival em duelos posteriores de outros usuarios. Nesses casos, seu nome de usuario pode ser exibido como autor original. Esses textos podem ser removidos a qualquer momento pelo sistema de denuncias ou por decisoes de moderacao.',
          'Se voce enviar uma imagem de capa para uma obra, essa imagem tambem e conteudo seu. Antes de publica-la, nos a analisamos com ferramentas automaticas de um fornecedor externo (Google Cloud Vision) para detectar conteudo que nao e permitido no InkDuel, como nudez ou violencia explicita. Se a analise nao for conclusiva, uma pessoa da equipe do InkDuel revisa a imagem antes de aprova-la ou recusa-la. Uma capa recusada nao e publicada. As imagens de capa recusadas ou substituidas sao excluidas do nosso armazenamento.',
        ],
      },
      {
        title: '4. Como usamos suas informacoes',
        paragraphs: [
          'Usamos as informacoes para operar o InkDuel, permitir o acesso a sua conta e oferecer as funcoes principais do produto.',
          'Algumas funcoes do InkDuel podem usar processos automatizados para analisar conteudo, comparar historias, calcular resultados de duelos, gerar feedback e manter uma experiencia justa e dinamica. Esses processos sao usados para operar o produto e ajudar usuarios a desenvolver suas habilidades de escrita.',
          'Os resultados dos duelos podem ser gerados total ou parcialmente por processos automatizados. Esses resultados fazem parte da experiencia competitiva do InkDuel e nao produzem efeitos legais sobre os usuarios.',
          'Tambem podemos usar informacoes de forma agregada ou anonimizada para analisar como o InkDuel funciona, melhorar a qualidade dos duelos, detectar erros, prevenir abusos e desenvolver novas funcionalidades.',
          'Para avaliar e melhorar a qualidade do feedback automatico, pessoal autorizado do InkDuel pode revisar ocasionalmente uma amostra limitada de historias junto com o feedback gerado para elas. O material de revisao e mantido sob acesso restrito, nao e publicado nem usado para treinar modelos de inteligencia artificial, e e excluido ao final da revisao ou em um prazo maximo de 14 dias.',
        ],
        bullets: [
          'Criar e manter sua conta.',
          'Emparelhar duelos, mostrar resultados, rankings e armazenar seu progresso.',
          'Personalizar idioma, experiencia, consignas, configuracoes e visibilidade do perfil.',
          'Enviar comunicacoes operacionais, incluindo notificacoes relacionadas a atividade do app.',
          'Gerar avaliacoes, recomendacoes e resultados dentro da experiencia do InkDuel.',
          'Prevenir fraude, abuso, acesso nao autorizado e outros usos indevidos.',
          'Usar ferramentas de analise basica, monitoramento de erros e desempenho para entender o uso do app e do site (ver a secao 5), detectar falhas tecnicas e melhorar a estabilidade do servico.',
          'Medir e otimizar os nossos anuncios do app no Instagram e no Facebook (ver a secao 7).',
        ],
      },
      {
        title: '5. Analise do site e cookies',
        paragraphs: [
          'No site inkduel.com usamos o Google Analytics 4, um servico do Google, para medir quantas pessoas o visitam e quais funcoes usam, como escrever capitulos, deixar Marcas ou jogar duelos. O app movel usa o Google Analytics para Firebase com a mesma finalidade.',
          'So medimos visitas de paises fora do Espaco Economico Europeu, do Reino Unido e da Suica. Se voce se conecta a partir dessas regioes, ou se nao conseguimos determinar o seu pais, o site nao carrega o Google Analytics nem envia dados de medicao. Para decidir, usamos o seu pais aproximado, com base no endereco IP da conexao, e guardamos apenas o resultado (medir ou nao) no armazenamento da aba ate voce fecha-la.',
          'Quando a medicao esta ativa, tratamos estes dados:',
        ],
        bullets: [
          'Cookies do Google Analytics (_ga e _ga_<ID>), que guardam um identificador aleatorio do seu navegador para distinguir visitas. Duram ate dois anos, a menos que voce os apague.',
          'Paginas visitadas, sem os parametros do endereco (exceto etiquetas de campanha utm_*), sem codigos de verificacao ou tokens de convite e sem o titulo da pagina.',
          'Acoes no site, como entrar na conta, publicar um capitulo, deixar uma Marca, seguir uma obra ou enviar um conto, com identificadores tecnicos (por exemplo, da obra ou do capitulo) e dados como o seu rank ou a duracao da escrita. Nunca o texto que voce escreve, o seu e-mail ou o seu nome de usuario.',
          'Se voce entrar na conta, o identificador interno da sua conta InkDuel, para relacionar o uso do site com o do app.',
          'Dados tecnicos que o Google recebe em qualquer conexao: endereco IP (o Google Analytics 4 nao o registra nem armazena), tipo de navegador e dispositivo, idioma, resolucao de tela e localizacao aproximada.',
          'Nao usamos esses dados para publicidade: a personalizacao de anuncios, os dados de usuario para anuncios e o Google Signals estao desativados. A medicao de anuncios do app com a Meta e explicada na secao 7.',
          'Voce pode bloquear ou apagar esses cookies no seu navegador, usar o complemento de desativacao do Google Analytics (tools.google.com/dlpage/gaoptout) ou nos escrever para exercer os seus direitos. As paginas de verificacao de e-mail, troca de senha e convites para duelos nunca enviam dados de medicao.',
        ],
      },
      {
        title: '6. Quais informacoes podem ser visiveis para outros usuarios e na web',
        paragraphs: [
          'Algumas funcoes do InkDuel implicam que certas informacoes possam ser visiveis para outros usuarios, como nome de usuario, perfil publico, historias publicadas, participacao em duelos, resultados, rankings, votos ou estatisticas associadas a atividade dentro da plataforma.',
          'As obras que voce publica tem uma pagina publica em inkduel.com. Qualquer pessoa com o link, tenha ou nao conta no InkDuel, pode ver a pagina da obra (por exemplo, titulo, capa, sinopse e o seu nome de usuario como autor) e ler o capitulo 1. Essas paginas podem aparecer em buscadores como o Google. Para ler os demais capitulos e preciso ter uma conta no InkDuel, e os seus rascunhos e capitulos nao publicados continuam privados.',
          'Se voce excluir uma obra, a pagina publica dela deixa de estar disponivel no InkDuel. Os buscadores podem levar algum tempo para retira-la dos resultados.',
          '"Mais lidas" mostra as obras com mais leitores distintos que terminaram um capitulo nos ultimos 7 dias. E uma contagem agregada: nunca mostramos quem leu o que, nem para voce, nem para outros usuarios, nem para o autor da obra.',
          'A visibilidade especifica dessas informacoes pode depender da configuracao do produto, da natureza publica ou competitiva de certas funcoes e das configuracoes de privacidade disponibilizadas pelo app em cada momento.',
        ],
      },
      {
        title: '7. Quando compartilhamos informacoes',
        paragraphs: [
          'Nao vendemos seus dados pessoais. Podemos compartilhar informacoes apenas quando isso for necessario para prestar o servico, operar funcoes especificas ou cumprir obrigacoes legais.',
          'Para operar certas funcoes, o InkDuel pode processar conteudo por meio de sistemas automatizados proprios ou de fornecedores externos. Isso pode incluir analise de historias e imagens de capa, comparacao de respostas, geracao de feedback, deteccao de abuso e calculo de resultados de duelos.',
          'Podemos revisar conteudo, denuncias ou atividade de usuarios quando isso for necessario para moderar a plataforma, investigar abusos ou fazer cumprir nossas regras.',
        ],
        bullets: [
          'Com fornecedores de infraestrutura e autenticacao que ajudam a operar o InkDuel, como Firebase, Google Cloud e provedores de login.',
          'Com fornecedores envolvidos em notificacoes, armazenamento seguro, analise basica, monitoramento de erros, desempenho ou suporte tecnico.',
          'Com a Meta Platforms, para medir e otimizar os nossos anuncios do app no Instagram e no Facebook. O app para Android inclui o SDK da Meta, que envia a ela a instalacao e a abertura do app, o cadastro de uma conta nova e o primeiro duelo que voce conclui, junto com o identificador de publicidade do dispositivo e dados tecnicos como modelo, sistema operacional e endereco IP. A Meta usa esses dados para saber quais anuncios geraram instalacoes e para mostrar os nossos anuncios a pessoas com mais chance de jogar. Nao enviamos o seu nome, o seu e-mail, o identificador da sua conta nem nada do que voce escreve. O SDK nao e ativado se a regiao do seu celular estiver configurada para o Espaco Economico Europeu, o Reino Unido, a Suica ou o Brasil, ou se nao conseguirmos determina-la, e por enquanto tambem nao funciona no iPhone. Voce pode limita-lo quando quiser: redefina ou exclua o identificador de publicidade nas configuracoes do Google do seu celular, revise a sua atividade fora da Meta na Central de Contas da Meta ou escreva para nos.',
          'Com fornecedores externos de processamento automatizado, quando necessario para operar funcionalidades do produto.',
          'Quando houver exigencia legal, solicitacao valida de autoridade ou necessidade razoavel de proteger direitos, seguranca ou funcionamento do InkDuel, de seus usuarios ou de terceiros.',
          'Como parte de uma reorganizacao, fusao ou transferencia do negocio, caso isso venha a acontecer.',
        ],
      },
      {
        title: '8. Idade minima',
        paragraphs: [
          'O InkDuel nao e direcionado a menores de 13 anos nem a pessoas que nao tenham atingido a idade minima exigida para consentir com o tratamento de dados pessoais em sua jurisdicao.',
          'Se detectarmos que coletamos informacoes de um menor sem o consentimento necessario, tomaremos medidas razoaveis para exclui-las.',
        ],
      },
      {
        title: '9. Retencao e exclusao de dados',
        paragraphs: [
          'Mantemos as informacoes pelo tempo necessario para operar o InkDuel, preservar a seguranca do servico e cumprir obrigacoes legais ou necessidades de prevencao a fraude.',
          'Se voce solicitar a exclusao da sua conta dentro do app ou pelos nossos canais de privacidade, nos a desativamos de forma permanente: ela fica marcada como excluida, voce nao pode mais entrar com ela, seu perfil deixa de ser exibido e deixamos de enviar notificacoes.',
          'Ao excluir a conta, excluimos as imagens de capa das suas obras e o seu progresso de leitura, cancelamos as capas que estiverem em analise e despublicamos suas obras, que deixam de ser exibidas no InkDuel e na web.',
          'Mantemos, sem exibi-los publicamente, o registro da conta excluida, o texto das suas obras e capitulos e os registros vinculados a duelos, rankings, denuncias, moderacao, seguranca e prevencao de abuso, para preservar a integridade do servico. Se voce quiser que tambem excluamos essas informacoes, pode pedir pelos nossos canais de privacidade: vamos exclui-las ou anonimiza-las, salvo o que precisarmos manter por motivos legais, de seguranca ou de prevencao de abuso.',
          `Voce tambem pode solicitar a exclusao da sua conta ou dos seus dados pelo nosso canal web: ${DELETE_ACCOUNT_URL}`,
        ],
        cta: {
          href: '/delete-account',
          label: 'Solicitar exclusao de conta ou dados',
        },
      },
      {
        title: '10. Suas escolhas e direitos',
        paragraphs: [
          'Dependendo do seu pais ou regiao, voce pode ter direitos de acessar, corrigir, excluir ou se opor a certos tratamentos de dados pessoais.',
          'Voce tambem pode atualizar parte das suas informacoes diretamente no app, incluindo idioma, configuracoes de perfil e solicitacoes de exclusao da conta.',
        ],
      },
      {
        title: '11. Seguranca',
        paragraphs: [
          'Aplicamos medidas tecnicas e organizacionais razoaveis para proteger as informacoes contra acesso nao autorizado, perda, alteracao ou divulgacao indevida.',
          'Ainda assim, nenhum sistema e totalmente infalivel, e nao podemos garantir seguranca absoluta.',
        ],
      },
      {
        title: '12. Transferencias internacionais',
        paragraphs: [
          'Alguns dos nossos fornecedores podem processar informacoes em diferentes paises. Quando isso acontece, adotamos medidas razoaveis para que a transferencia e o tratamento mantenham um nivel adequado de protecao.',
        ],
      },
      {
        title: '13. Alteracoes nesta politica',
        paragraphs: [
          'Podemos atualizar esta politica quando nossas praticas, o produto ou os requisitos legais mudarem. Publicaremos a versao vigente nesta pagina e indicaremos a data da ultima atualizacao.',
        ],
      },
    ],
  },
};

export default function PrivacyPage() {
  return <LegalPage copies={copies} />;
}
