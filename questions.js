const QUESTION_BANK = [
  {
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What does ‘CAT’ stand for?",
      "options": [
        "Computer-Assisted Translation",
        "Cloud-Based Translation",
        "Translation Memory Automation",
        "Context-Based Translation"
      ]
    },
    "es": {
      "prompt": "¿Qué significan las siglas «CAT»?",
      "options": [
        "Computer-Assisted Translation (traducción asistida por ordenador)",
        "Cloud-Based Translation (traducción en la nube)",
        "Translation Memory Automation (automatización de memorias de traducción)",
        "Context-Based Translation (traducción basada en el contexto)"
      ]
    },
    "sourceId": "n1-9"
  },
  {
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What is a translation memory?",
      "options": [
        "A database that stores source sentences and their target-language equivalents as pairs.",
        "A database that stores terms and their approved equivalents as terminology entries.",
        "A resource that generates target-language suggestions by processing previously unseen text.",
        "A template that stores project settings and applies them to new translation jobs."
      ]
    },
    "es": {
      "prompt": "¿Qué es una memoria de traducción?",
      "options": [
        "Una base de datos que almacena pares de oraciones originales y sus equivalentes en la lengua meta.",
        "Una base de datos que almacena términos y sus equivalentes aprobados como fichas terminológicas.",
        "Un recurso que genera propuestas en la lengua meta a partir de texto que aún no se ha traducido.",
        "Una plantilla que guarda la configuración de un proyecto y la aplica a nuevos encargos."
      ]
    },
    "sourceId": "n1-15"
  },
  {
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Where are the segments presented to the translator (in Trados)?",
      "options": [
        "In the Editor view.",
        "In the Files view.",
        "In the Projects view.",
        "In the Reports view."
      ]
    },
    "es": {
      "prompt": "¿Dónde se muestran al traductor los segmentos en Trados?",
      "options": [
        "En la vista Editor.",
        "En la vista Archivos.",
        "En la vista Proyectos.",
        "En la vista Informes."
      ]
    },
    "sourceId": "n1-20"
  },
  {
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What is a translation unit?",
      "options": [
        "A source-target segment pair stored in a TM.",
        "A pair of approved terms stored in a termbase.",
        "A bilingual file included in a project package.",
        "A source segment marked for project verification."
      ]
    },
    "es": {
      "prompt": "¿Qué es una unidad de traducción?",
      "options": [
        "Un par de segmentos original y meta almacenado en una memoria de traducción.",
        "Un par de términos aprobados almacenado en una base terminológica.",
        "Un archivo bilingüe incluido en un paquete de proyecto.",
        "Un segmento de origen marcado para la verificación del proyecto."
      ]
    },
    "sourceId": "n1-24"
  },
  {
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "How does Trados determine where segments start and end?",
      "options": [
        "Through paragraph marks and punctuation marks.",
        "Through translation memory matches and match thresholds.",
        "Through termbase matches and forbidden-term rules.",
        "Through verification reports and segment statuses."
      ]
    },
    "es": {
      "prompt": "¿Cómo determina Trados dónde empiezan y terminan los segmentos?",
      "options": [
        "Mediante marcas de párrafo y signos de puntuación.",
        "Mediante coincidencias de memoria y umbrales de similitud.",
        "Mediante coincidencias terminológicas y reglas sobre términos prohibidos.",
        "Mediante informes de verificación y estados de segmento."
      ]
    },
    "sourceId": "n1-28"
  },
  {
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What does ‘TU’ stand for?",
      "options": [
        "Translation Unit",
        "Termbase Update",
        "Template Usage",
        "Terminology Utility"
      ]
    },
    "es": {
      "prompt": "¿Qué significan las siglas «TU»?",
      "options": [
        "Translation Unit (unidad de traducción)",
        "Termbase Update (actualización de la base terminológica)",
        "Template Usage (uso de plantillas)",
        "Terminology Utility (utilidad terminológica)"
      ]
    },
    "sourceId": "n1-23"
  },
  {
    "level": 1,
    "correct": 1,
    "en": {
      "prompt": "Can you open the sample files in Trados Studio without unzipping them first?",
      "options": [
        "Yes",
        "No"
      ]
    },
    "es": {
      "prompt": "¿Puedes abrir los archivos de ejemplo en Trados Studio sin descomprimirlos antes?",
      "options": [
        "Sí",
        "No"
      ]
    },
    "sourceId": "n1-7"
  },
  {
    "level": 1,
    "correct": 1,
    "en": {
      "prompt": "Is ‘Overview of the Countries in Europe’ a grammatically full sentence?",
      "options": [
        "Yes",
        "No"
      ]
    },
    "es": {
      "prompt": "Desde el punto de vista gramatical, ¿es «Overview of the Countries in Europe» una oración completa?",
      "options": [
        "Sí",
        "No"
      ]
    },
    "sourceId": "n1-27"
  },
  {
    "level": 1,
    "correct": 1,
    "en": {
      "prompt": "Once you have opened a file for translation in Trados, does the way in which you process and translate the file change depending on the file format?",
      "options": [
        "Yes",
        "No"
      ]
    },
    "es": {
      "prompt": "Una vez abierto un archivo para traducirlo en Trados, ¿cambia la forma de procesarlo y traducirlo según el formato de archivo?",
      "options": [
        "Sí",
        "No"
      ]
    },
    "sourceId": "n1-2"
  },
  {
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What can you do with the corrected NMT segments?",
      "options": [
        "Store them in a TM for reuse as exact or fuzzy matches.",
        "Store them as approved term pairs in a termbase.",
        "Save them as project settings in a project template.",
        "Add them as verification rules in a QA profile."
      ]
    },
    "es": {
      "prompt": "¿Qué puedes hacer con los segmentos corregidos de traducción automática neuronal (NMT)?",
      "options": [
        "Guardarlos en una memoria de traducción para reutilizarlos como coincidencias exactas o parciales.",
        "Guardarlos como pares de términos aprobados en una base terminológica.",
        "Guardarlos como configuración en una plantilla de proyecto.",
        "Añadirlos como reglas de verificación en un perfil de control de calidad."
      ]
    },
    "sourceId": "n2-8"
  },
  {
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What is meant by the \"power of three\"?",
      "options": [
        "Combining TMs, termbases and NMT to save time and maintain quality.",
        "Combining alignment, concordance and QA verification to check existing translations.",
        "Combining project packages, templates and reports to distribute the work.",
        "Combining PerfectMatch, batch tasks and file filters to prepare a project."
      ]
    },
    "es": {
      "prompt": "¿Qué significa «the power of three»?",
      "options": [
        "Combinar memorias, bases terminológicas y NMT para ahorrar tiempo y mantener la calidad.",
        "Combinar alineación, concordancia y verificación para comprobar traducciones existentes.",
        "Combinar paquetes, plantillas e informes de proyecto para distribuir el trabajo.",
        "Combinar PerfectMatch, tareas por lotes y filtros de archivo para preparar un proyecto."
      ]
    },
    "sourceId": "n2-10"
  },
  {
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Which button at the top right of the Trados Studio interface allows you to log on to your Trados account?",
      "options": [
        "Sign In",
        "Project Settings",
        "Translation Results",
        "Verify"
      ]
    },
    "es": {
      "prompt": "¿Qué botón de la parte superior derecha de Trados Studio te permite acceder a tu cuenta?",
      "options": [
        "Sign In (Iniciar sesión)",
        "Project Settings (Configuración del proyecto)",
        "Translation Results (Resultados de traducción)",
        "Verify (Verificar)"
      ]
    },
    "sourceId": "n2-11"
  },
  {
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Which setting under When no match found prevents Trados Studio from inserting NMT suggestions during pre-translation?",
      "options": [
        "Leave target segment empty",
        "Apply automated translation",
        "Confirm exact matches",
        "Lock context matches"
      ]
    },
    "es": {
      "prompt": "¿Qué ajuste de «When no match found» impide que Trados Studio inserte sugerencias de NMT durante la pretraducción?",
      "options": [
        "Leave target segment empty (Dejar vacío el segmento de destino)",
        "Apply automated translation (Aplicar traducción automática)",
        "Confirm exact matches (Confirmar coincidencias exactas)",
        "Lock context matches (Bloquear coincidencias de contexto)"
      ]
    },
    "sourceId": "n2-17"
  },
  {
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What is LookAhead designed for?",
      "options": [
        "To speed up access to matches from resources like NMT providers and larger TMs.",
        "To detect terminology inconsistencies before generating the target files.",
        "To align previous source and target files and import the results into a TM.",
        "To transfer translations from earlier bilingual files by applying PerfectMatch."
      ]
    },
    "es": {
      "prompt": "¿Para qué se diseñó LookAhead?",
      "options": [
        "Para agilizar el acceso a coincidencias procedentes de proveedores de NMT y memorias grandes.",
        "Para detectar incoherencias terminológicas antes de generar los archivos de destino.",
        "Para alinear archivos de origen y destino e importar los resultados a una memoria.",
        "Para transferir traducciones de archivos bilingües anteriores mediante PerfectMatch."
      ]
    },
    "sourceId": "n2-21"
  },
  {
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What is the effect of buffering the suggestions?",
      "options": [
        "When you move to the next segment, the translation suggestion appears immediately.",
        "When you move to the next segment, the QA checker verifies it automatically.",
        "When you move to the next segment, the TM updates it without confirmation.",
        "When you move to the next segment, the termbase approves every term it contains."
      ]
    },
    "es": {
      "prompt": "¿Qué efecto tiene almacenar las sugerencias en memoria intermedia?",
      "options": [
        "Al pasar al segmento siguiente, la sugerencia de traducción aparece de inmediato.",
        "Al pasar al segmento siguiente, el control de calidad lo verifica automáticamente.",
        "Al pasar al segmento siguiente, la memoria lo actualiza sin confirmación.",
        "Al pasar al segmento siguiente, la base terminológica aprueba todos sus términos."
      ]
    },
    "sourceId": "n2-23"
  },
  {
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Can RWS NMT engines be accessed directly from Trados Studio and used alongside TMs and other resources?",
      "options": [
        "Yes",
        "No"
      ]
    },
    "es": {
      "prompt": "¿Se puede acceder a los motores de NMT de RWS desde Trados Studio y usarlos junto con memorias y otros recursos?",
      "options": [
        "Sí",
        "No"
      ]
    },
    "sourceId": "n2-6"
  },
  {
    "level": 2,
    "correct": 1,
    "en": {
      "prompt": "Are NMT results perfect, so that they do NOT need to be checked by a human translator or reviewer?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "They can still contain errors such as incorrect or outdated terminology."
    },
    "es": {
      "prompt": "¿Son perfectos los resultados de la NMT, de modo que NO necesitan que los compruebe un traductor o revisor humano?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Todavía pueden contener errores, como terminología incorrecta o desactualizada."
    },
    "sourceId": "n2-7"
  },
  {
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Is LookAhead enabled by default?",
      "options": [
        "Yes",
        "No"
      ]
    },
    "es": {
      "prompt": "¿Está habilitado LookAhead de forma predeterminada?",
      "options": [
        "Sí",
        "No"
      ]
    },
    "sourceId": "n2-25"
  },
  {
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Which are the names of the two editions of Trados Studio?",
      "options": [
        "Freelance and Professional",
        "Starter and Freelance",
        "Professional and Team",
        "Freelance and Enterprise"
      ]
    },
    "es": {
      "prompt": "¿Cómo se llaman las dos ediciones de Trados Studio?",
      "options": [
        "Freelance y Professional",
        "Starter y Freelance",
        "Professional y Team",
        "Freelance y Enterprise"
      ]
    },
    "sourceId": "n1-33"
  },
  {
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What does ‘UI’ stand for?",
      "options": [
        "User Interface",
        "Update Index",
        "User Identification",
        "Unit Import"
      ]
    },
    "es": {
      "prompt": "¿Qué significan las siglas «UI»?",
      "options": [
        "User Interface (interfaz de usuario)",
        "Update Index (actualización del índice)",
        "User Identification (identificación de usuario)",
        "Unit Import (importación de unidades)"
      ]
    },
    "sourceId": "n1-59"
  },
  {
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "When is opening a single file for translation used?",
      "options": [
        "When you want to work on only one file",
        "When you receive a return package.",
        "When you want to align two translated files.",
        "When you want to import a translation memory."
      ]
    },
    "es": {
      "prompt": "¿Cuándo se utiliza la opción de abrir un solo archivo para traducirlo?",
      "options": [
        "Cuando quieres trabajar con un solo archivo.",
        "Cuando recibes un paquete de retorno.",
        "Cuando quieres alinear dos archivos traducidos.",
        "Cuando quieres importar una memoria de traducción."
      ]
    },
    "sourceId": "n1-79"
  },
  {
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What is a project template?",
      "options": [
        "A configuration file that holds ALL the settings in a project",
        "A bilingual file that holds every source segment and its target translation.",
        "A database that holds previously translated segments for future projects.",
        "A report that holds match statistics for the files in a project."
      ]
    },
    "es": {
      "prompt": "¿Qué es una plantilla de proyecto?",
      "options": [
        "Un archivo de configuración que contiene todos los ajustes de un proyecto.",
        "Un archivo bilingüe que contiene cada segmento de origen y su traducción.",
        "Una base de datos que conserva segmentos traducidos para proyectos futuros.",
        "Un informe que recoge las estadísticas de coincidencias de los archivos del proyecto."
      ]
    },
    "sourceId": "n1-248"
  },
  {
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "If you select more than one file in the Welcome view, which button is selected by default?",
      "options": [
        "The Create new project button",
        "The Open project package button.",
        "The Open for review button.",
        "The Align documents button."
      ]
    },
    "es": {
      "prompt": "Si seleccionas más de un archivo en la vista de bienvenida, ¿qué botón está seleccionado de forma predeterminada?",
      "options": [
        "El botón Create new project (Crear nuevo proyecto).",
        "El botón Abrir paquete de proyecto.",
        "El botón Abrir para revisión.",
        "El botón Alinear documentos."
      ]
    },
    "sourceId": "n1-257"
  },
  {
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What is another word for ‘termbase’?",
      "options": [
        "Terminology database",
        "Translation memory",
        "Parallel corpus",
        "Verification profile"
      ]
    },
    "es": {
      "prompt": "¿De qué otra forma se denomina una base terminológica?",
      "options": [
        "Base de datos terminológica.",
        "Memoria de traducción",
        "Corpus paralelo",
        "Perfil de verificación"
      ]
    },
    "sourceId": "n1-360"
  },
  {
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "When creating a project, what are the two main options with regard to termbases?",
      "options": [
        "Selecting an existing termbase and creating a new termbase",
        "Importing a translation memory or creating a project memory.",
        "Choosing a project package or generating a return package.",
        "Aligning existing translations or running the verification checks."
      ]
    },
    "es": {
      "prompt": "Al crear un proyecto, ¿cuáles son las dos opciones principales en relación con las bases terminológicas?",
      "options": [
        "Seleccionar una base terminológica existente o crear una nueva.",
        "Importar una memoria de traducción o crear una memoria de proyecto.",
        "Elegir un paquete de proyecto o generar un paquete de retorno.",
        "Alinear traducciones existentes o ejecutar las comprobaciones de verificación."
      ]
    },
    "sourceId": "n1-377"
  },
  {
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "In Trados, what do cloud capabilities allow you to do?",
      "options": [
        "They allow you to store your TMs, termbases and project materials in the Cloud (and NOT ONLY on your PC)",
        "Store only the QA reports online while keeping all linguistic resources on your PC.",
        "Apply PerfectMatch without needing a previously translated bilingual file.",
        "Turn a project template into a termbase and reuse its entries in a new project."
      ]
    },
    "es": {
      "prompt": "En Trados, ¿qué te permiten hacer las funciones en la nube?",
      "options": [
        "Guardar tus memorias, bases terminológicas y materiales de proyecto en la nube, además de en el PC.",
        "Guardar solo los informes de calidad en línea y conservar todos los recursos lingüísticos en el PC.",
        "Aplicar PerfectMatch sin necesitar un archivo bilingüe traducido previamente.",
        "Convertir una plantilla de proyecto en base terminológica y reutilizar las entradas en otro proyecto."
      ]
    },
    "sourceId": "n1-401"
  },
  {
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What does ‘NMT’ stand for?",
      "options": [
        "Neural Machine Translation",
        "New Memory Template",
        "Normalized Match Threshold",
        "Network Management Tool"
      ]
    },
    "es": {
      "prompt": "¿Qué significan las siglas «NMT»?",
      "options": [
        "Neural Machine Translation (traducción automática neuronal).",
        "New Memory Template (nueva plantilla de memoria)",
        "Normalized Match Threshold (umbral de coincidencia normalizado)",
        "Network Management Tool (herramienta de gestión de red)"
      ]
    },
    "sourceId": "n1-443"
  },
  {
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "In which typical situation is alignment used?",
      "options": [
        "When you have a source file and the corresponding target document (e.g., in Word or Excel) translated without a CAT tool",
        "When you have a return package that must be imported and reviewed in the original project.",
        "When you have a termbase whose forbidden terms must be checked in a QA report.",
        "When you have a project template whose settings must be applied to a new language pair."
      ]
    },
    "es": {
      "prompt": "¿En qué situación típica se utiliza la alineación?",
      "options": [
        "Cuando tienes un archivo de origen y su traducción (por ejemplo, en Word o Excel) realizada sin una herramienta TAO.",
        "Cuando tienes un paquete de retorno que debes importar y revisar en el proyecto original.",
        "Cuando tienes una base terminológica cuyos términos prohibidos debes comprobar en un informe de calidad.",
        "Cuando tienes una plantilla cuya configuración debes aplicar a una nueva combinación de idiomas."
      ]
    },
    "sourceId": "n2-60"
  },
  {
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "During real-time verification, how does the user know that an issue has been found?",
      "options": [
        "A warning icon is shown next to the segment concerned",
        "A fuzzy match is displayed in the Translation Results window.",
        "The source segment is locked and added to the termbase.",
        "A new entry is created in the project package."
      ]
    },
    "es": {
      "prompt": "Durante la verificación en tiempo real, ¿cómo sabe el usuario que se ha encontrado un problema?",
      "options": [
        "Se muestra un icono de advertencia junto al segmento afectado.",
        "Aparece una coincidencia parcial en la ventana Resultados de traducción.",
        "Se bloquea el segmento de origen y se añade a la base terminológica.",
        "Se crea una entrada en el paquete de proyecto."
      ]
    },
    "sourceId": "n2-129"
  },
  {
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What does the Terminology Verifier use to scan your target segments for terminology issues?",
      "options": [
        "The project termbase",
        "The main translation memory.",
        "The neural translation engine.",
        "The project file-type settings."
      ]
    },
    "es": {
      "prompt": "¿Qué recurso utiliza el verificador de terminología para detectar problemas terminológicos en los segmentos de destino?",
      "options": [
        "La base terminológica del proyecto.",
        "La memoria de traducción principal.",
        "El motor de traducción neuronal.",
        "La configuración de tipos de archivo del proyecto."
      ]
    },
    "sourceId": "n2-159"
  },
  {
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "In which view do you maintain your TMs?",
      "options": [
        "In the Translation Memories view",
        "In the Alignment view.",
        "In the Reports view.",
        "In the Projects view."
      ]
    },
    "es": {
      "prompt": "¿En qué vista realizas el mantenimiento de las memorias de traducción?",
      "options": [
        "En la vista Memorias de traducción.",
        "En la vista Alineación.",
        "En la vista Informes.",
        "En la vista Proyectos."
      ]
    },
    "sourceId": "n2-204"
  },
  {
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Why is it useful to be able to review translations outside of Trados Studio?",
      "options": [
        "Because the person doing the review may NOT have Trados Studio",
        "Because projects always require two separate translation memories for review.",
        "Because external review automatically imports approved terms into the termbase.",
        "Because files reviewed in the Editor cannot be checked by the QA Checker."
      ]
    },
    "es": {
      "prompt": "¿Por qué es útil poder revisar traducciones fuera de Trados Studio?",
      "options": [
        "Porque es posible que la persona que hace la revisión no tenga Trados Studio.",
        "Porque los proyectos siempre requieren dos memorias independientes para la revisión.",
        "Porque la revisión externa importa automáticamente los términos aprobados a la base terminológica.",
        "Porque el verificador de calidad no puede comprobar los archivos revisados en el Editor."
      ]
    },
    "sourceId": "n2-251"
  },
  {
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What is Trados Studio in the Cloud?",
      "options": [
        "A way to keep linguistic resources such as TMs and termbases in the Cloud",
        "A way to store reusable file type settings in a local project template.",
        "A way to convert a bilingual review document into a project package.",
        "A way to merge previously translated files into an alignment result."
      ]
    },
    "es": {
      "prompt": "¿Qué es Trados Studio en la nube?",
      "options": [
        "Una forma de guardar en la nube recursos lingüísticos como memorias y bases terminológicas.",
        "Una forma de guardar ajustes de tipos de archivo reutilizables en una plantilla local.",
        "Una forma de convertir un documento bilingüe de revisión en un paquete de proyecto.",
        "Una forma de combinar archivos traducidos previamente en un resultado de alineación."
      ]
    },
    "sourceId": "n2-314"
  },
  {
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What does the RWS AppStore allow you to do?",
      "options": [
        "Extending the functionality of Trados Studio with a range of plug-ins",
        "Generate a return package from confirmed segments.",
        "Run terminology checks with an existing termbase.",
        "Transfer translations using an alignment engine."
      ]
    },
    "es": {
      "prompt": "¿Qué te permite hacer RWS AppStore?",
      "options": [
        "Ampliar las funciones de Trados Studio con diversos complementos.",
        "Generar un paquete de retorno con segmentos confirmados.",
        "Realizar comprobaciones terminológicas con una base existente.",
        "Transferir traducciones mediante un motor de alineación."
      ]
    },
    "sourceId": "n2-419"
  },
  {
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "When does the TM provide an exact match?",
      "options": [
        "When the current segment is identical to a previously translated segment",
        "When a term from the current segment is found in the project termbase.",
        "When the current segment is similar to one translated earlier but has different words.",
        "When an NMT engine generates a fluent translation for the current segment."
      ]
    },
    "es": {
      "prompt": "¿Cuándo ofrece la memoria de traducción una coincidencia exacta?",
      "options": [
        "Cuando el segmento actual es idéntico a uno traducido anteriormente.",
        "Cuando aparece un término del segmento actual en la base terminológica del proyecto.",
        "Cuando el segmento actual se parece a uno traducido antes, pero contiene palabras distintas.",
        "Cuando un motor de NMT genera una traducción fluida del segmento actual."
      ]
    },
    "sourceId": "n2-464"
  },
  {
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What can you use a project as a basis for?",
      "options": [
        "For creating packages that you can send to other Trados Studio users for translation or review",
        "To transform all the files in a project into a termbase for external review.",
        "To generate one neural translation engine for everyone working on the project.",
        "To create an alignment file that merges all different language pairs in the project."
      ]
    },
    "es": {
      "prompt": "¿Para qué puedes utilizar un proyecto como punto de partida?",
      "options": [
        "Para crear paquetes que puedes enviar a otros usuarios de Trados Studio para traducir o revisar.",
        "Para convertir todos los archivos del proyecto en una base terminológica para revisión externa.",
        "Para generar un motor de traducción neuronal para todo el equipo del proyecto.",
        "Para crear un archivo de alineación que combine todos los pares de idiomas del proyecto."
      ]
    },
    "sourceId": "n2-519"
  },
  {
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Without fragment matching, how would you identify a target term from the TM in such a case?",
      "options": [
        "By launching a concordance search manually, identifying the term and entering it manually",
        "By creating a return package, opening its report and copying a segment status.",
        "By updating the project template, running QA and copying the first verification message.",
        "By importing the source file into the termbase and confirming every entry as approved."
      ]
    },
    "es": {
      "prompt": "Sin la búsqueda de coincidencias de fragmentos, ¿cómo identificarías en ese caso un término de destino en la memoria?",
      "options": [
        "Con una búsqueda de concordancia manual para localizar el término e introducirlo a mano.",
        "Creando un paquete de retorno, abriendo su informe y copiando un estado de segmento.",
        "Actualizando la plantilla, ejecutando la verificación y copiando su primer mensaje.",
        "Importando el archivo de origen a la base terminológica y aprobando todas las entradas."
      ]
    },
    "sourceId": "n2-613"
  },
  {
    "sourceId": "n1-46",
    "level": 1,
    "correct": 1,
    "en": {
      "prompt": "Are the sample files that can be loaded at initial start-up required for the Level 1 training course?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "You can uncheck the box ‘Load samples at initial start-up’."
    },
    "es": {
      "prompt": "¿Son necesarios para el curso de nivel 1 los archivos de ejemplo que se pueden cargar en el primer inicio?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Puedes desmarcar la casilla «Load samples at initial start-up»."
    }
  },
  {
    "sourceId": "n1-52",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Is the 30-day trial period long enough to complete the Level 1 training course?",
      "options": [
        "Yes",
        "No"
      ]
    },
    "es": {
      "prompt": "¿Basta el periodo de prueba de 30 días para completar el curso de nivel 1?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n1-54",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Does licence activation require an Internet connection?",
      "options": [
        "Yes",
        "No"
      ]
    },
    "es": {
      "prompt": "¿Se necesita una conexión a Internet para activar la licencia?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n1-55",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Are there other ways of activating the licence?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "Through Alternative activation options."
    },
    "es": {
      "prompt": "¿Hay otras formas de activar la licencia?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Mediante «Alternative activation options»."
    }
  },
  {
    "sourceId": "n1-56",
    "level": 1,
    "correct": 1,
    "en": {
      "prompt": "Do you have to go through the setup steps every time you start Trados Studio?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "Only the first time; after that, Trados Studio launches directly into the user interface."
    },
    "es": {
      "prompt": "¿Tienes que repetir los pasos de configuración cada vez que inicias Trados Studio?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Solo la primera vez. A partir de entonces, Trados Studio muestra directamente la interfaz."
    }
  },
  {
    "sourceId": "n1-60",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Does the UI of Trados change depending on the version of Trados you are using?",
      "options": [
        "Yes",
        "No"
      ]
    },
    "es": {
      "prompt": "¿Cambia la interfaz de Trados según la versión que uses?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n1-76",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Does the Studio 2024 Level 1 Certification exam include questions on the Studio 2024 New Features?",
      "options": [
        "Yes",
        "No"
      ]
    },
    "es": {
      "prompt": "¿Incluye el examen de certificación de nivel 1 de Studio 2024 preguntas sobre las novedades de Studio 2024?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n1-77",
    "level": 1,
    "correct": 1,
    "en": {
      "prompt": "Can Trados Studio open a file that is currently open in another application (e.g., MS Word)?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "It will show an error message saying that it cannot open the file."
    },
    "es": {
      "prompt": "¿Puede Trados Studio abrir un archivo que ya esté abierto en otra aplicación, por ejemplo, MS Word?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Aparece un mensaje de error que indica que no se puede abrir el archivo."
    }
  },
  {
    "sourceId": "n1-83",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Can you create a project to translate a single file?",
      "options": [
        "Yes",
        "No"
      ]
    },
    "es": {
      "prompt": "¿Puedes crear un proyecto para traducir un único archivo?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n1-88",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Can you use more than one TM while you translate?",
      "options": [
        "Yes",
        "No"
      ]
    },
    "es": {
      "prompt": "¿Puedes usar más de una memoria de traducción mientras traduces?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n1-91",
    "level": 1,
    "correct": 1,
    "en": {
      "prompt": "Are you editing the original document while you translate in Trados Studio?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "You translate in the bilingual, side-by-side format."
    },
    "es": {
      "prompt": "¿Estás editando el documento original cuando traduces en Trados Studio?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Traduces en el formato bilingüe, con el texto de origen y el de destino uno al lado del otro."
    }
  },
  {
    "sourceId": "n1-93",
    "level": 1,
    "correct": 1,
    "en": {
      "prompt": "Do you need the native application installed to translate a file in Trados Studio (e.g., Adobe InDesign)?",
      "options": [
        "Yes",
        "No"
      ]
    },
    "es": {
      "prompt": "¿Necesitas tener instalada la aplicación nativa, por ejemplo, Adobe InDesign, para traducir un archivo en Trados Studio?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n1-99",
    "level": 1,
    "correct": 1,
    "en": {
      "prompt": "Do you have to adapt the font size every time you open a document?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "The setting applies to ALL subsequent translation tasks."
    },
    "es": {
      "prompt": "¿Tienes que ajustar el tamaño de letra cada vez que abres un documento?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "El ajuste se aplica a todas las tareas de traducción posteriores."
    }
  },
  {
    "sourceId": "n1-100",
    "level": 1,
    "correct": 1,
    "en": {
      "prompt": "Does adapting the font size change the font sizes in the source or target document?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "It only affects the text in the Editor view."
    },
    "es": {
      "prompt": "¿Ajustar el tamaño de letra modifica los tamaños de letra del documento de origen o de destino?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Solo afecta al texto de la vista Editor."
    }
  },
  {
    "sourceId": "n1-106",
    "level": 1,
    "correct": 1,
    "en": {
      "prompt": "Does moving to the next segment with the Down key store your translation in the TM?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "It does NOT confirm the segment either."
    },
    "es": {
      "prompt": "¿Pasar al segmento siguiente con la tecla de flecha abajo guarda la traducción en la memoria?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Tampoco confirma el segmento."
    }
  },
  {
    "sourceId": "n1-112",
    "level": 1,
    "correct": 1,
    "en": {
      "prompt": "Do fuzzy values correspond precisely to a 'human' calculation based on the number of different words?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "They are algorithmic calculations."
    },
    "es": {
      "prompt": "¿Coinciden exactamente los porcentajes de similitud con un cálculo humano basado en el número de palabras diferentes?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Los porcentajes se calculan mediante un algoritmo."
    }
  },
  {
    "sourceId": "n1-113",
    "level": 1,
    "correct": 1,
    "en": {
      "prompt": "After you adapt and confirm a fuzzy match, does the match value change to 100%?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "The original fuzzy value is still displayed, to remind you to double-check it when reviewing."
    },
    "es": {
      "prompt": "Después de adaptar y confirmar una coincidencia parcial, ¿cambia el porcentaje de coincidencia al 100 %?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Se sigue mostrando el porcentaje original como recordatorio para que compruebes el segmento durante la revisión."
    }
  },
  {
    "sourceId": "n1-120",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Can you change a segment after you have confirmed it?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "Edit it and re-confirm it."
    },
    "es": {
      "prompt": "¿Puedes cambiar un segmento después de haberlo confirmado?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Edítalo y confírmalo de nuevo."
    }
  },
  {
    "sourceId": "n1-142",
    "level": 1,
    "correct": 1,
    "en": {
      "prompt": "Does saving the bilingual file change the original document?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "The source file stays untouched."
    },
    "es": {
      "prompt": "¿Guardar el archivo bilingüe modifica el documento original?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "El archivo de origen permanece intacto."
    }
  },
  {
    "sourceId": "n1-147",
    "level": 1,
    "correct": 1,
    "en": {
      "prompt": "Does the auto-save interval apply only to the current document?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "It is a general setting that applies to ALL documents."
    },
    "es": {
      "prompt": "¿Se aplica el intervalo de guardado automático solo al documento actual?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Es un ajuste general que se aplica a todos los documentos."
    }
  },
  {
    "sourceId": "n1-150",
    "level": 1,
    "correct": 1,
    "en": {
      "prompt": "Does the QuickPlace list only contain the formatting of the current segment?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "It also contains the formatting of the previous and following segments."
    },
    "es": {
      "prompt": "¿La lista de QuickPlace contiene solo el formato del segmento actual?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "También contiene el formato de los segmentos anterior y posterior."
    }
  },
  {
    "sourceId": "n1-152",
    "level": 1,
    "correct": 1,
    "en": {
      "prompt": "Can you remove bold formatting by clicking the b button again (as in MS Word)?",
      "options": [
        "Yes",
        "No"
      ]
    },
    "es": {
      "prompt": "¿Puedes quitar la negrita volviendo a pulsar el botón de negrita, como en MS Word?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n1-169",
    "level": 1,
    "correct": 1,
    "en": {
      "prompt": "Does the preview created with Ctrl+Shift+P update automatically as you translate?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "It is a static document."
    },
    "es": {
      "prompt": "¿La vista previa que se abre con Ctrl+Mayús+P se actualiza automáticamente mientras traduces?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Es un documento estático."
    }
  },
  {
    "sourceId": "n1-172",
    "level": 1,
    "correct": 1,
    "en": {
      "prompt": "Is the synchronization of the real-time preview one-way?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "Clicking a segment in the Editor selects it in the preview, and vice versa."
    },
    "es": {
      "prompt": "¿Es unidireccional la sincronización de la vista previa en tiempo real?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Si haces clic en un segmento en el Editor, se selecciona en la vista previa y viceversa."
    }
  },
  {
    "sourceId": "n1-198",
    "level": 1,
    "correct": 1,
    "en": {
      "prompt": "Can you re-use a TM if the project language pair is different?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "The TM must always match the project language pair."
    },
    "es": {
      "prompt": "¿Puedes reutilizar una memoria de traducción si la combinación de idiomas del proyecto es distinta?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "La memoria debe coincidir con la combinación de idiomas del proyecto."
    }
  },
  {
    "sourceId": "n1-203",
    "level": 1,
    "correct": 1,
    "en": {
      "prompt": "Do you have to add the TM manually for every project you create?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "The last TM that you used is 'remembered'."
    },
    "es": {
      "prompt": "¿Tienes que añadir manualmente la memoria de traducción cada vez que creas un proyecto?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Trados Studio recuerda la última memoria que utilizaste."
    }
  },
  {
    "sourceId": "n1-208",
    "level": 1,
    "correct": 1,
    "en": {
      "prompt": "Is automatic pre-translation done when you open a single file for translation?",
      "options": [
        "Yes",
        "No"
      ]
    },
    "es": {
      "prompt": "¿Se ejecuta la pretraducción automática al abrir un único archivo para traducir?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n2-31",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Can you configure Trados Studio to leave the target segment empty and insert the NMT match only when you request it?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "By unchecking Apply automated translation when no TM match is found in File > Options > Editor > Automation."
    },
    "es": {
      "prompt": "¿Puedes configurar Trados Studio para que deje vacío el segmento de destino e inserte la propuesta de NMT solo cuando la solicites?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "En File > Options > Editor > Automation, desmarca «Apply automated translation when no TM match is found»."
    }
  },
  {
    "sourceId": "n2-35",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Can NMT suggestions act as a source of AutoSuggest matches?",
      "options": [
        "Yes",
        "No"
      ]
    },
    "es": {
      "prompt": "¿Pueden las sugerencias de NMT servir como fuente de coincidencias de AutoSuggest?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n2-40",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Are machine translation providers enabled as AutoSuggest sources by default?",
      "options": [
        "Yes",
        "No"
      ]
    },
    "es": {
      "prompt": "¿Están habilitados por defecto los proveedores de traducción automática como fuentes de AutoSuggest?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n2-42",
    "level": 2,
    "correct": 1,
    "en": {
      "prompt": "By default, does Trados Studio search the NMT system if a TM hit (exact or fuzzy) is found?",
      "options": [
        "Yes",
        "No"
      ]
    },
    "es": {
      "prompt": "De forma predeterminada, ¿consulta Trados Studio el sistema de NMT si encuentra una coincidencia exacta o parcial en la memoria?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n2-54",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Is it possible to have all segments machine translated during project creation?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "By running the Pre-translate Files batch task with Apply automated translation selected under When no match found."
    },
    "es": {
      "prompt": "¿Es posible traducir todos los segmentos mediante traducción automática durante la creación del proyecto?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Ejecuta la tarea por lotes «Pre-translate Files» con «Apply automated translation» seleccionado en «When no match found»."
    }
  },
  {
    "sourceId": "n2-64",
    "level": 2,
    "correct": 1,
    "en": {
      "prompt": "Does the Trados Studio alignment algorithm make human intervention unnecessary?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "Some human intervention is usually necessary to achieve the desired result."
    },
    "es": {
      "prompt": "¿El algoritmo de alineación de Trados Studio hace innecesaria la intervención humana?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Suele ser necesaria cierta intervención humana para obtener el resultado deseado."
    }
  },
  {
    "sourceId": "n2-65",
    "level": 2,
    "correct": 1,
    "en": {
      "prompt": "Does the alignment process work differently depending on the target language?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "It works in the same way no matter which target language you choose."
    },
    "es": {
      "prompt": "¿Funciona de manera distinta la alineación según el idioma de destino?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Funciona de la misma manera con cualquier idioma de destino."
    }
  },
  {
    "sourceId": "n2-82",
    "level": 2,
    "correct": 1,
    "en": {
      "prompt": "Are alignments of average or low quality necessarily incorrect?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "The color and the trust score are just indications."
    },
    "es": {
      "prompt": "¿Son necesariamente incorrectas las alineaciones de calidad media o baja?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "El color y la puntuación de confianza son indicadores orientativos."
    }
  },
  {
    "sourceId": "n2-84",
    "level": 2,
    "correct": 1,
    "en": {
      "prompt": "Are segment pairs confirmed by default?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "They are unconfirmed by default."
    },
    "es": {
      "prompt": "¿Se confirman de forma predeterminada los pares de segmentos?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Los pares aparecen sin confirmar de forma predeterminada."
    }
  },
  {
    "sourceId": "n2-87",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Can you edit the content of source and target segments in the Alignment view?",
      "options": [
        "Yes",
        "No"
      ]
    },
    "es": {
      "prompt": "¿Puedes editar el contenido de los segmentos de origen y de destino en la vista Alineación?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n2-90",
    "level": 2,
    "correct": 1,
    "en": {
      "prompt": "Is it technically necessary to confirm ALL alignment pairs before importing them into the TM?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "Non-confirmed pairs can also be imported."
    },
    "es": {
      "prompt": "¿Es técnicamente necesario confirmar todos los pares de alineación antes de importarlos a la memoria de traducción?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "También se pueden importar pares sin confirmar."
    }
  },
  {
    "sourceId": "n2-92",
    "level": 2,
    "correct": 1,
    "en": {
      "prompt": "Are alignment results saved automatically?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "You have to save them yourself (Save > Save)."
    },
    "es": {
      "prompt": "¿Se guardan automáticamente los resultados de la alineación?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Tienes que guardarlos manualmente mediante Save > Save."
    }
  },
  {
    "sourceId": "n2-103",
    "level": 2,
    "correct": 1,
    "en": {
      "prompt": "Are disconnected segments imported into the TM?",
      "options": [
        "Yes",
        "No"
      ]
    },
    "es": {
      "prompt": "¿Se importan en la memoria de traducción los segmentos desconectados?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n2-111",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Is the option Add alignment metadata selected by default?",
      "options": [
        "Yes",
        "No"
      ]
    },
    "es": {
      "prompt": "¿Está seleccionada de forma predeterminada la opción «Add alignment metadata»?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n2-133",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Can QA options be configured individually for each project?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "Each project often has its own specific QA requirements."
    },
    "es": {
      "prompt": "¿Es posible configurar las opciones de control de calidad para cada proyecto por separado?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Cada proyecto suele tener sus propios requisitos de control de calidad."
    }
  },
  {
    "sourceId": "n2-146",
    "level": 2,
    "correct": 1,
    "en": {
      "prompt": "Does a verification message with the severity level Error prevent you from saving a file as target?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "It is just a visual indication that the issue is considered more severe."
    },
    "es": {
      "prompt": "¿Un mensaje de verificación con el nivel de gravedad «Error» impide guardar el archivo de destino?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "El indicador visual señala que la incidencia tiene mayor gravedad."
    }
  },
  {
    "sourceId": "n2-151",
    "level": 2,
    "correct": 1,
    "en": {
      "prompt": "Is it advisable to activate as many verification options as possible?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "The more options you activate, the more messages you get, and you may eventually be tempted to overlook them."
    },
    "es": {
      "prompt": "¿Conviene activar el mayor número posible de opciones de verificación?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Cuantas más opciones actives, más mensajes recibirás y más fácil será pasarlos por alto."
    }
  },
  {
    "sourceId": "n2-165",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "If you create a project template based on a project, are the QA Checker and Terminology Verifier settings included?",
      "options": [
        "Yes",
        "No"
      ]
    },
    "es": {
      "prompt": "Si creas una plantilla a partir de un proyecto, ¿se incluyen los ajustes de QA Checker y Terminology Verifier?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n2-166",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Can QA Checker and Terminology Verifier settings be exported to a file and loaded into another project?",
      "options": [
        "Yes",
        "No"
      ]
    },
    "es": {
      "prompt": "¿Puedes exportar los ajustes de QA Checker y Terminology Verifier a un archivo y cargarlos en otro proyecto?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n2-171",
    "level": 2,
    "correct": 1,
    "en": {
      "prompt": "Can you see by default in the Term Recognition window which term is allowed and which is forbidden?",
      "options": [
        "Yes",
        "No"
      ]
    },
    "es": {
      "prompt": "¿Puedes distinguir de forma predeterminada en la ventana «Term Recognition» qué término está permitido y cuál está prohibido?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n2-177",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Can verification be applied to a whole document after it has been translated?",
      "options": [
        "Yes",
        "No"
      ]
    },
    "es": {
      "prompt": "¿Se puede aplicar la verificación a todo un documento después de traducirlo?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n2-191",
    "level": 2,
    "correct": 1,
    "en": {
      "prompt": "Can ALL issues be fixed just by clicking Change?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "Issues such as target segments that are too long need manual editing, as they require linguistic judgment."
    },
    "es": {
      "prompt": "¿Se pueden corregir todos los problemas con solo pulsar «Change»?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Algunos, como los segmentos de destino demasiado largos, requieren edición manual y criterio lingüístico."
    }
  },
  {
    "sourceId": "n2-198",
    "level": 2,
    "correct": 1,
    "en": {
      "prompt": "Does changing the segment status in this way update the TM?",
      "options": [
        "Yes",
        "No"
      ]
    },
    "es": {
      "prompt": "¿Cambiar el estado del segmento de esta manera actualiza la memoria de traducción?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n2-201",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Does QA Checker offer any option for checking numbers?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "The Check number option, with basic functionality."
    },
    "es": {
      "prompt": "¿Ofrece QA Checker alguna opción para comprobar los números?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "La opción «Check number» ofrece funciones básicas."
    }
  },
  {
    "sourceId": "n2-212",
    "level": 2,
    "correct": 1,
    "en": {
      "prompt": "Is the information in the System Fields window entered manually?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "It is captured automatically while a document is translated in Trados Studio."
    },
    "es": {
      "prompt": "¿Se introduce manualmente la información de la ventana «System Fields»?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Se recoge automáticamente mientras se traduce un documento en Trados Studio."
    }
  },
  {
    "sourceId": "n2-221",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Can you edit both the source and target segments of a TU?",
      "options": [
        "Yes",
        "No"
      ]
    },
    "es": {
      "prompt": "¿Puedes editar tanto el segmento de origen como el de destino de una unidad de traducción?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n2-227",
    "level": 2,
    "correct": 1,
    "en": {
      "prompt": "Can committed edits and deletions be undone?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "There is no equivalent of Ctrl+Z in TM maintenance."
    },
    "es": {
      "prompt": "¿Se pueden deshacer las modificaciones y eliminaciones que ya se han aplicado?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "En el mantenimiento de memorias no hay un equivalente a Ctrl+Z."
    }
  },
  {
    "sourceId": "n1-4",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What will you learn in the Level 1 training course (among other things)?",
      "options": [
        "How to translate single files. How to set up translation projects to translate several files as part of the same job. How to make the most of Trados Studio’s key translation features.",
        "Align existing bilingual documents, maintain translation memory fields and consolidate duplicate units.",
        "Configure detailed XML file rules, process multilingual Excel files and create custom subtitle filters.",
        "Set up translation management workflows, manage cloud permissions and assign tasks to external vendors."
      ]
    },
    "es": {
      "prompt": "¿Qué aprenderás en el curso de nivel 1, entre otras cosas?",
      "options": [
        "Traducir archivos individuales, crear proyectos con varios archivos y aprovechar las principales funciones de traducción de Trados Studio.",
        "Alinear documentos bilingües, mantener los campos de las memorias y consolidar unidades duplicadas.",
        "Configurar reglas detalladas de XML, procesar Excel multilingüe y crear filtros de subtítulos personalizados.",
        "Configurar flujos de gestión, administrar permisos en la nube y asignar tareas a proveedores externos."
      ]
    }
  },
  {
    "sourceId": "n1-35",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Which are some of the features that are included in the Professional edition?",
      "options": [
        "Everything that is included in the Freelance edition. Creation of translation packages that can be sent to external translators and reviewers. ‘PerfectMatch: Use & Create’. Translation Quality Assessment (TQA).",
        "All Freelance features, automatic generation of termbases from review files, terminology verification in Excel and replacement of project templates with translation memories.",
        "All Freelance features, creation of external review packages only, exclusion of PerfectMatch and replacement of TQA with spelling verification.",
        "All Freelance features, creation of NMT engines from project templates, alignment of terminology entries and editing of source files in the Reports view."
      ]
    },
    "es": {
      "prompt": "¿Qué funciones se incluyen en la edición Professional?",
      "options": [
        "Todas las de Freelance, la creación de paquetes para traductores y revisores externos, el uso y la creación de PerfectMatch y la evaluación de la calidad de la traducción (TQA).",
        "Todas las de Freelance, generación automática de bases terminológicas a partir de archivos de revisión, verificación terminológica en Excel y sustitución de plantillas por memorias.",
        "Todas las de Freelance, creación exclusiva de paquetes de revisión externa, exclusión de PerfectMatch y sustitución de TQA por la revisión ortográfica.",
        "Todas las de Freelance, creación de motores de NMT a partir de plantillas, alineación de entradas terminológicas y edición del original en la vista Informes."
      ]
    }
  },
  {
    "sourceId": "n1-149",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What are three ways of applying character formatting to the target segment?",
      "options": [
        "The formatting buttons of the ribbon (e.g., b, u). Selecting the target word and clicking the formatted word in the source while keeping Ctrl pressed. Selecting the target word and pressing Ctrl+, (QuickPlace).",
        "Run the Verify batch task, select the source word in the Files view or accept a concordance result in the Translation Memories view.",
        "Change the font size in Editor settings, export the bilingual file for external review or lock the segment using the context menu.",
        "Accept a translation memory match, change the source font in the preview or open the Find and Replace window to replace the entire segment."
      ]
    },
    "es": {
      "prompt": "¿Cuáles son tres formas de aplicar formato de caracteres al segmento de destino?",
      "options": [
        "Usar los botones de formato de la cinta, seleccionar la palabra de destino y hacer clic en la de origen con Ctrl pulsado, o seleccionar la palabra de destino y pulsar Ctrl+, (QuickPlace).",
        "Ejecutar la tarea Verificar, seleccionar la palabra de origen en la vista Archivos o aceptar un resultado de concordancia en la vista Memorias de traducción.",
        "Cambiar el tamaño de letra en los ajustes del Editor, exportar el archivo bilingüe para revisión externa o bloquear el segmento desde el menú contextual.",
        "Aceptar una coincidencia de memoria, cambiar la letra del original en la vista previa o abrir Buscar y reemplazar para sustituir el segmento entero."
      ]
    }
  },
  {
    "sourceId": "n1-392",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What are some of the advantages of using a termbase rather than a separate file (e.g., an Excel-based glossary)?",
      "options": [
        "The current segment will be automatically scanned for any known terminology. Plus, if a term is found, it will be clearly indicated in Trados Studio. NO need to copy and paste terms, as you can quickly insert them through AutoSuggest.",
        "Trados Studio confirms all segments containing approved terminology, then updates the translation memory with the proposed equivalents automatically.",
        "Trados Studio aligns the glossary with the source file, converts the entries to bilingual segments and locks them in the Editor.",
        "Trados Studio applies PerfectMatch to every term and automatically replaces all occurrences in the translated document."
      ]
    },
    "es": {
      "prompt": "¿Qué ventajas tiene usar una base terminológica frente a un archivo aparte, como un glosario de Excel?",
      "options": [
        "Trados Studio examina automáticamente el segmento actual e indica los términos reconocidos. AutoSuggest permite insertarlos sin copiar y pegar.",
        "Trados Studio confirma todos los segmentos con terminología aprobada y actualiza la memoria con los equivalentes propuestos.",
        "Trados Studio alinea el glosario con el archivo de origen, convierte las entradas en segmentos bilingües y los bloquea en el Editor.",
        "Trados Studio aplica PerfectMatch a cada término y sustituye automáticamente todas las apariciones en el documento traducido."
      ]
    }
  },
  {
    "sourceId": "n2-267",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Which options are available under Show Markup?",
      "options": [
        "No Markup: it shows the revised version (as if ALL changes were accepted). Show Original: it shows the version before any revisions (as if ALL changes were rejected). Show Markup: it shows the tracked changes (default option).",
        "No Markup displays the source; Show Original displays the segment status; Show Markup displays terminology warnings from the project termbase.",
        "No Markup hides locked segments; Show Original displays only fuzzy matches; Show Markup displays the results of project verification.",
        "No Markup displays only insertions; Show Original displays only deletions; Show Markup shows only the comments from the review."
      ]
    },
    "es": {
      "prompt": "¿Qué opciones están disponibles en «Show Markup»?",
      "options": [
        "«No Markup» muestra la versión revisada, «Show Original» muestra la versión anterior a las revisiones y «Show Markup» muestra el control de cambios.",
        "«No Markup» muestra el original, «Show Original» muestra el estado del segmento y «Show Markup» muestra los avisos terminológicos de la base del proyecto.",
        "«No Markup» oculta los segmentos bloqueados, «Show Original» muestra las coincidencias parciales y «Show Markup» muestra los resultados de la verificación.",
        "«No Markup» muestra solo inserciones, «Show Original» muestra solo eliminaciones y «Show Markup» muestra solo comentarios de la revisión."
      ]
    }
  },
  {
    "sourceId": "n2-496",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Which characteristics do segments transferred with PerfectMatch have?",
      "options": [
        "They are marked with the PM translation origin indicator. They have the Signed Off status. They are locked (lock icon).",
        "They have the MT origin indicator, have Draft status and remain unlocked.",
        "They have a context-match origin, have Translated status and remain unlocked.",
        "They have a fuzzy-match percentage, have Rejected status and are locked."
      ]
    },
    "es": {
      "prompt": "¿Qué características tienen los segmentos transferidos mediante PerfectMatch?",
      "options": [
        "Llevan el indicador de origen PM, tienen el estado «Signed Off» y están bloqueados.",
        "Llevan el indicador de origen MT, tienen el estado «Draft» y quedan desbloqueados.",
        "Tienen origen de coincidencia de contexto, estado «Translated» y quedan desbloqueados.",
        "Llevan un porcentaje de coincidencia parcial, tienen el estado «Rejected» y están bloqueados."
      ]
    }
  },
  {
    "sourceId": "n2-673",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What are the downsides of AutoSuggest dictionaries compared with upgraded TMs?",
      "options": [
        "There is NO indication (e.g., in the Term Recognition or Translation Results window) of whether hits are available; you only find out when you start typing. You cannot expand the suggestions to view the full segment. They are NOT updated while you translate; you need to re-create them.",
        "Hits appear only in the verification report. The whole target file is displayed as a suggestion and the dictionaries are rebuilt every time the file is opened.",
        "Hits appear only in the Alignment view. Suggestions include the whole bilingual file and the dictionaries are refreshed when a return package is created.",
        "Hits appear only after project pre-translation. Suggestions show the full segment and the dictionaries can only be updated in the project template."
      ]
    },
    "es": {
      "prompt": "¿Qué desventajas tienen los diccionarios de AutoSuggest frente a las memorias de traducción actualizadas?",
      "options": [
        "Las coincidencias solo se descubren al escribir. No puedes desplegar las sugerencias para ver el segmento completo y debes recrear los diccionarios para actualizarlos.",
        "Las coincidencias solo aparecen en el informe de verificación. La sugerencia muestra el archivo de destino entero y los diccionarios se reconstruyen al abrirlo.",
        "Las coincidencias solo aparecen en la vista Alineación. Las sugerencias muestran el archivo bilingüe entero y los diccionarios se actualizan al crear el paquete de retorno.",
        "Las coincidencias solo aparecen después de pretraducir el proyecto. Las sugerencias muestran el segmento entero y los diccionarios solo se actualizan en la plantilla."
      ]
    }
  },
  {
    "sourceId": "n1-217",
    "level": 1,
    "correct": 1,
    "en": {
      "prompt": "Do TMs pre-translate individual words inside a segment?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "They always pre-translate the entire segment."
    },
    "es": {
      "prompt": "¿Las memorias de traducción pretraducen palabras sueltas dentro de un segmento?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Siempre pretraducen el segmento completo."
    }
  },
  {
    "sourceId": "n1-226",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Are pre-translated segments confirmed automatically?",
      "options": [
        "Yes",
        "No"
      ]
    },
    "es": {
      "prompt": "¿Se confirman automáticamente los segmentos pretraducidos?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n1-227",
    "level": 1,
    "correct": 1,
    "en": {
      "prompt": "Are fuzzy matches taken into account during pre-translation by default?",
      "options": [
        "Yes",
        "No"
      ]
    },
    "es": {
      "prompt": "¿Se tienen en cuenta por defecto las coincidencias parciales durante la pretraducción?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n1-234",
    "level": 1,
    "correct": 1,
    "en": {
      "prompt": "Do you always insert segment fragments as they are?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "Depending on the target language, you may have to adapt them (e.g., inflected forms)."
    },
    "es": {
      "prompt": "¿Insertas siempre los fragmentos de segmento tal cual?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Según el idioma de destino, puede ser necesario adaptarlos, por ejemplo, cambiando su flexión."
    }
  },
  {
    "sourceId": "n1-238",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Does the concordance search also work for the target language?",
      "options": [
        "Yes",
        "No"
      ]
    },
    "es": {
      "prompt": "¿Funciona la búsqueda de concordancia también en el idioma de destino?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n1-244",
    "level": 1,
    "correct": 1,
    "en": {
      "prompt": "Does changing the minimum match value in the Project Settings apply to other projects?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "It only applies to the current project (unless you create a template from it)."
    },
    "es": {
      "prompt": "¿Cambiar el porcentaje mínimo de coincidencia en la configuración del proyecto afecta a otros proyectos?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Solo afecta al proyecto actual, salvo que crees una plantilla a partir de él."
    }
  },
  {
    "sourceId": "n1-256",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "If you translate a single file, do opening it as a single document and creating a project produce the same outcome?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "It is up to you to decide which approach you prefer."
    },
    "es": {
      "prompt": "Si traduces un único archivo, ¿obtienes el mismo resultado al abrirlo como documento individual que al crear un proyecto?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Puedes elegir el método que prefieras."
    }
  },
  {
    "sourceId": "n1-261",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "When you use a project template, can you create the project directly from the first page of the wizard?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "This allows for easy, one-step project creation."
    },
    "es": {
      "prompt": "Cuando usas una plantilla de proyecto, ¿puedes crear el proyecto directamente desde la primera página del asistente?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Así puedes crear el proyecto en un solo paso."
    }
  },
  {
    "sourceId": "n1-274",
    "level": 1,
    "correct": 1,
    "en": {
      "prompt": "Do very low fuzzy matches require little post-editing work?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "They often require almost the same amount of work as segments that need to be translated from scratch."
    },
    "es": {
      "prompt": "¿Requieren poco trabajo de posedición las coincidencias con un porcentaje muy bajo?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Suelen requerir casi tanto trabajo como los segmentos que hay que traducir desde cero."
    }
  },
  {
    "sourceId": "n1-293",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Do you still need to verify repaired fuzzy matches?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "Fuzzy match repair may NOT pick up ALL of the changes, so you may need to make your own modifications."
    },
    "es": {
      "prompt": "¿Tienes que verificar las coincidencias parciales reparadas?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "La reparación puede dejar cambios sin detectar, por lo que quizá tengas que hacer ajustes."
    }
  },
  {
    "sourceId": "n1-296",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "When several files are opened at the same time, can a translation be auto-propagated from one file to another?",
      "options": [
        "Yes",
        "No"
      ]
    },
    "es": {
      "prompt": "Cuando abres varios archivos a la vez, ¿se puede autopropagar una traducción de un archivo a otro?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n1-302",
    "level": 1,
    "correct": 1,
    "en": {
      "prompt": "Can you edit a source segment by typing in the source column?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "You need to use the Edit Source command from the right-click menu."
    },
    "es": {
      "prompt": "¿Puedes editar un segmento de origen escribiendo en la columna de origen?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Debes usar «Edit Source» en el menú contextual."
    }
  },
  {
    "sourceId": "n1-305",
    "level": 1,
    "correct": 1,
    "en": {
      "prompt": "Does the Edit Source function allow you to apply formatting or to insert or move tags?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "It only allows you to edit the source text itself."
    },
    "es": {
      "prompt": "¿Permite «Edit Source» aplicar formato o insertar o mover etiquetas?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Solo permite editar el texto de origen."
    }
  },
  {
    "sourceId": "n1-306",
    "level": 1,
    "correct": 1,
    "en": {
      "prompt": "When you correct a source segment, are you changing the original document?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "The corrections are made only inside the bilingual SDL XLIFF document, from which the TM is updated."
    },
    "es": {
      "prompt": "Cuando corriges un segmento de origen, ¿estás modificando el documento original?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "El cambio solo se hace en el documento bilingüe SDLXLIFF, a partir del cual se actualiza la memoria."
    }
  },
  {
    "sourceId": "n1-307",
    "level": 1,
    "correct": 1,
    "en": {
      "prompt": "Are semi-colons considered segment delimiters?",
      "options": [
        "Yes",
        "No"
      ]
    },
    "es": {
      "prompt": "¿Se consideran los puntos y coma delimitadores de segmento?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n1-310",
    "level": 1,
    "correct": 1,
    "en": {
      "prompt": "When you split or merge segments, are the subsequent segments re-numbered?",
      "options": [
        "Yes",
        "No"
      ]
    },
    "es": {
      "prompt": "Al dividir o unir segmentos, ¿se renumeran los segmentos siguientes?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n1-332",
    "level": 1,
    "correct": 1,
    "en": {
      "prompt": "Do the settings configured in the Editor section of the Options window apply only to the current project?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "They apply to ALL projects."
    },
    "es": {
      "prompt": "¿Los ajustes de la sección Editor de «Options» afectan únicamente al proyecto actual?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Se aplican a todos los proyectos."
    }
  },
  {
    "sourceId": "n1-343",
    "level": 1,
    "correct": 1,
    "en": {
      "prompt": "Let us assume that your customer sends you an additional file after you have created the project. Do you need to create a new project?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "It is more convenient to add the file to the existing project with the Add Files button."
    },
    "es": {
      "prompt": "Supón que el cliente te envía un archivo adicional después de crear el proyecto. ¿Tienes que crear un proyecto nuevo?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Es más práctico añadir el archivo al proyecto existente con «Add Files»."
    }
  },
  {
    "sourceId": "n1-352",
    "level": 1,
    "correct": 1,
    "en": {
      "prompt": "Are the bilingual files deleted when you run the Finalize task?",
      "options": [
        "Yes",
        "No"
      ]
    },
    "es": {
      "prompt": "¿Se eliminan los archivos bilingües al ejecutar la tarea «Finalize»?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n1-354",
    "level": 1,
    "correct": 1,
    "en": {
      "prompt": "Does marking a project as complete do anything of consequence to the project?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "It only flags it visually as complete."
    },
    "es": {
      "prompt": "¿Marcar un proyecto como completado tiene algún efecto sobre el proyecto?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Solo cambia la indicación visual para mostrarlo como completado."
    }
  },
  {
    "sourceId": "n2-232",
    "level": 2,
    "correct": 1,
    "en": {
      "prompt": "Is the search string highlighted within the search results?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "You can use the Find functionality (Ctrl+F) to highlight it."
    },
    "es": {
      "prompt": "¿Se resalta el texto buscado dentro de los resultados?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Puedes resaltarlo con «Find» (Ctrl+F)."
    }
  },
  {
    "sourceId": "n2-235",
    "level": 2,
    "correct": 1,
    "en": {
      "prompt": "Let us assume that a term has to be replaced in about 500 TUs. Is editing each TU individually the best option?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "It is better to use the find and replace feature."
    },
    "es": {
      "prompt": "Supón que tienes que sustituir un término en unas 500 unidades de traducción. ¿Es mejor editar cada unidad por separado?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Conviene usar la función de búsqueda y sustitución."
    }
  },
  {
    "sourceId": "n2-240",
    "level": 2,
    "correct": 1,
    "en": {
      "prompt": "After clicking Replace All, are the changes already permanent?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "They are pending (yellow background) until you click Commit Changes."
    },
    "es": {
      "prompt": "Después de pulsar «Replace All», ¿son definitivos los cambios?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Quedan pendientes, con fondo amarillo, hasta que pulses «Commit Changes»."
    }
  },
  {
    "sourceId": "n2-248",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Does running a replace operation on multiple segments bear any risk?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "It always bears the risk of introducing mistakes."
    },
    "es": {
      "prompt": "¿Conlleva algún riesgo realizar una sustitución en varios segmentos?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Siempre existe el riesgo de introducir errores."
    }
  },
  {
    "sourceId": "n2-252",
    "level": 2,
    "correct": 1,
    "en": {
      "prompt": "In technical terms, is there any difference between reviewing a human translation and reviewing machine translation results?",
      "options": [
        "Yes",
        "No"
      ]
    },
    "es": {
      "prompt": "Desde el punto de vista técnico, ¿es distinto revisar una traducción humana de revisar el resultado de una traducción automática?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n2-257",
    "level": 2,
    "correct": 1,
    "en": {
      "prompt": "Is the Term Recognition window shown by default in review mode?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "You can display it from the View tab of the ribbon."
    },
    "es": {
      "prompt": "¿Se muestra de forma predeterminada la ventana «Term Recognition» en el modo de revisión?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Puedes mostrarla desde la pestaña «View» de la cinta."
    }
  },
  {
    "sourceId": "n2-258",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Is Track Changes switched on by default when you open a file for review?",
      "options": [
        "Yes",
        "No"
      ]
    },
    "es": {
      "prompt": "¿Se activa de forma predeterminada «Track Changes» al abrir un archivo para revisión?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n2-275",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Can you add comments to segments that do NOT contain any changes?",
      "options": [
        "Yes",
        "No"
      ]
    },
    "es": {
      "prompt": "¿Puedes añadir comentarios a segmentos en los que no se ha hecho ningún cambio?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n2-279",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Are tracked changes carried over into the target Word file?",
      "options": [
        "Yes",
        "No"
      ]
    },
    "es": {
      "prompt": "¿Se trasladan los cambios registrados al archivo Word de destino?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n2-280",
    "level": 2,
    "correct": 1,
    "en": {
      "prompt": "Are comments carried over into the target document by default?",
      "options": [
        "Yes",
        "No"
      ]
    },
    "es": {
      "prompt": "¿Se trasladan los comentarios de forma predeterminada al documento de destino?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n2-289",
    "level": 2,
    "correct": 1,
    "en": {
      "prompt": "Let us assume that you have rejected a few segments. Will the progress value in the Files view be 100%?",
      "options": [
        "Yes",
        "No"
      ]
    },
    "es": {
      "prompt": "Supón que has rechazado algunos segmentos. ¿La vista Archivos mostrará un progreso del 100 %?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n2-294",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Are tracked changes and comments made in Trados Studio carried over to the export document?",
      "options": [
        "Yes",
        "No"
      ]
    },
    "es": {
      "prompt": "¿Se trasladan al documento de exportación los cambios registrados y los comentarios hechos en Trados Studio?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n2-295",
    "level": 2,
    "correct": 1,
    "en": {
      "prompt": "Is character formatting shown in the export document?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "Tags (e.g., <5>) are used instead to retain formatting information."
    },
    "es": {
      "prompt": "¿Se muestra el formato de caracteres en el documento de exportación?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Para conservar la información de formato se usan etiquetas, como <5>."
    }
  },
  {
    "sourceId": "n2-298",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Is the track changes function enabled by default in the export document?",
      "options": [
        "Yes",
        "No"
      ]
    },
    "es": {
      "prompt": "¿Está activado por defecto el control de cambios en el documento de exportación?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n2-302",
    "level": 2,
    "correct": 1,
    "en": {
      "prompt": "Does exporting for external review work ONLY for MS Word files?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "It works for ALL file formats supported by Trados Studio (e.g., XML, InDesign, FrameMaker)."
    },
    "es": {
      "prompt": "¿La exportación para revisión externa funciona solo con archivos de MS Word?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Funciona con todos los formatos que admite Trados Studio, como XML, InDesign y FrameMaker."
    }
  },
  {
    "sourceId": "n2-309",
    "level": 2,
    "correct": 1,
    "en": {
      "prompt": "Are comments stored in the TM?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "Only in the SDLXLIFF document."
    },
    "es": {
      "prompt": "¿Se guardan los comentarios en la memoria de traducción?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Solo en el documento SDLXLIFF."
    }
  },
  {
    "sourceId": "n2-310",
    "level": 2,
    "correct": 1,
    "en": {
      "prompt": "Does accepting or rejecting changes change the confirmation status of the segments?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "Some segments may still have the Translation Rejected status."
    },
    "es": {
      "prompt": "¿Aceptar o rechazar cambios modifica el estado de confirmación de los segmentos?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Algunos segmentos pueden seguir con el estado «Translation Rejected»."
    }
  },
  {
    "sourceId": "n2-313",
    "level": 2,
    "correct": 1,
    "en": {
      "prompt": "Are tracked changes stored in the TM?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "The TM stores ONLY the final version of a segment."
    },
    "es": {
      "prompt": "¿Los cambios registrados se almacenan en la memoria de traducción?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "La memoria guarda solo la versión final del segmento."
    }
  },
  {
    "sourceId": "n2-316",
    "level": 2,
    "correct": 1,
    "en": {
      "prompt": "Let us assume that you want other translators to use your termbase. Do you have to send them termbase files regularly?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "You can create a link that allows them to access your termbases via their web browser or from Trados Studio."
    },
    "es": {
      "prompt": "Supón que quieres que otros traductores usen tu base terminológica. ¿Tienes que enviarles periódicamente los archivos de la base?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Puedes generar un enlace que les permita acceder a las bases desde el navegador o desde Trados Studio."
    }
  },
  {
    "sourceId": "n2-332",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Can you migrate file-based TMs to the cloud from Trados Studio?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "From the Translation Memories view, with Migrate to Cloud > Migrate Local Translation Memories to Cloud."
    },
    "es": {
      "prompt": "¿Puedes migrar a la nube memorias basadas en archivos desde Trados Studio?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "En la vista Memorias de traducción, mediante Migrate to Cloud > Migrate Local Translation Memories to Cloud."
    }
  },
  {
    "sourceId": "n1-31a",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Is it possible to work in Trados without a TM?",
      "options": [
        "Yes",
        "No"
      ]
    },
    "es": {
      "prompt": "¿Es posible trabajar en Trados sin una memoria de traducción?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n1-31b",
    "level": 1,
    "correct": 1,
    "en": {
      "prompt": "Working in Trados without a TM — Is it advisable?",
      "options": [
        "Yes",
        "No"
      ]
    },
    "es": {
      "prompt": "Trabajar en Trados sin una memoria de traducción. ¿Es aconsejable?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n1-67",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Do the ribbon buttons change?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "They change with each view, reflecting the tasks that you will perform in that view."
    },
    "es": {
      "prompt": "¿Cambian los botones de la cinta?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Cambian según la vista y reflejan las tareas disponibles en ella."
    }
  },
  {
    "sourceId": "n2-53",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Can you change the maximum number of hits shown in the Translation Results window?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "In Project Settings > Language Pairs > All Language Pairs > Translation Memory and Automated Translation > Search."
    },
    "es": {
      "prompt": "¿Puedes cambiar el número máximo de coincidencias que muestra la ventana «Translation Results»?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "En Project Settings > Language Pairs > All Language Pairs > Translation Memory and Automated Translation > Search."
    }
  },
  {
    "sourceId": "n1-22a",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "The TM stores ‘Words are marked with a red underline.’ (A) and its translation. The next sentence is ‘Words are marked with a green underline.’ (B). What will the TM do?",
      "options": [
        "Suggest sentence (A) as a fuzzy match.",
        "Suggest sentence (A) as an exact match.",
        "Treat sentence (A) as a termbase match.",
        "Insert sentence (A) as a context match."
      ]
    },
    "es": {
      "prompt": "La memoria contiene «Words are marked with a red underline» (A) y su traducción. La siguiente oración es «Words are marked with a green underline» (B). ¿Qué hará la memoria de traducción?",
      "options": [
        "Sugerir la oración (A) como coincidencia parcial.",
        "Sugerir la oración (A) como coincidencia exacta.",
        "Tratar la oración (A) como coincidencia terminológica.",
        "Insertar la oración (A) como coincidencia de contexto."
      ]
    }
  },
  {
    "sourceId": "n1-22b",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "The TM stores ‘Words are marked with a red underline.’ (A) and its translation. The next sentence is ‘Words are marked with a green underline.’ (B). The TM suggests sentence (A) as a fuzzy match. What does the translator have to do?",
      "options": [
        "Replace the translation for ‘red’ with the translation for ‘green’.",
        "Keep the translation for ‘red’ and confirm the segment unchanged.",
        "Replace the translation for ‘underline’ with the translation for ‘green’.",
        "Apply the previous translation unchanged as a PerfectMatch result."
      ]
    },
    "es": {
      "prompt": "La memoria contiene «Words are marked with a red underline» (A) y su traducción. La siguiente oración es «Words are marked with a green underline» (B). La memoria sugiere la oración (A) como coincidencia parcial. ¿Qué debe hacer el traductor?",
      "options": [
        "Sustituir la traducción de «red» por la de «green».",
        "Conservar la traducción de «red» y confirmar el segmento tal cual.",
        "Sustituir la traducción de «underline» por la de «green».",
        "Aplicar la traducción anterior tal cual como resultado de PerfectMatch."
      ]
    }
  },
  {
    "sourceId": "n1-357",
    "level": 1,
    "correct": 1,
    "en": {
      "prompt": "When you remove a project from the list, are the project files deleted?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "They remain in the folder where you created them."
    },
    "es": {
      "prompt": "Cuando quitas un proyecto de la lista, ¿se eliminan sus archivos?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Se conservan en la carpeta donde los creaste."
    }
  },
  {
    "sourceId": "n1-389",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "While you translate, are you allowed to add new source/target term pairs to the termbase?",
      "options": [
        "Yes",
        "No"
      ]
    },
    "es": {
      "prompt": "Mientras traduces, ¿puedes añadir a la base terminológica nuevos pares de términos en los idiomas de origen y de destino?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n1-391",
    "level": 1,
    "correct": 1,
    "en": {
      "prompt": "Are terms automatically added to the termbase whenever you confirm a segment (as it happens with TMs)?",
      "options": [
        "Yes",
        "No"
      ]
    },
    "es": {
      "prompt": "¿Se añaden términos automáticamente a la base terminológica cuando confirmas un segmento, tal como ocurre con las memorias?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n1-407",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "To use cloud capabilities from WITHIN Trados, do you need to be logged in?",
      "options": [
        "Yes",
        "No"
      ]
    },
    "es": {
      "prompt": "Para usar las funciones en la nube desde Trados Studio, ¿es necesario iniciar sesión?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n1-422",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Can a translation engine contain several TMs?",
      "options": [
        "Yes",
        "No"
      ]
    },
    "es": {
      "prompt": "¿Puede un motor de traducción contener varias memorias de traducción?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n1-424",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Can Language processing rules be customized?",
      "options": [
        "Yes",
        "No"
      ]
    },
    "es": {
      "prompt": "¿Se pueden personalizar las reglas de procesamiento del idioma?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n1-426",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "If you create a Cloud project through Trados Studio, can you process it in the web browser and vice-versa?",
      "options": [
        "Yes",
        "No"
      ]
    },
    "es": {
      "prompt": "Si creas un proyecto en la nube desde Trados Studio, ¿puedes trabajar en él desde el navegador y viceversa?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n1-429",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Will you be notified by email once your project has been prepared in the Cloud?",
      "options": [
        "Yes",
        "No"
      ]
    },
    "es": {
      "prompt": "¿Recibirás un aviso por correo electrónico cuando el proyecto esté preparado en la nube?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n2-341",
    "level": 2,
    "correct": 1,
    "en": {
      "prompt": "Can Cloud TMs be selected directly from within Trados Studio?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "They must be placed inside a translation engine."
    },
    "es": {
      "prompt": "¿Se pueden seleccionar directamente desde Trados Studio las memorias de traducción en la nube?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Deben formar parte de un motor de traducción."
    }
  },
  {
    "sourceId": "n2-351",
    "level": 2,
    "correct": 1,
    "en": {
      "prompt": "Are the termbase description and copyright mandatory?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "They are optional."
    },
    "es": {
      "prompt": "¿Son obligatorios la descripción y el aviso de derechos de autor de la base terminológica?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Ambos son opcionales."
    }
  },
  {
    "sourceId": "n2-355",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Can you migrate file-based termbases to the cloud from Trados Studio?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "From the Translation Memories view, with Migrate to Cloud > Migrate Local Termbase to Cloud."
    },
    "es": {
      "prompt": "¿Puedes migrar bases terminológicas locales a la nube desde Trados Studio?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "En la vista Memorias de traducción, mediante Migrate to Cloud > Migrate Local Termbase to Cloud."
    }
  },
  {
    "sourceId": "n2-357",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Can Cloud resources be used in parallel with file-based TMs and termbases?",
      "options": [
        "Yes",
        "No"
      ]
    },
    "es": {
      "prompt": "¿Puedes usar recursos en la nube junto a memorias de traducción y bases terminológicas basadas en archivos?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n2-359",
    "level": 2,
    "correct": 1,
    "en": {
      "prompt": "The Update box for the entire engine is checked. Will ALL the TMs of the engine be updated during translation?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "ONLY the TMs selected to update in the engine."
    },
    "es": {
      "prompt": "La casilla «Update» está marcada para todo el motor. ¿Se actualizarán todas sus memorias durante la traducción?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Solo las memorias marcadas para actualizarse en la configuración del motor."
    }
  },
  {
    "sourceId": "n2-361",
    "level": 2,
    "correct": 1,
    "en": {
      "prompt": "Does translating with Cloud resources work differently from translating with file-based resources?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "It works in the same way (term recognition, TM lookup, concordance search)."
    },
    "es": {
      "prompt": "¿Se traduce de forma distinta con recursos en la nube que con recursos basados en archivos?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "El reconocimiento terminológico, la búsqueda en memorias y la concordancia funcionan de la misma manera."
    }
  },
  {
    "sourceId": "n2-363",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Can you add terms to a Cloud termbase from within Trados Studio?",
      "options": [
        "Yes",
        "No"
      ]
    },
    "es": {
      "prompt": "¿Puedes añadir términos a una base terminológica en la nube desde Trados Studio?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n2-367",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Can you create Cloud projects directly from Trados Studio?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "With Create new project > Create cloud project, based on a Cloud project template."
    },
    "es": {
      "prompt": "¿Puedes crear proyectos en la nube directamente desde Trados Studio?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Mediante Create new project > Create cloud project, a partir de una plantilla en la nube."
    }
  },
  {
    "sourceId": "n2-380",
    "level": 2,
    "correct": 1,
    "en": {
      "prompt": "By default, does Trados Studio suggest fuzzy matches if an exact match is found?",
      "options": [
        "Yes",
        "No"
      ]
    },
    "es": {
      "prompt": "De forma predeterminada, ¿sugiere Trados Studio coincidencias parciales si encuentra una coincidencia exacta?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n2-404",
    "level": 2,
    "correct": 1,
    "en": {
      "prompt": "Is the segment confirmed when you press Ctrl+Shift+U?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "You still need to confirm it."
    },
    "es": {
      "prompt": "¿Se confirma el segmento al pulsar Ctrl+Mayús+U?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Aún tienes que confirmarlo."
    }
  },
  {
    "sourceId": "n2-411",
    "level": 2,
    "correct": 1,
    "en": {
      "prompt": "Can filter names contain spaces?",
      "options": [
        "Yes",
        "No"
      ]
    },
    "es": {
      "prompt": "¿Pueden los nombres de los filtros contener espacios?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n2-414",
    "level": 2,
    "correct": 1,
    "en": {
      "prompt": "Does setting a filter mean that non-matching TUs are NOT shown at all?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "Their match value is only reduced by 1%."
    },
    "es": {
      "prompt": "¿Aplicar un filtro significa que se ocultan por completo las unidades de traducción que no cumplen el filtro?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Solo se reduce en un 1 % su valor de coincidencia."
    }
  },
  {
    "sourceId": "n2-420",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Can you access the AppStore directly from Trados Studio?",
      "options": [
        "Yes",
        "No"
      ]
    },
    "es": {
      "prompt": "¿Puedes acceder a AppStore directamente desde Trados Studio?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n2-434",
    "level": 2,
    "correct": 1,
    "en": {
      "prompt": "Do ALL free apps work without any paid subscription?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "Some require a subscription to a paid service (e.g., the DeepL plug-in requires DeepL Professional)."
    },
    "es": {
      "prompt": "¿Funcionan todas las aplicaciones gratuitas sin una suscripción de pago?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Algunas requieren suscribirse a un servicio de pago, como el complemento de DeepL."
    }
  },
  {
    "sourceId": "n2-441",
    "level": 2,
    "correct": 1,
    "en": {
      "prompt": "Is the Advanced Display Filter 2.0 part of the Wordlight plug-in?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "It is a standard feature of Trados Studio."
    },
    "es": {
      "prompt": "¿Forma parte «Advanced Display Filter 2.0» del complemento Wordlight?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Es una función estándar de Trados Studio."
    }
  },
  {
    "sourceId": "n2-442",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Can the Advanced Display Filter 2.0 filter segments with colored or highlighted text from the original source document?",
      "options": [
        "Yes",
        "No"
      ]
    },
    "es": {
      "prompt": "¿Puede «Advanced Display Filter 2.0» filtrar segmentos con texto coloreado o resaltado en el documento de origen?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n2-448",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Do you need to restart Trados Studio after updating apps?",
      "options": [
        "Yes",
        "No"
      ]
    },
    "es": {
      "prompt": "¿Tienes que reiniciar Trados Studio después de actualizar aplicaciones?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n2-451",
    "level": 2,
    "correct": 1,
    "en": {
      "prompt": "Is Glossary Converter a plug-in that runs inside Trados Studio?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "It is an external application that works outside of Trados Studio."
    },
    "es": {
      "prompt": "¿Es Glossary Converter un complemento que se ejecuta dentro de Trados Studio?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Es una aplicación externa."
    }
  },
  {
    "sourceId": "n2-456",
    "level": 2,
    "correct": 1,
    "en": {
      "prompt": "Can you convert a glossary while it is open in MS Excel?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "You must close it first."
    },
    "es": {
      "prompt": "¿Puedes convertir un glosario mientras está abierto en MS Excel?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Debes cerrarlo antes de convertirlo."
    }
  },
  {
    "sourceId": "n2-468",
    "level": 2,
    "correct": 1,
    "en": {
      "prompt": "With PM, can you be given a match that does NOT fit the context?",
      "options": [
        "Yes",
        "No"
      ]
    },
    "es": {
      "prompt": "Con PerfectMatch, ¿puedes recibir una coincidencia que no encaje en el contexto?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n2-473",
    "level": 2,
    "correct": 1,
    "en": {
      "prompt": "Do PMs depend on a TM?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "They come from a previously translated SDLXLIFF file."
    },
    "es": {
      "prompt": "¿Dependen las coincidencias PerfectMatch de una memoria de traducción?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Proceden de un archivo SDLXLIFF traducido previamente."
    }
  },
  {
    "sourceId": "n2-486",
    "level": 2,
    "correct": 1,
    "en": {
      "prompt": "Is the PerfectMatch page available in ALL editions of Trados Studio?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "ONLY in the Professional Edition."
    },
    "es": {
      "prompt": "¿Está disponible la página «PerfectMatch» en todas las ediciones de Trados Studio?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Solo está disponible en la edición Professional."
    }
  },
  {
    "sourceId": "n1-30",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Can a TM be configured to use different segmentation rules?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "(although this is beyond the scope of the Level 1 training)."
    },
    "es": {
      "prompt": "¿Puede una memoria usar otras reglas de segmentación?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "El ajuste queda fuera del alcance del curso de nivel 1."
    }
  },
  {
    "sourceId": "n1-138",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Will a segment that differs from a TM segment only in a number get a 100% match?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "The number is replaced and localized automatically."
    },
    "es": {
      "prompt": "Si solo cambia un número respecto a la memoria, ¿obtendrá el segmento una coincidencia del 100 %?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "El número se sustituye y se adapta automáticamente."
    }
  },
  {
    "sourceId": "n1-251",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Can you change the place where you store your project templates?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "you can select ANY folder that you wish."
    },
    "es": {
      "prompt": "¿Puedes cambiar la carpeta donde guardas las plantillas de proyecto?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n1-284",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Can Trados Studio open several files in the Editor at the same time?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "any number of files."
    },
    "es": {
      "prompt": "¿Puede el Editor abrir varios archivos a la vez?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n1-290",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Can you virtually merge files with different formats (e.g., a PowerPoint file and a PDF document)?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "in ANY combination of formats."
    },
    "es": {
      "prompt": "¿Se pueden unir virtualmente archivos de formatos distintos, como PowerPoint y PDF?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n1-346",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Can you still create the target files one by one in a project?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "with the Save Target As command."
    },
    "es": {
      "prompt": "¿Puedes generar los archivos de destino de uno en uno dentro de un proyecto?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Usa «Save Target As»."
    }
  },
  {
    "sourceId": "n1-373",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Do standard dictionaries and glossaries still have their uses?",
      "options": [
        "Yes",
        "No"
      ]
    },
    "es": {
      "prompt": "¿Siguen siendo útiles los diccionarios y glosarios convencionales?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n1-412",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Can you create several locations?",
      "options": [
        "Yes",
        "No"
      ]
    },
    "es": {
      "prompt": "En el almacenamiento en la nube, ¿puedes crear varias ubicaciones?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n1-458",
    "level": 1,
    "correct": 1,
    "en": {
      "prompt": "Let us consider the aforementioned old MT systems from 10–20 years ago. Since they didn’t sound human, one option could have been editing their results to make them sound more human. Did this actually work?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "as in most cases this took the same amount of time as translating from scratch."
    },
    "es": {
      "prompt": "¿Resultaba eficaz editar las traducciones automáticas de hace 10 a 20 años para que sonaran más naturales?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "En la mayoría de los casos llevaba tanto tiempo como traducir desde cero."
    }
  },
  {
    "sourceId": "n2-89",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Let us suppose that one source segment has been linked to two target segments because the translator split the sentence. Can you confirm this 1:2 alignment?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "if it is correct."
    },
    "es": {
      "prompt": "Si un segmento de origen está vinculado a dos segmentos de destino, ¿puedes confirmar esa alineación 1:2?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Sí, si es correcta."
    }
  },
  {
    "sourceId": "n2-120",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Is the alignment penalty applied to ALL translation units that come from an alignment?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "by default."
    },
    "es": {
      "prompt": "¿Se aplica la penalización a todas las unidades procedentes de una alineación?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Es el ajuste predeterminado."
    }
  },
  {
    "sourceId": "n2-139",
    "level": 2,
    "correct": 1,
    "en": {
      "prompt": "Let us assume that you run QA checks before completing the translation. Should you keep Check for forgotten and empty translations selected?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "It is better left unchecked, as it would trigger an error on every segment that you have still to translate."
    },
    "es": {
      "prompt": "Si ejecutas la verificación antes de completar la traducción, ¿conviene mantener «Check for forgotten and empty translations»?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Generaría un aviso en cada segmento aún por traducir."
    }
  },
  {
    "sourceId": "n2-164",
    "level": 2,
    "correct": 1,
    "en": {
      "prompt": "Are the name of the status field and the values that mark a forbidden term the same in ALL termbases?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "Termbases can be set up with custom fields (e.g., Status with do not use, or Usage with obsolete or deprecated), so you must select the correct field and values."
    },
    "es": {
      "prompt": "¿Coinciden en todas las bases terminológicas el campo de estado y los valores que identifican términos prohibidos?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Los campos y valores pueden configurarse en cada base."
    }
  },
  {
    "sourceId": "n2-223",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Can pending changes still be reversed?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "until they are committed."
    },
    "es": {
      "prompt": "¿Pueden revertirse los cambios pendientes?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Hasta que se apliquen de forma definitiva."
    }
  },
  {
    "sourceId": "n2-228",
    "level": 2,
    "correct": 1,
    "en": {
      "prompt": "Are TUs renumbered after a deletion?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "(e.g., TU 4 is followed by TU 6)."
    },
    "es": {
      "prompt": "¿Se renumeran las unidades al eliminar una de ellas?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n2-243",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Are simple plural forms (e.g., termbases) correctly replaced?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "(e.g., termbases is replaced with terminology databases)."
    },
    "es": {
      "prompt": "¿Se sustituyen correctamente las formas simples de plural, como «termbases»?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n2-260",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Can you track changes if a file has been opened for translation?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "by activating Track Changes on the Review tab."
    },
    "es": {
      "prompt": "¿Puedes utilizar el control de cambios en un archivo abierto para traducir?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Activa «Track Changes» en «Review»."
    }
  },
  {
    "sourceId": "n2-266",
    "level": 2,
    "correct": 1,
    "en": {
      "prompt": "Are segments with the Translation Rejected status added to the TM?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "by default NOT until you confirm them."
    },
    "es": {
      "prompt": "¿Se añaden a la memoria los segmentos con estado «Translation Rejected»?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Por defecto, solo después de confirmarlos."
    }
  },
  {
    "sourceId": "n2-284",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Can you add comments and apply tracked changes in the Editor when handling formats such as XML, HTML or InDesign?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "although they are NOT retained in the target documents for these formats."
    },
    "es": {
      "prompt": "¿Puedes agregar comentarios y usar el control de cambios en XML, HTML o InDesign?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Esas marcas no se conservan en el archivo de destino."
    }
  },
  {
    "sourceId": "n2-296",
    "level": 2,
    "correct": 1,
    "en": {
      "prompt": "Can the reviewer alter or remove the tags in the export document?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "as this would affect the formatting of the target document."
    },
    "es": {
      "prompt": "¿Puede el revisor modificar o eliminar las etiquetas del documento de exportación?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Afectaría al formato del destino."
    }
  },
  {
    "sourceId": "n2-329",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Can you import the content of a file-based TM (*.sdltm) into a Cloud TM?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "by selecting the TM and clicking Import."
    },
    "es": {
      "prompt": "¿Puedes importar una memoria de archivo a una memoria en la nube?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Selecciona la memoria y pulsa «Import»."
    }
  },
  {
    "sourceId": "n2-343",
    "level": 2,
    "correct": 1,
    "en": {
      "prompt": "Let us assume that the language pair of the translation engine does NOT match the language pair of the TMs. Will the TMs be listed when you click Add Translation Memory?",
      "options": [
        "Yes",
        "No"
      ]
    },
    "es": {
      "prompt": "Si la combinación de idiomas del motor no coincide con la de las memorias, ¿aparecerán estas al pulsar «Add Translation Memory»?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n2-369",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Can you save local projects in the cloud?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "by right-clicking them and selecting Save to Cloud."
    },
    "es": {
      "prompt": "¿Puedes guardar proyectos locales en la nube?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Mediante «Save to Cloud» en el menú contextual."
    }
  },
  {
    "sourceId": "n2-373",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Can you access Tell Me while the Create a New Project wizard is running?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "(Alt+Q, at the top right of the interface)."
    },
    "es": {
      "prompt": "¿Puedes acceder a «Tell Me» mientras está abierto el asistente de proyectos?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Mediante Alt+Q."
    }
  },
  {
    "sourceId": "n2-376",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Can most project settings be changed after you create the project?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "by clicking Project Settings in the ribbon."
    },
    "es": {
      "prompt": "¿Puedes cambiar la mayoría de ajustes después de crear el proyecto?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "En «Project Settings»."
    }
  },
  {
    "sourceId": "n2-399",
    "level": 2,
    "correct": 1,
    "en": {
      "prompt": "Let us assume that a number and its measurement unit have been adapted automatically and the translation is still correct. Do you need to store a second translation?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "You can simply confirm the segment."
    },
    "es": {
      "prompt": "Si se adaptó un número con su unidad y la traducción sigue siendo correcta, ¿tienes que guardar otra traducción?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Basta con confirmar."
    }
  },
  {
    "sourceId": "n2-417",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Is LookAhead generally a helpful feature despite these slight inaccuracies?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "It usually produces a more fluid user experience."
    },
    "es": {
      "prompt": "Aunque LookAhead puede almacenar resultados con recuentos sin actualizar, ¿suele resultar útil?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Normalmente permite trabajar con más fluidez."
    }
  },
  {
    "sourceId": "n2-422",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Are most apps in the AppStore free?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "(about 90%)."
    },
    "es": {
      "prompt": "¿Son gratuitas la mayoría de las apps de AppStore?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Según el material del curso, alrededor del 90 %."
    }
  },
  {
    "sourceId": "n2-435",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Can paid apps be downloaded and installed for free?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "but their use is restricted without a paid license (e.g., trial period or limited functionality)."
    },
    "es": {
      "prompt": "¿Es posible descargar e instalar gratis aplicaciones de pago?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Su uso puede quedar limitado sin licencia."
    }
  },
  {
    "sourceId": "n2-470",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Let us assume that you pre-translate an updated document with the 100% matches and CMs from the TM. Is there any risk?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "There is a slight chance of retrieving an incorrect translation (e.g., gender mismatches when an earlier segment has changed)."
    },
    "es": {
      "prompt": "Si pretraduces un documento actualizado con coincidencias exactas y de contexto, ¿hay algún riesgo?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Podrías recuperar una traducción que ya no encaje, por ejemplo, si cambia el género."
    }
  },
  {
    "sourceId": "n2-484",
    "level": 2,
    "correct": 1,
    "en": {
      "prompt": "Does using PM mean that the TM has become irrelevant?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "The TM complements PM: segments for which NO PM can be found are pre-translated using the TM."
    },
    "es": {
      "prompt": "¿Hace PerfectMatch innecesaria la memoria?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "La memoria se usa para los segmentos sin PerfectMatch."
    }
  },
  {
    "sourceId": "n2-492",
    "level": 2,
    "correct": 1,
    "en": {
      "prompt": "If you have NOT selected any previous bilingual files, is the Apply PerfectMatch task executed?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "It appears in the list of completed tasks, but it is NOT executed."
    },
    "es": {
      "prompt": "¿Se ejecuta «Apply PerfectMatch» si no seleccionas archivos bilingües anteriores?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n2-498",
    "level": 2,
    "correct": 1,
    "en": {
      "prompt": "Do PMs usually need to be checked, proofread or edited?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "assuming that the segments in the previous SDLXLIFF files were correctly approved."
    },
    "es": {
      "prompt": "¿Suelen necesitar revisión o edición las coincidencias PerfectMatch?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Se presupone que los segmentos anteriores se aprobaron correctamente."
    }
  },
  {
    "sourceId": "n2-513",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Can you unlock and edit PM segments?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "if required (although it is NOT the norm)."
    },
    "es": {
      "prompt": "¿Puedes desbloquear y editar segmentos de PerfectMatch?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n2-528",
    "level": 2,
    "correct": 1,
    "en": {
      "prompt": "Can you assign packages to yourself?",
      "options": [
        "Yes",
        "No"
      ]
    },
    "es": {
      "prompt": "¿Puedes asignarte paquetes a ti mismo?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n2-530",
    "level": 2,
    "correct": 1,
    "en": {
      "prompt": "Does Trados Studio assign and send out packages automatically?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "It creates the packages, and you have to send them yourself (e.g., by email or file share)."
    },
    "es": {
      "prompt": "¿Asigna y envía Trados los paquetes automáticamente?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Los crea y tú los envías."
    }
  },
  {
    "sourceId": "n2-536",
    "level": 2,
    "correct": 1,
    "en": {
      "prompt": "If the project manager does NOT select Allow source editing, can the recipients change this setting themselves?",
      "options": [
        "Yes",
        "No"
      ]
    },
    "es": {
      "prompt": "Si no se permite editar el origen, ¿pueden los destinatarios cambiar el ajuste?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n2-539",
    "level": 2,
    "correct": 1,
    "en": {
      "prompt": "Does Trados Studio send out automatic reminders for due dates?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "unless you use a system such as GroupShare or Trados Team."
    },
    "es": {
      "prompt": "¿Envía Trados recordatorios automáticos de las fechas de entrega?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Solo si usas un sistema como GroupShare o Trados Team."
    }
  },
  {
    "sourceId": "n2-541",
    "level": 2,
    "correct": 1,
    "en": {
      "prompt": "Are the recipients forced to correct the issues found during verification?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "They are ONLY prompted to look at them."
    },
    "es": {
      "prompt": "¿Deben los destinatarios corregir todos los problemas de verificación?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Solo se les pide examinarlos."
    }
  },
  {
    "sourceId": "n2-543",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "When you select several TM files at once, are they assigned to the correct language pairs?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "automatically."
    },
    "es": {
      "prompt": "Al seleccionar varias memorias, ¿se asignan a las combinaciones correctas?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n2-544",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Do the QA Checker options under All Project Settings > Verification apply to ALL target languages?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "They are generic options."
    },
    "es": {
      "prompt": "¿Se aplican a todos los idiomas los ajustes de QA Checker en All Project Settings > Verification?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n2-546",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Are the QA Checker settings included in the project packages?",
      "options": [
        "Yes",
        "No"
      ]
    },
    "es": {
      "prompt": "¿Incluyen los paquetes de proyecto los ajustes de QA Checker?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n2-548",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "On the first page of the Create Project Package wizard, can you de-select files that you do NOT want to include?",
      "options": [
        "Yes",
        "No"
      ]
    },
    "es": {
      "prompt": "¿Puedes excluir archivos en la primera página del asistente de paquetes?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n2-551",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Can packages be sub-divided further?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "(e.g., two German packages with a maximum of 200 words each)."
    },
    "es": {
      "prompt": "¿Puedes subdividir los paquetes?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n2-556",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Can different packages have different due dates?",
      "options": [
        "Yes",
        "No"
      ]
    },
    "es": {
      "prompt": "¿Pueden tener distinta fecha de entrega los paquetes?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n2-557",
    "level": 2,
    "correct": 1,
    "en": {
      "prompt": "Can you proceed if you do NOT assign a user to a package?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "You need to assign one user per package."
    },
    "es": {
      "prompt": "¿Puedes continuar si todavía no has asignado el paquete a un usuario?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n2-559",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Is creating a project TM for every package selected by default?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "(Create a new file-based project translation memory for every package), because it corresponds to common industry practice."
    },
    "es": {
      "prompt": "¿Está activada por defecto la creación de una memoria de proyecto por paquete?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n2-562",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Can you include a full copy of the main TM in the package?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "by selecting the corresponding checkbox under File-based resources."
    },
    "es": {
      "prompt": "¿Puedes incluir en el paquete una copia completa de la memoria principal?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n2-563",
    "level": 2,
    "correct": 1,
    "en": {
      "prompt": "Is there such a thing as a project termbase?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "You can provide a copy of the full termbase or nothing."
    },
    "es": {
      "prompt": "¿Existe una base terminológica de proyecto?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Puedes incluir la base completa o prescindir de ella."
    }
  },
  {
    "sourceId": "n2-564",
    "level": 2,
    "correct": 1,
    "en": {
      "prompt": "When using GroupShare or Trados Team, do you need to include the full TM or termbase files in a package?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "Translators only need a link to the resources and a login."
    },
    "es": {
      "prompt": "Si usas GroupShare o Trados Team, ¿tienes que incluir en el paquete los archivos completos de memoria o terminología?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Bastan un enlace y acceso a los recursos."
    }
  },
  {
    "sourceId": "n2-567",
    "level": 2,
    "correct": 1,
    "en": {
      "prompt": "Does Send package by Email work with ANY email application?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "ONLY with MS Outlook."
    },
    "es": {
      "prompt": "¿Funciona «Send package by Email» con cualquier programa de correo?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Solo con Outlook."
    }
  },
  {
    "sourceId": "n2-568",
    "level": 2,
    "correct": 1,
    "en": {
      "prompt": "Does Trados Studio send the package emails automatically?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "You still need to click Send yourself."
    },
    "es": {
      "prompt": "¿Envía Trados automáticamente los correos con el paquete?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Debes pulsar «Send»."
    }
  },
  {
    "sourceId": "n2-572",
    "level": 2,
    "correct": 1,
    "en": {
      "prompt": "Can you open packages that you created yourself?",
      "options": [
        "Yes",
        "No"
      ]
    },
    "es": {
      "prompt": "¿Puedes abrir paquetes que hayas creado tú?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n2-576",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Can you preview a file before extracting the package?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "with View File (in a side-by-side view)."
    },
    "es": {
      "prompt": "¿Puedes ver un archivo antes de extraerlo del paquete?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Mediante «View File»."
    }
  },
  {
    "sourceId": "n2-577",
    "level": 2,
    "correct": 1,
    "en": {
      "prompt": "Can you edit a file in the package preview?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "You can only view it."
    },
    "es": {
      "prompt": "¿Puedes editar un archivo en la vista previa del paquete?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n2-586",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Does a package inherit the settings of the original project?",
      "options": [
        "Yes",
        "No"
      ]
    },
    "es": {
      "prompt": "¿Hereda el paquete los ajustes del proyecto original?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n2-588",
    "level": 2,
    "correct": 1,
    "en": {
      "prompt": "Unless the project manager allows it, can you merge segments across paragraphs?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "ONLY within the same paragraph."
    },
    "es": {
      "prompt": "Si el responsable del proyecto no lo permite, ¿puedes unir segmentos de párrafos distintos?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n2-589",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Can the package recipient add their own TMs or an NMT provider?",
      "options": [
        "Yes",
        "No"
      ]
    },
    "es": {
      "prompt": "¿Puede el destinatario añadir memorias propias o un proveedor de NMT?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n2-591",
    "level": 2,
    "correct": 1,
    "en": {
      "prompt": "If the package requires verification, are you obliged to correct the issues found?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "You have to run the verification, but it is up to you to decide whether a message requires action."
    },
    "es": {
      "prompt": "Si el paquete requiere verificación, ¿tienes que corregir todos los problemas detectados?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Debes verificar, pero puedes decidir si cada aviso requiere actuar."
    }
  },
  {
    "sourceId": "n2-592",
    "level": 2,
    "correct": 1,
    "en": {
      "prompt": "Are the files still merged once you close them?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "They are only merged while open in the Editor view."
    },
    "es": {
      "prompt": "¿Siguen unidos los archivos después de cerrarlos?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n2-594",
    "level": 2,
    "correct": 1,
    "en": {
      "prompt": "Are reference files, TMs or termbases included in return packages?",
      "options": [
        "Yes",
        "No"
      ]
    },
    "es": {
      "prompt": "¿Incluyen los paquetes de retorno archivos de referencia, memorias o bases terminológicas?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n2-596",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Can you deselect files to deliver them later in a separate return package?",
      "options": [
        "Yes",
        "No"
      ]
    },
    "es": {
      "prompt": "¿Puedes desmarcar archivos para entregarlos después en otro paquete de retorno?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n2-597",
    "level": 2,
    "correct": 1,
    "en": {
      "prompt": "Must the return package have the same name as the original package?",
      "options": [
        "Yes",
        "No"
      ]
    },
    "es": {
      "prompt": "¿Debe tener el paquete de retorno el mismo nombre que el original?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n2-598",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Can you add a comment to a return package?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "The project manager sees it when opening the return package."
    },
    "es": {
      "prompt": "¿Puedes añadir un comentario al paquete de retorno?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Lo verá el responsable del proyecto."
    }
  },
  {
    "sourceId": "n2-599",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Is it possible to use different versions of Trados Studio within the package workflow?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "although the latest version is recommended for ALL users."
    },
    "es": {
      "prompt": "¿Puedes usar distintas versiones de Trados Studio en el flujo con paquetes?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n2-601",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Does Open Project Package allow you to open both project packages and return packages?",
      "options": [
        "Yes",
        "No"
      ]
    },
    "es": {
      "prompt": "¿Abre «Open Project Package» tanto paquetes de proyecto como de retorno?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n2-603",
    "level": 2,
    "correct": 1,
    "en": {
      "prompt": "Can you import a return package if the project it belongs to is NOT open in Trados Studio?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "You get an error message."
    },
    "es": {
      "prompt": "¿Puedes importar un paquete de retorno si su proyecto no está abierto?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n2-607",
    "level": 2,
    "correct": 1,
    "en": {
      "prompt": "Do you need to select the target project when importing a return package?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "The return package knows which project it belongs to (through a unique identifier)."
    },
    "es": {
      "prompt": "¿Debes seleccionar el proyecto de destino al importar un paquete de retorno?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "El paquete incorpora su identificador."
    }
  },
  {
    "sourceId": "n2-612",
    "level": 2,
    "correct": 1,
    "en": {
      "prompt": "Let us assume that a segment shares some terms with a TM segment but, taken as a whole, is too different from it. Will the TM recognize it as a fuzzy match?",
      "options": [
        "Yes",
        "No"
      ]
    },
    "es": {
      "prompt": "Si un segmento solo comparte algunos términos con otro de la memoria, pero en conjunto difiere demasiado, ¿se recuperará como coincidencia parcial?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n2-617",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Can the TM offer segment fragments even if NO exact or fuzzy match is found?",
      "options": [
        "Yes",
        "No"
      ]
    },
    "es": {
      "prompt": "¿Puede ofrecer la memoria fragmentos si no encuentra coincidencias exactas ni parciales?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n2-618",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Can you still use the concordance search when fragment matching is enabled?",
      "options": [
        "Yes",
        "No"
      ]
    },
    "es": {
      "prompt": "¿Puedes usar concordancia con la búsqueda de fragmentos habilitada?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n2-621",
    "level": 2,
    "correct": 1,
    "en": {
      "prompt": "Are TMs enabled for fragment matching by default?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "They first need to be upgraded."
    },
    "es": {
      "prompt": "¿Están habilitadas por defecto las memorias para buscar fragmentos?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Primero hay que actualizarlas."
    }
  },
  {
    "sourceId": "n2-623",
    "level": 2,
    "correct": 1,
    "en": {
      "prompt": "Do TMs need to be upgraded every time new segments are added?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "Only once: new segments are interactively indexed for fragment matching."
    },
    "es": {
      "prompt": "¿Hay que actualizar las memorias cada vez que se añaden segmentos nuevos?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n2-625",
    "level": 2,
    "correct": 1,
    "en": {
      "prompt": "Do GroupShare (server-based) TMs require upgrading?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "This is done automatically on the server side."
    },
    "es": {
      "prompt": "¿Es necesario actualizar manualmente las memorias de GroupShare?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "El servidor se encarga."
    }
  },
  {
    "sourceId": "n2-646",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Can an upgraded TM determine which parts of the target segment require formatting?",
      "options": [
        "Yes",
        "No"
      ]
    },
    "es": {
      "prompt": "¿Puede una memoria actualizada determinar qué partes del destino requieren formato?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n2-649",
    "level": 2,
    "correct": 1,
    "en": {
      "prompt": "Does Auto-Insert Tags work ONLY for character formatting?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "Also for standalone tags such as footnote reference placeholder tags."
    },
    "es": {
      "prompt": "¿Funciona «Auto-Insert Tags» solo con el formato de caracteres?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "También puede insertar etiquetas independientes."
    }
  },
  {
    "sourceId": "n2-651",
    "level": 2,
    "correct": 1,
    "en": {
      "prompt": "Is the formatting applied by Auto-Insert Tags always correct?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "You may have to correct it manually in some cases."
    },
    "es": {
      "prompt": "¿Es siempre correcto el formato aplicado por «Auto-Insert Tags»?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n2-655",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Do repaired fuzzy matches still need to be verified and edited?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "They are still fuzzy matches."
    },
    "es": {
      "prompt": "¿Hay que verificar y editar las coincidencias parciales reparadas?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n2-663",
    "level": 2,
    "correct": 1,
    "en": {
      "prompt": "Can AutoSuggest dictionaries be updated with new material during translation?",
      "options": [
        "Yes",
        "No"
      ]
    },
    "es": {
      "prompt": "¿Pueden actualizarse durante la traducción los diccionarios AutoSuggest?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n2-667",
    "level": 2,
    "correct": 1,
    "en": {
      "prompt": "Is creating an AutoSuggest dictionary slower than upgrading the TM?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "It is much quicker."
    },
    "es": {
      "prompt": "¿Es más lento crear un diccionario AutoSuggest que actualizar la memoria?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n2-672",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Let us assume that a TM contains only a few TUs and has NOT been upgraded, but a short segment contains just one term that later comes up within a longer segment. Will you get a segment fragment?",
      "options": [
        "Yes",
        "No"
      ]
    },
    "es": {
      "prompt": "Si una memoria sin actualizar contiene pocas unidades y un término que precede a un segmento más largo aparece solo en un segmento corto, ¿obtendrás un fragmento?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n2-680",
    "level": 2,
    "correct": 1,
    "en": {
      "prompt": "Can you specify a minimum number of words for termbases and AutoSuggest dictionaries?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "But you can increase the minimum number of characters of the suggestions from any AutoSuggest source."
    },
    "es": {
      "prompt": "¿Puedes fijar un mínimo de palabras para las bases terminológicas y los diccionarios AutoSuggest?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Puedes elevar el mínimo de caracteres de AutoSuggest."
    }
  },
  {
    "sourceId": "n1-1",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Which are some of the file formats that are supported by Trados?",
      "options": [
        "MS Office, PDF, FrameMaker, XML, HTML, JSON.",
        "MS Office, PDF, FrameMaker, XML, HTML and PSD",
        "MS Office, PDF, XML, HTML, JSON and MP4",
        "MS Office, FrameMaker, XML, HTML, JSON and JPG"
      ]
    },
    "es": {
      "prompt": "¿Qué formatos admite Trados, entre otros?",
      "options": [
        "MS Office, PDF, FrameMaker, XML, HTML y JSON.",
        "MS Office, PDF, FrameMaker, XML, HTML y PSD",
        "MS Office, PDF, XML, HTML, JSON y MP4",
        "MS Office, FrameMaker, XML, HTML, JSON y JPG"
      ]
    }
  },
  {
    "sourceId": "n1-3",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Who is the Trados Studio Level 1 training course designed for?",
      "options": [
        "Beginners, i.e., translators who have NO or little experience with Trados Studio.",
        "Managers who distribute packages.",
        "Reviewers who already maintain TMs.",
        "Advanced users who configure file types."
      ]
    },
    "es": {
      "prompt": "¿A quién se dirige el curso de nivel 1?",
      "options": [
        "A traductores con poca o ninguna experiencia en Trados Studio.",
        "A responsables que distribuyen paquetes.",
        "A revisores que ya mantienen memorias.",
        "A usuarios avanzados que configuran tipos de archivo."
      ]
    }
  },
  {
    "sourceId": "n1-5",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Which file formats does the Level 1 training course focus on?",
      "options": [
        "The most commonly encountered ones: MS Office and PDF.",
        "InDesign and FrameMaker",
        "XML and JSON",
        "HTML and SDLXLIFF"
      ]
    },
    "es": {
      "prompt": "¿En qué formatos se centra el curso de nivel 1?",
      "options": [
        "MS Office y PDF.",
        "InDesign y FrameMaker",
        "XML y JSON",
        "HTML y SDLXLIFF"
      ]
    }
  },
  {
    "sourceId": "n1-6",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Where can you download the sample files of the training course?",
      "options": [
        "From the RWS University.",
        "In RWS AppStore.",
        "In Project Settings.",
        "In the Translation Memories view."
      ]
    },
    "es": {
      "prompt": "¿Dónde puedes descargar los archivos de ejemplo del curso?",
      "options": [
        "En RWS University.",
        "En RWS AppStore.",
        "En la configuración del proyecto.",
        "En la vista Memorias de traducción."
      ]
    }
  },
  {
    "sourceId": "n1-8",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Where should you extract the sample files?",
      "options": [
        "To a location where you can find them easily during the exercises.",
        "In the Trados installation folder.",
        "Beside the project termbase.",
        "In the Trados translation memories folder."
      ]
    },
    "es": {
      "prompt": "¿Dónde debes descomprimir los archivos de ejemplo?",
      "options": [
        "Donde puedas encontrarlos fácilmente durante los ejercicios.",
        "En la carpeta de instalación de Trados.",
        "Junto a la base terminológica del proyecto.",
        "En la carpeta de memorias de Trados."
      ]
    }
  },
  {
    "sourceId": "n1-10",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What are some examples of CAT technologies?",
      "options": [
        "Translation memories; translation memory tools (e.g. Trados).",
        "Standalone MT engines without a bilingual editor.",
        "File filters without linguistic resources.",
        "PDF viewers without translation features."
      ]
    },
    "es": {
      "prompt": "¿Qué ejemplos hay de tecnologías TAO?",
      "options": [
        "Memorias de traducción y herramientas que las usan, como Trados.",
        "Motores de traducción automática sin editor bilingüe.",
        "Filtros de archivo sin recursos lingüísticos.",
        "Visores PDF sin funciones de traducción."
      ]
    }
  },
  {
    "sourceId": "n1-11",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What are CAT technologies?",
      "options": [
        "They are tools that allow human translators to translate documents faster, with greater quality and consistency; they support human translators while they do the translation, but they will NOT do the translation for them.",
        "Systems that translate without human intervention.",
        "Applications that convert files for printing.",
        "Systems for managing translation licences."
      ]
    },
    "es": {
      "prompt": "¿Qué son las tecnologías TAO?",
      "options": [
        "Herramientas que ayudan al traductor a trabajar con mayor rapidez, calidad y coherencia.",
        "Sistemas de traducción sin intervención humana.",
        "Aplicaciones que convierten archivos para imprimirlos.",
        "Sistemas de gestión de licencias de traducción."
      ]
    }
  },
  {
    "sourceId": "n1-12",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Some (other) tools can do the translation for the translator. What are these called?",
      "options": [
        "Machine translation tools.",
        "Alignment tools.",
        "Concordance tools.",
        "Terminology verifiers."
      ]
    },
    "es": {
      "prompt": "¿Cómo se llaman las herramientas que producen la traducción por el traductor?",
      "options": [
        "Herramientas de traducción automática.",
        "Herramientas de alineación.",
        "Herramientas de concordancia.",
        "Verificadores terminológicos."
      ]
    }
  },
  {
    "sourceId": "n1-13",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What is an example of a machine translation tool?",
      "options": [
        "Google Translate.",
        "MultiTerm",
        "PerfectMatch",
        "Glossary Converter"
      ]
    },
    "es": {
      "prompt": "¿Cuál es un ejemplo de herramienta de traducción automática?",
      "options": [
        "Google Translate.",
        "MultiTerm",
        "PerfectMatch",
        "Glossary Converter"
      ]
    }
  },
  {
    "sourceId": "n1-14",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What does ‘TM’ stand for?",
      "options": [
        "Translation memory.",
        "Termbase Management",
        "Translation Markup",
        "Template Matching"
      ]
    },
    "es": {
      "prompt": "¿Qué significan las siglas «TM»?",
      "options": [
        "Translation memory (memoria de traducción).",
        "Termbase Management (gestión de bases terminológicas)",
        "Translation Markup (marcado de traducción)",
        "Template Matching (búsqueda de plantillas)"
      ]
    }
  },
  {
    "sourceId": "n1-16",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "How does a TM work?",
      "options": [
        " While the translator works, the sentences that they translate are stored in the TM. IF the same (or a similar) sentence comes up later in the same (or another) document, THEN the TM will recognize it and suggest the previously stored translation.",
        "It generates neural translations without stored sentences.",
        "It displays isolated equivalents from terminology entries.",
        "It imports the whole document as a single unit."
      ]
    },
    "es": {
      "prompt": "¿Cómo funciona una memoria de traducción?",
      "options": [
        "Guarda oraciones traducidas y propone una traducción guardada cuando encuentra una oración igual o parecida.",
        "Genera traducciones neuronales sin oraciones almacenadas.",
        "Muestra equivalentes aislados de fichas terminológicas.",
        "Importa todo el documento como una sola unidad."
      ]
    }
  },
  {
    "sourceId": "n1-17",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "In the context of TM tools, what are exact & fuzzy matches?",
      "options": [
        " Exact match (100% match): an identical sentence. Fuzzy match: a similar sentence.",
        "Exact matches are similar and fuzzy matches identical.",
        "Exact matches come from a termbase and fuzzy matches from verification.",
        "Exact matches require context and fuzzy matches come from NMT."
      ]
    },
    "es": {
      "prompt": "¿Qué son las coincidencias exactas y parciales en una memoria?",
      "options": [
        "Las exactas corresponden a frases idénticas. Las parciales, a frases similares.",
        "Las exactas son similares y las parciales idénticas.",
        "Las exactas proceden de una base terminológica y las parciales del verificador.",
        "Las exactas requieren contexto y las parciales proceden de NMT."
      ]
    }
  },
  {
    "sourceId": "n1-19",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What are segments?",
      "options": [
        "Segments are the chunks of text into which Trados breaks down a file that has to be translated. They usually correspond to sentences, but they might also be headings, items on a list…",
        "Bilingual files grouped by target language.",
        "Termbase entries with equivalents and notes.",
        "Verification messages grouped by severity."
      ]
    },
    "es": {
      "prompt": "¿Qué son los segmentos?",
      "options": [
        "Los fragmentos en que Trados divide los archivos para traducirlos, como frases, títulos o elementos de lista.",
        "Los archivos bilingües agrupados por idioma de destino.",
        "Las fichas terminológicas con equivalentes y notas.",
        "Los mensajes de verificación agrupados por gravedad."
      ]
    }
  },
  {
    "sourceId": "n1-21",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What is the translator expected to do with the segments?",
      "options": [
        "Translate them one by one UNTIL the translation is completed inside Trados (after that, it is easy to recreate the original file with the translated text).",
        "Export them as terminology entries before translation.",
        "Align them and create a return package before translation.",
        "Confirm them all and edit the original outside Trados."
      ]
    },
    "es": {
      "prompt": "¿Qué debe hacer el traductor con los segmentos?",
      "options": [
        "Traducirlos uno a uno hasta completar la traducción en Trados y después generar el archivo de destino.",
        "Exportarlos como entradas terminológicas antes de traducir.",
        "Alinearlos y preparar un paquete de retorno antes de traducir.",
        "Confirmarlos todos y editar el original fuera de Trados."
      ]
    }
  },
  {
    "sourceId": "n1-26",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "How does Trados deal with ‘things’ that are NOT grammatically full sentences?",
      "options": [
        "Each of them occupies its own segment.",
        "It merges them with the previous segment.",
        "It stores them as terms.",
        "It marks them as tags."
      ]
    },
    "es": {
      "prompt": "¿Cómo trata Trados los elementos que no son oraciones gramaticalmente completas?",
      "options": [
        "Cada elemento ocupa un segmento propio.",
        "Los une al segmento anterior.",
        "Los guarda como términos.",
        "Los marca como etiquetas."
      ]
    }
  },
  {
    "sourceId": "n1-29",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Out of all the punctuation marks, which are the ones that, BY DEFAULT, determine the end of a segment in Trados?",
      "options": [
        "Full stops, question & exclamation marks; colons, if followed by an uppercase letter; and line breaks.",
        "Commas, semicolons, slashes and comment markers.",
        "Brackets, slashes and inline-tag boundaries.",
        "Full stops, question marks, commas and page breaks."
      ]
    },
    "es": {
      "prompt": "¿Qué determina por defecto el final de un segmento?",
      "options": [
        "Puntos, interrogaciones y exclamaciones, dos puntos seguidos de mayúscula y saltos de línea.",
        "Comas, punto y coma, barras y marcas de comentarios.",
        "Paréntesis, barras y límites de etiquetas en línea.",
        "Puntos, interrogaciones, comas y saltos de página."
      ]
    }
  },
  {
    "sourceId": "n1-32",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What are some advantages of working with a TM?",
      "options": [
        "a) You don’t need to translate the same segment twice. It avoids repetitive work. It saves time and effort. b) The TM remembers and retrieves what you have already translated WITHOUT prompting it. It saves the cognitive and practical effort of recalling and searching for previous translations. c) The TM is a great research tool: rather than going through hundreds of previously translated documents, you can look up previous translations with a single click.",
        "It generates new NMT output and creates terminology entries.",
        "It distributes projects, records due dates and manages permissions.",
        "It fixes terminology and formatting and generates the target files."
      ]
    },
    "es": {
      "prompt": "¿Qué ventajas ofrece una memoria de traducción?",
      "options": [
        "Evita traducir dos veces el mismo segmento y permite recuperar y consultar traducciones previas.",
        "Genera traducciones neuronales nuevas y crea fichas terminológicas.",
        "Distribuye proyectos, registra plazos y administra permisos.",
        "Corrige la terminología y los formatos y genera los archivos finales."
      ]
    }
  },
  {
    "sourceId": "n1-34",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Who is the Freelance edition tailored to?",
      "options": [
        "Freelance translators and reviewers who wish to translate single documents in ANY language PAIR, or to create translation projects with up to 3 TARGET languages.",
        "Managers who administer domain networks and distribute packages centrally.",
        "Teams with server licences that translate only in a browser.",
        "Reviewers who only open packages and approve verification results."
      ]
    },
    "es": {
      "prompt": "¿A quién va dirigida la edición Freelance?",
      "options": [
        "A traductores y revisores autónomos que traducen archivos sueltos o crean proyectos con hasta tres idiomas de destino.",
        "A gestores que administran redes con dominio y distribuyen paquetes centralizados.",
        "A equipos con licencias de servidor que traducen solo en el navegador.",
        "A revisores que solo abren paquetes y aprueban verificaciones."
      ]
    }
  },
  {
    "sourceId": "n1-36",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Which of the two editions can be operated on domain-based company networks?",
      "options": [
        "The Professional Edition.",
        "The Freelance Edition.",
        "Both editions.",
        "Neither edition."
      ]
    },
    "es": {
      "prompt": "¿Cuál de las dos ediciones funciona en redes corporativas basadas en dominios?",
      "options": [
        "La edición Professional.",
        "La edición Freelance.",
        "Ambas ediciones.",
        "Ninguna de las dos ediciones."
      ]
    }
  },
  {
    "sourceId": "n1-37",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Where can you find a detailed comparison table of the editions?",
      "options": [
        "On the RWS documentation website (docs.rws.com/TradosStudio/TradosEditions).",
        "In Translation Results.",
        "In the project package list.",
        "In Terminology Verifier."
      ]
    },
    "es": {
      "prompt": "¿Dónde puedes consultar una tabla detallada de las ediciones?",
      "options": [
        "En la documentación de RWS.",
        "En Translation Results.",
        "En la lista de paquetes de proyecto.",
        "En Terminology Verifier."
      ]
    }
  },
  {
    "sourceId": "n1-38",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What are two prerequisites that should be verified before setting up Trados?",
      "options": [
        " Installing Trados. Obtaining a licence (either the Freelance or the Professional one).",
        "Create a termbase and a return package.",
        "Align two files and generate a report.",
        "Create a template and configure preview."
      ]
    },
    "es": {
      "prompt": "¿Qué dos requisitos debes comprobar antes de configurar Trados?",
      "options": [
        "Tenerlo instalado y disponer de una licencia Freelance o Professional.",
        "Crear una base y un paquete de retorno.",
        "Alinear dos archivos y generar un informe.",
        "Crear una plantilla y configurar la vista previa."
      ]
    }
  },
  {
    "sourceId": "n1-39",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What is the TM User ID?",
      "options": [
        "The TM User ID is a pre-entered ID that Trados will store in the TM whenever the translator translates a segment; every sentence that they translate will be associated with their TM User ID.",
        "The code that checks the licence at launch.",
        "The identifier that links a return package to its project.",
        "The value that identifies the termbase language."
      ]
    },
    "es": {
      "prompt": "¿Qué es el identificador de usuario de memoria?",
      "options": [
        "El identificador que Trados asocia en la memoria a los segmentos traducidos por ese usuario.",
        "El código que verifica la licencia al iniciar Studio.",
        "El identificador que vincula un paquete de retorno a su proyecto.",
        "El valor que identifica el idioma de la base terminológica."
      ]
    }
  },
  {
    "sourceId": "n1-40",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "(Example.) You have entered ‘John Smith’ as your TM User ID. What does this mean?",
      "options": [
        "It means that all the segments that you translate will have a label such as ‘Translated by: John Smith’ in the TM.",
        "John Smith will review all files.",
        "John Smith will receive return packages.",
        "John Smith's verification profile will apply."
      ]
    },
    "es": {
      "prompt": "Si introdujiste «John Smith» como identificador de memoria, ¿qué significa?",
      "options": [
        "Que las traducciones se guardarán en la memoria con una indicación como «Translated by: John Smith».",
        "Que John Smith revisará todos los archivos.",
        "Que John Smith recibirá los paquetes de retorno.",
        "Que se aplicará el perfil de verificación de John Smith."
      ]
    }
  },
  {
    "sourceId": "n1-41",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "When setting up Trados, which user profile should you keep?",
      "options": [
        "The Default profile.",
        "The review profile.",
        "The project management profile.",
        "The verification profile."
      ]
    },
    "es": {
      "prompt": "¿Qué perfil de usuario debes conservar en la configuración inicial?",
      "options": [
        "El perfil predeterminado («Default»).",
        "El perfil de revisión.",
        "El perfil de gestión de proyectos.",
        "El perfil de verificación."
      ]
    }
  },
  {
    "sourceId": "n1-42",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "When you start Trados Studio for the first time, what do you have to do?",
      "options": [
        " Providing a little information about yourself. Activating the licence.",
        "Import a TM and create a termbase.",
        "Prepare a package and generate target files.",
        "Install Glossary Converter and run verification."
      ]
    },
    "es": {
      "prompt": "¿Qué tienes que hacer al iniciar Trados Studio por primera vez?",
      "options": [
        "Facilitar tus datos y activar la licencia.",
        "Importar una memoria y crear una base terminológica.",
        "Preparar un paquete y generar los archivos meta.",
        "Instalar Glossary Converter y verificar."
      ]
    }
  },
  {
    "sourceId": "n1-43",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Where does the application icon of Trados Studio appear once you have installed it?",
      "options": [
        "On your Desktop.",
        "In the Files view.",
        "In the Editor ribbon.",
        "In the packages folder."
      ]
    },
    "es": {
      "prompt": "¿Dónde aparece el icono de Studio después de la instalación?",
      "options": [
        "En el escritorio.",
        "En la vista Archivos.",
        "En la cinta del Editor.",
        "En la carpeta de paquetes."
      ]
    }
  },
  {
    "sourceId": "n1-44",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Which page do you see first when you start Trados Studio for the first time?",
      "options": [
        "‘Let’s set up Trados Studio’.",
        "Create Project Package",
        "Add Translation Memory",
        "Translation Results"
      ]
    },
    "es": {
      "prompt": "¿Qué pantalla ves primero al iniciar Studio por primera vez?",
      "options": [
        "«Let’s set up Trados Studio».",
        "«Create Project Package»",
        "«Add Translation Memory»",
        "«Translation Results»"
      ]
    }
  },
  {
    "sourceId": "n1-45",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Which information do you have to enter on the following page?",
      "options": [
        " Your email address. Your TM User ID (your user name already appears in the Name field).",
        "Project languages and template path.",
        "NMT provider and minimum threshold.",
        "Due date and package recipient."
      ]
    },
    "es": {
      "prompt": "¿Qué datos introduces en la página siguiente del asistente inicial?",
      "options": [
        "El correo electrónico y el identificador de memoria. El nombre ya está en «Name».",
        "Los idiomas de proyecto y la ruta de su plantilla.",
        "El proveedor de NMT y el umbral mínimo.",
        "La fecha de entrega y el destinatario del paquete."
      ]
    }
  },
  {
    "sourceId": "n1-47",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "If you choose the 30-day trial period, which features can you use?",
      "options": [
        "ALL the features, including those that belong to the Professional Edition.",
        "Only Freelance features.",
        "Only editing without TMs.",
        "Only single-file translation."
      ]
    },
    "es": {
      "prompt": "¿Qué funciones se pueden usar durante la prueba de 30 días?",
      "options": [
        "Todas, incluidas las de Professional.",
        "Solo las de Freelance.",
        "Solo las de edición sin memorias.",
        "Solo las de traducción de archivos sueltos."
      ]
    }
  },
  {
    "sourceId": "n1-48",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "If you choose the 30-day trial period, what will happen when the trial period expires?",
      "options": [
        " Trados will stop working, UNLESS you activate a licence. Work done during the trial period can be used again ONCE you activate a licence.",
        "TMs are deleted but the Editor remains active.",
        "Freelance is enabled and resources are replaced.",
        "The trial continues if packages stay open."
      ]
    },
    "es": {
      "prompt": "¿Qué ocurre al terminar la prueba de 30 días?",
      "options": [
        "Trados deja de funcionar hasta que actives una licencia. Entonces puedes seguir usando el trabajo de la prueba.",
        "Se borran las memorias pero queda activo el Editor.",
        "Se activa Freelance y se cambian los recursos.",
        "La prueba sigue si hay paquetes abiertos."
      ]
    }
  },
  {
    "sourceId": "n1-49",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Where do you usually obtain a licence key?",
      "options": [
        "Through your customer account.",
        "In Translation Memories.",
        "In the analysis report.",
        "In file-type settings."
      ]
    },
    "es": {
      "prompt": "¿Dónde se suele obtener una clave de licencia?",
      "options": [
        "En la cuenta de cliente.",
        "En la vista Memorias de traducción.",
        "En el informe de análisis.",
        "En los ajustes de tipos de archivo."
      ]
    }
  },
  {
    "sourceId": "n1-50",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "If you already have a licence key, which button should you click?",
      "options": [
        "Activate.",
        "Purchase License",
        "Continue Trial",
        "Create new project"
      ]
    },
    "es": {
      "prompt": "Si ya tienes una clave de licencia, ¿qué botón debes pulsar?",
      "options": [
        "«Activate».",
        "«Purchase License»",
        "«Continue Trial»",
        "«Create new project»"
      ]
    }
  },
  {
    "sourceId": "n1-51",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "If you do NOT have a licence yet, what are your two options?",
      "options": [
        " Purchase License (it takes you to the online store). Continue Trial (30-day trial period).",
        "Activate an existing key or import an alignment.",
        "Create a project or open a return package.",
        "Load samples or configure verification."
      ]
    },
    "es": {
      "prompt": "Si todavía no tienes licencia, ¿qué dos opciones tienes?",
      "options": [
        "Comprar una licencia o continuar la prueba de 30 días.",
        "Activar una clave existente o importar una alineación.",
        "Crear un proyecto o abrir un paquete de retorno.",
        "Cargar muestras o configurar la verificación."
      ]
    }
  },
  {
    "sourceId": "n1-53",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Where can you copy your activation code from?",
      "options": [
        "From your RWS account.",
        "From the verification report.",
        "From the translation memory.",
        "From the package wizard."
      ]
    },
    "es": {
      "prompt": "¿De dónde puedes copiar el código de activación?",
      "options": [
        "De tu cuenta de RWS.",
        "Del informe de verificación.",
        "De la memoria.",
        "Del asistente de paquetes."
      ]
    }
  },
  {
    "sourceId": "n1-57",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What does the screen that appears when you start Trados Studio for the first time link you to?",
      "options": [
        "An online Get Started video.",
        "To a project report.",
        "To the return package wizard.",
        "To the TM search settings."
      ]
    },
    "es": {
      "prompt": "¿A qué enlaza la pantalla del primer inicio?",
      "options": [
        "A un vídeo de introducción en línea.",
        "Al informe de proyecto.",
        "Al asistente de paquetes de retorno.",
        "A los ajustes de búsqueda en memoria."
      ]
    }
  },
  {
    "sourceId": "n1-58",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "If you prefer NOT to watch the Get Started video, what should you do?",
      "options": [
        "Clicking the small x button in the upper right corner of the screen.",
        "Disable AutoSuggest in Options.",
        "Switch to Reports from the ribbon.",
        "Clear verification in the project template."
      ]
    },
    "es": {
      "prompt": "¿Qué haces si prefieres no ver el vídeo de introducción?",
      "options": [
        "Pulsas la equis de la esquina superior derecha.",
        "Desactivas AutoSuggest en «Options».",
        "Cambias a Informes desde la cinta.",
        "Desmarcas la verificación de la plantilla."
      ]
    }
  },
  {
    "sourceId": "n1-61",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Which view does Trados Level 1 training focus on?",
      "options": [
        "The classic PROJECTS view.",
        "In Alignment.",
        "In Translation Memories.",
        "In Reports."
      ]
    },
    "es": {
      "prompt": "¿En qué vista se centra la formación de nivel 1?",
      "options": [
        "En la vista clásica Proyectos.",
        "En Alineación.",
        "En Memorias de traducción.",
        "En Informes."
      ]
    }
  },
  {
    "sourceId": "n1-62",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "In the application window, where is the navigation pane located?",
      "options": [
        "On the left-hand side.",
        "On the right by Terminology.",
        "At the top in the ribbon.",
        "At the bottom by the status bar."
      ]
    },
    "es": {
      "prompt": "¿Dónde se sitúa el panel de navegación?",
      "options": [
        "A la izquierda.",
        "A la derecha junto a Terminología.",
        "Arriba en la cinta.",
        "Abajo junto al estado."
      ]
    }
  },
  {
    "sourceId": "n1-63",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What does the navigation pane allow you to do?",
      "options": [
        "Switching between views.",
        "Change the segment status.",
        "Change the language pair.",
        "Change the file type."
      ]
    },
    "es": {
      "prompt": "¿Qué permite el panel de navegación?",
      "options": [
        "Cambiar de vista.",
        "Cambiar el estado del segmento.",
        "Cambiar la combinación de idiomas.",
        "Cambiar el tipo de archivo."
      ]
    }
  },
  {
    "sourceId": "n1-64",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What are some examples of views?",
      "options": [
        "The Welcome (Bienvenidos) view and the Projects (Proyectos) view.",
        "Home and View.",
        "Verify and Pre-translate.",
        "Exact and fuzzy match."
      ]
    },
    "es": {
      "prompt": "¿Qué ejemplos de vistas hay?",
      "options": [
        "Bienvenida y Proyectos.",
        "Inicio y Ver.",
        "Verificar y Pretraducir.",
        "Coincidencia exacta y parcial."
      ]
    }
  },
  {
    "sourceId": "n1-65",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What do views represent?",
      "options": [
        "Different areas of functionality in Trados Studio.",
        "Stages of segment confirmation.",
        "TM language pairs.",
        "Verification severity levels."
      ]
    },
    "es": {
      "prompt": "¿Qué representan las vistas?",
      "options": [
        "Distintas áreas funcionales de Trados Studio.",
        "Etapas de confirmación de segmentos.",
        "Combinaciones de idiomas de una memoria.",
        "Niveles de gravedad de la verificación."
      ]
    }
  },
  {
    "sourceId": "n1-66",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "In the application window, where is the ribbon located?",
      "options": [
        "In a horizontal area across the top.",
        "In a vertical pane beside navigation.",
        "In a bar beneath the Editor.",
        "In a floating terminology window."
      ]
    },
    "es": {
      "prompt": "¿Dónde está situada la cinta?",
      "options": [
        "En una zona horizontal de la parte superior.",
        "En un panel vertical junto a la navegación.",
        "En una barra debajo del Editor.",
        "En una ventana flotante de terminología."
      ]
    }
  },
  {
    "sourceId": "n1-68",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "In the Projects (Proyectos) view, what kind of functions will be shown on the ribbon?",
      "options": [
        "Functions that allow you to manage your projects.",
        "Functions for editing units in the TM.",
        "Functions for linking pairs in Alignment.",
        "Functions for formatting in the Editor."
      ]
    },
    "es": {
      "prompt": "¿Qué funciones aparecen en la cinta de Proyectos?",
      "options": [
        "Las funciones de gestión de proyectos.",
        "Las de editar unidades de memoria.",
        "Las de vincular pares en Alineación.",
        "Las de aplicar formato en el Editor."
      ]
    }
  },
  {
    "sourceId": "n1-69",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "In the Editor view, what kind of functions will be shown on the ribbon?",
      "options": [
        "Functions that are related to translation.",
        "Functions for managing project lists.",
        "Functions for importing TMs.",
        "Functions for maintaining licences."
      ]
    },
    "es": {
      "prompt": "¿Qué funciones aparecen en la cinta del Editor?",
      "options": [
        "Las relacionadas con la traducción.",
        "Las de gestión de listas de proyectos.",
        "Las de importación de memorias.",
        "Las de mantenimiento de licencias."
      ]
    }
  },
  {
    "sourceId": "n1-70",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What are ribbons subdivided into?",
      "options": [
        "Tabs.",
        "Segments.",
        "Projects.",
        "Termbase entries."
      ]
    },
    "es": {
      "prompt": "¿En qué se subdivide la cinta?",
      "options": [
        "En pestañas.",
        "En segmentos.",
        "En proyectos.",
        "En fichas terminológicas."
      ]
    }
  },
  {
    "sourceId": "n1-71",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What are some examples of tabs?",
      "options": [
        "Home (Inicio) and View (Ver).",
        "Welcome and Projects.",
        "Exact and Fuzzy.",
        "Translated and Rejected."
      ]
    },
    "es": {
      "prompt": "¿Qué ejemplos de pestañas hay?",
      "options": [
        "Inicio y Ver.",
        "Bienvenida y Proyectos.",
        "Exacta y Parcial.",
        "Traducido y Rechazado."
      ]
    }
  },
  {
    "sourceId": "n1-72",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Out of all the ribbon tabs, which one stores the most common functions within each view?",
      "options": [
        "The Home (Inicio) tab.",
        "View.",
        "Review.",
        "Help."
      ]
    },
    "es": {
      "prompt": "¿Qué pestaña reúne las funciones más habituales de cada vista?",
      "options": [
        "Inicio («Home»).",
        "Ver («View»).",
        "Revisión («Review»).",
        "Ayuda («Help»)."
      ]
    }
  },
  {
    "sourceId": "n1-73",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What can you access from the ribbon?",
      "options": [
        "The commands and functions of the application.",
        "Only archived projects.",
        "Only termbase entries.",
        "Only verification messages."
      ]
    },
    "es": {
      "prompt": "¿A qué puedes acceder desde la cinta?",
      "options": [
        "A los comandos y funciones de la aplicación.",
        "Solo a proyectos archivados.",
        "Solo a las fichas terminológicas.",
        "Solo a los mensajes de verificación."
      ]
    }
  },
  {
    "sourceId": "n1-74",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "In the Welcome (Bienvenidos) view, where can you find the browse link (examinar)?",
      "options": [
        "In a dotted rectangle.",
        "In the match pane.",
        "In the batch task list.",
        "In the Files status bar."
      ]
    },
    "es": {
      "prompt": "¿Dónde está el enlace «Browse» en Bienvenida?",
      "options": [
        "En un recuadro de borde punteado.",
        "En el panel de coincidencias.",
        "En la lista de tareas por lotes.",
        "En la barra de estado de Archivos."
      ]
    }
  },
  {
    "sourceId": "n1-75",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What does the browse link (examinar) allow you to do?",
      "options": [
        "Selecting one or more files for translation.",
        "Select warning severity.",
        "Select a TM match.",
        "Select forbidden terms."
      ]
    },
    "es": {
      "prompt": "¿Qué permite hacer «Browse»?",
      "options": [
        "Elegir uno o más archivos para traducir.",
        "Elegir la gravedad de avisos.",
        "Elegir una coincidencia de memoria.",
        "Elegir términos prohibidos."
      ]
    }
  },
  {
    "sourceId": "n1-78",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "After selecting a file, what are the two options that Trados Studio offers?",
      "options": [
        " Create new project. Translate as single document.",
        "Open a return package or export for review.",
        "Create a template or regenerate a report.",
        "Align files or convert a glossary."
      ]
    },
    "es": {
      "prompt": "¿Qué dos opciones ofrece Studio tras seleccionar un archivo?",
      "options": [
        "Crear un proyecto o traducirlo como documento individual.",
        "Abrir un paquete de retorno o exportar para revisión.",
        "Crear una plantilla o regenerar el informe.",
        "Alinear documentos o convertir un glosario."
      ]
    }
  },
  {
    "sourceId": "n1-80",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What does creating a project make possible?",
      "options": [
        "Translating more than one file as part of the same batch, so that you can perform tasks on ALL of them together instead of one by one.",
        "Edit a single file without retaining settings.",
        "Align any translation with the source.",
        "Validate terms without opening the files."
      ]
    },
    "es": {
      "prompt": "¿Qué permite crear un proyecto?",
      "options": [
        "Traducir y procesar varios archivos juntos en el mismo encargo.",
        "Editar un único archivo sin guardar los ajustes.",
        "Alinear cualquier traducción con su original.",
        "Validar la base terminológica sin abrir los archivos."
      ]
    }
  },
  {
    "sourceId": "n1-81",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What takes you through the project setup process step by step?",
      "options": [
        "The project creation wizard.",
        "The Alignment wizard.",
        "The Editor.",
        "The verification window."
      ]
    },
    "es": {
      "prompt": "¿Qué te guía paso a paso al crear un proyecto?",
      "options": [
        "El asistente de creación de proyectos.",
        "El asistente de alineación.",
        "El Editor.",
        "La ventana de verificación."
      ]
    }
  },
  {
    "sourceId": "n1-82",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Apart from handling several files, what is another advantage of projects?",
      "options": [
        "They act as a receptacle for any settings that you configure and want to retain for subsequent work.",
        "They replace TMs with automated suggestions.",
        "They save review edits in the termbase.",
        "They apply PerfectMatch without previous files."
      ]
    },
    "es": {
      "prompt": "Además de gestionar varios archivos, ¿qué otra ventaja tienen los proyectos?",
      "options": [
        "Permiten guardar la configuración para trabajos posteriores.",
        "Sustituyen las memorias por sugerencias automáticas.",
        "Guardan los cambios de revisión en la base terminológica.",
        "Permiten usar PerfectMatch sin archivos previos."
      ]
    }
  },
  {
    "sourceId": "n1-84",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "In the initial setup described in the course, which source and target languages does Trados Studio select by default?",
      "options": [
        "English US as the source language and German as the target language.",
        "UK English and French.",
        "German and US English.",
        "US English and Dutch."
      ]
    },
    "es": {
      "prompt": "En el contexto del curso, ¿qué idiomas de origen y destino selecciona Trados por defecto?",
      "options": [
        "Inglés de Estados Unidos y alemán, respectivamente.",
        "Inglés británico y francés.",
        "Alemán e inglés de Estados Unidos.",
        "Inglés de Estados Unidos y neerlandés."
      ]
    }
  },
  {
    "sourceId": "n1-85",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What kind of name should you give to a TM?",
      "options": [
        "A descriptive name, ideally one that reflects the language pair and possibly the subject matter (e.g., Training TM English-German).",
        "The target file name and minimum threshold.",
        "The confirmation status code.",
        "The target generation batch task name."
      ]
    },
    "es": {
      "prompt": "¿Qué nombre conviene dar a una memoria?",
      "options": [
        "Un nombre descriptivo que indique la combinación de idiomas y, si conviene, el tema.",
        "El nombre del destino y el umbral mínimo.",
        "El código del estado de confirmación.",
        "El nombre de la tarea por lotes de destino."
      ]
    }
  },
  {
    "sourceId": "n1-86",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Where are TMs stored by default?",
      "options": [
        "In C:\\Users\\<UserName>\\Documents\\Studio [version]\\Translation Memories.",
        "The Termbases folder in the user profile.",
        "The target files folder in the project.",
        "The translation engine resources in the cloud."
      ]
    },
    "es": {
      "prompt": "¿En qué carpeta se guardan las memorias por defecto?",
      "options": [
        "Translation Memories, dentro de Documents\\Studio [version].",
        "Termbases, en el perfil de usuario.",
        "Archivos de destino del proyecto.",
        "Recursos del motor en la nube."
      ]
    }
  },
  {
    "sourceId": "n1-87",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "When is a newly created TM updated (populated)?",
      "options": [
        "When you do your translation work, i.e., when you confirm segments.",
        "When you open the source file.",
        "When you change the match threshold.",
        "When you generate a preview."
      ]
    },
    "es": {
      "prompt": "¿Cuándo se llena una memoria recién creada?",
      "options": [
        "A medida que confirmas segmentos al traducir.",
        "Al abrir el archivo de origen.",
        "Al cambiar el umbral de coincidencia.",
        "Al generar la vista previa."
      ]
    }
  },
  {
    "sourceId": "n1-89",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Where will you spend most of your time as a translator?",
      "options": [
        "In the Editor view.",
        "In Projects.",
        "In Alignment.",
        "In Translation Memories."
      ]
    },
    "es": {
      "prompt": "¿En qué vista pasarás más tiempo al traducir?",
      "options": [
        "En Editor.",
        "En Proyectos.",
        "En Alineación.",
        "En Memorias de traducción."
      ]
    }
  },
  {
    "sourceId": "n1-90",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "In the side-by-side editor, where are the source segments and where do you type the translations?",
      "options": [
        "The source segments are on the left-hand side; you type the translations in the column on the right.",
        "Source is on the right and target on the left.",
        "Both appear in the same cell.",
        "The source appears in concordance and translation goes in Files."
      ]
    },
    "es": {
      "prompt": "¿Dónde están en el Editor bilingüe el origen y la traducción?",
      "options": [
        "El origen está a la izquierda y la traducción se escribe a la derecha.",
        "El origen está a la derecha y el destino a la izquierda.",
        "Ambos van en la misma celda.",
        "El origen aparece en concordancias y se traduce en Archivos."
      ]
    }
  },
  {
    "sourceId": "n1-92",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What will each row in the side-by-side editor become in the TM?",
      "options": [
        "A translation unit.",
        "A terminology entry.",
        "A bilingual file.",
        "A context match."
      ]
    },
    "es": {
      "prompt": "¿En qué se convierte cada fila del Editor bilingüe en la memoria?",
      "options": [
        "En una unidad de traducción.",
        "En una ficha terminológica.",
        "En un archivo bilingüe.",
        "En una coincidencia de contexto."
      ]
    }
  },
  {
    "sourceId": "n1-94",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What are some advantages of the side-by-side editor?",
      "options": [
        " It reflects the structure of the TM. You can easily compare source and target segments. Any supported format is presented in the same way. The translatable text is decoupled from the layout, so you can focus on the content.",
        "It reproduces the layout and opens each file in its native application.",
        "It displays terminology entries as files and imports verification into the source.",
        "It aligns translated documents with originals and groups matches in the cloud."
      ]
    },
    "es": {
      "prompt": "¿Qué ventajas ofrece el Editor bilingüe?",
      "options": [
        "Refleja la unidad de memoria, permite comparar origen y destino y separa el texto del diseño en los formatos admitidos.",
        "Reproduce el diseño y abre cada texto en su aplicación nativa.",
        "Muestra fichas terminológicas como archivos e importa la verificación al original.",
        "Alinea los documentos traducidos con los originales y agrupa coincidencias en la nube."
      ]
    }
  },
  {
    "sourceId": "n1-95",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What is a possible disadvantage of separating layout from content?",
      "options": [
        "The layout sometimes provides clues as to how a segment should be translated (e.g., whether it is in a table cell or a footnote).",
        "It prevents fuzzy matches from being stored in the TM.",
        "It requires translating each format in a separate view.",
        "It locks table and footnote segments."
      ]
    },
    "es": {
      "prompt": "¿Qué inconveniente puede tener separar contenido y diseño?",
      "options": [
        "El diseño puede aportar pistas, como si un segmento pertenece a una nota al pie o a una tabla.",
        "Impide almacenar coincidencias parciales en la memoria.",
        "Obliga a traducir cada formato en una vista distinta.",
        "Bloquea los segmentos de tablas y notas."
      ]
    }
  },
  {
    "sourceId": "n1-96",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "By default, in which font sizes does the Editor view show the segments?",
      "options": [
        "In the same font sizes as in the original document.",
        "Those from the project template.",
        "Those set by the termbase.",
        "One fixed size for every segment."
      ]
    },
    "es": {
      "prompt": "¿Qué tamaños de letra muestra por defecto el Editor?",
      "options": [
        "Los del documento original.",
        "Los de la plantilla del proyecto.",
        "Los que fija la base terminológica.",
        "Un tamaño fijo para todos los segmentos."
      ]
    }
  },
  {
    "sourceId": "n1-97",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "In which ribbon tab can you find the Adapt Font Sizes button?",
      "options": [
        "The View tab.",
        "Home.",
        "Review.",
        "Help."
      ]
    },
    "es": {
      "prompt": "¿En qué pestaña está «Adapt Font Sizes»?",
      "options": [
        "Ver («View»).",
        "Inicio («Home»).",
        "Revisión («Review»).",
        "Ayuda («Help»)."
      ]
    }
  },
  {
    "sourceId": "n1-98",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What should you do if the Adapt Font Sizes button does NOT appear because the screen is too small?",
      "options": [
        "Clicking the small right-pointing triangle button on the right-hand side of the ribbon.",
        "Open the file for review.",
        "Select Apply Translation.",
        "Change the segment status."
      ]
    },
    "es": {
      "prompt": "Si no ves «Adapt Font Sizes» porque la pantalla es pequeña, ¿qué haces?",
      "options": [
        "Pulsas el triángulo que apunta a la derecha en el extremo de la cinta.",
        "Abres el archivo en modo revisión.",
        "Seleccionas «Apply Translation».",
        "Cambias el estado del segmento."
      ]
    }
  },
  {
    "sourceId": "n1-101",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What happens to the status icon as soon as you start typing in a segment?",
      "options": [
        "It changes from a white page symbol to a blue pencil symbol (Draft).",
        "It goes from a blue pencil to a confirmation tick.",
        "It shows the MT origin icon.",
        "It shows a lock with Signed Off status."
      ]
    },
    "es": {
      "prompt": "¿Cómo cambia el icono de estado cuando empiezas a escribir?",
      "options": [
        "Pasa de una página blanca a un lápiz azul que indica Borrador.",
        "Pasa del lápiz azul a una marca de confirmación.",
        "Muestra un icono de traducción automática.",
        "Muestra un candado con el estado Validado."
      ]
    }
  },
  {
    "sourceId": "n1-102",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What does the Draft status mean?",
      "options": [
        "That you have made some changes to the segment but have NOT confirmed it yet.",
        "The segment was confirmed and updated the TM.",
        "Review is complete and the segment is locked.",
        "Verification rejected the status change."
      ]
    },
    "es": {
      "prompt": "¿Qué significa el estado Borrador?",
      "options": [
        "El segmento se ha editado y aún no se ha confirmado.",
        "El segmento se confirmó y actualizó la memoria.",
        "La revisión concluyó y el segmento quedó bloqueado.",
        "El verificador rechazó el cambio de estado."
      ]
    }
  },
  {
    "sourceId": "n1-103",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What is probably the single most important command in the ribbon?",
      "options": [
        "The Confirm button.",
        "Verify.",
        "Align.",
        "Lock."
      ]
    },
    "es": {
      "prompt": "¿Cuál es probablemente el comando más importante de la cinta?",
      "options": [
        "Confirmar («Confirm»).",
        "Verificar («Verify»).",
        "Alinear («Align»).",
        "Bloquear («Lock»)."
      ]
    }
  },
  {
    "sourceId": "n1-104",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What are the three things that happen when you confirm a segment?",
      "options": [
        " Your translation is stored in the TM. You move to the next unconfirmed segment. A confirmation icon is placed between the source and the target segment.",
        "A termbase entry is created, the report opens and the next segment is locked.",
        "The target file is generated, a package is sent and the Editor closes.",
        "A template is saved, the match is deleted and a comment is added."
      ]
    },
    "es": {
      "prompt": "¿Qué tres cosas ocurren al confirmar un segmento?",
      "options": [
        "Se guarda en la memoria, avanzas al siguiente sin confirmar y aparece un icono entre el origen y el destino.",
        "Se crea una entrada terminológica, se abre el informe y se bloquea el siguiente.",
        "Se genera el destino, se envía un paquete y se cierra el Editor.",
        "Se guarda una plantilla, se elimina la coincidencia y se añade un comentario."
      ]
    }
  },
  {
    "sourceId": "n1-105",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What is the keyboard shortcut for Confirm?",
      "options": [
        "Ctrl+Enter.",
        "Ctrl+T.",
        "F3.",
        "F8."
      ]
    },
    "es": {
      "prompt": "¿Cuál es el atajo de «Confirm»?",
      "options": [
        "Ctrl+Intro.",
        "Ctrl+T.",
        "F3.",
        "F8."
      ]
    }
  },
  {
    "sourceId": "n1-107",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What do we call it when Trados Studio inserts the best match from the TM into the target cell?",
      "options": [
        "Retrieving a match from the TM.",
        "Aligning a segment pair.",
        "Verifying a forbidden term.",
        "Confirming a target segment."
      ]
    },
    "es": {
      "prompt": "¿Cómo se llama insertar la mejor coincidencia de memoria en la celda meta?",
      "options": [
        "Recuperar una coincidencia de la memoria.",
        "Alinear un par de segmentos.",
        "Verificar un término prohibido.",
        "Confirmar un segmento meta."
      ]
    }
  },
  {
    "sourceId": "n1-108",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Where are the matches found in the TM displayed?",
      "options": [
        "In the Translation Results window.",
        "In Term Recognition.",
        "In Reports.",
        "In verification messages."
      ]
    },
    "es": {
      "prompt": "¿Dónde se muestran las coincidencias que encuentra la memoria?",
      "options": [
        "En «Translation Results».",
        "En «Term Recognition».",
        "En Informes.",
        "En los mensajes de verificación."
      ]
    }
  },
  {
    "sourceId": "n1-109",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "How does the Translation Results window highlight the differences between the current segment and the TM match?",
      "options": [
        "With strikethrough formatting for strings that are NOT present and underline formatting for strings that are additional.",
        "It underlines missing text and strikes through added text.",
        "It capitalises missing text and italicises added text.",
        "It tags missing text as unaligned and locks added text."
      ]
    },
    "es": {
      "prompt": "¿Cómo distingue «Translation Results» el texto que falta del texto añadido?",
      "options": [
        "Tacha el texto ausente y subraya el añadido.",
        "Subraya el ausente y tacha el añadido.",
        "Muestra el ausente en mayúsculas y el añadido en cursiva.",
        "Etiqueta el ausente como desalineado y bloquea el añadido."
      ]
    }
  },
  {
    "sourceId": "n1-110",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What do we call the value that indicates the degree of similarity between the current segment and the TM match?",
      "options": [
        "The fuzzy value.",
        "Verification severity.",
        "Alignment confidence score.",
        "Translation unit usage count."
      ]
    },
    "es": {
      "prompt": "¿Cómo se llama el valor que indica la similitud con la coincidencia de memoria?",
      "options": [
        "Porcentaje de coincidencia parcial.",
        "Gravedad de la verificación.",
        "Puntuación de confianza de alineación.",
        "Recuento de uso de la unidad."
      ]
    }
  },
  {
    "sourceId": "n1-111",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What does a lower fuzzy value usually mean?",
      "options": [
        "That more post-editing is required.",
        "Less post-editing is required.",
        "The segment is confirmed and locked.",
        "A forbidden term was found."
      ]
    },
    "es": {
      "prompt": "¿Qué suele indicar un porcentaje parcial inferior?",
      "options": [
        "Que hace falta más posedición.",
        "Que hace falta menos posedición.",
        "Que el segmento se confirma y se bloquea.",
        "Que se ha detectado un término prohibido."
      ]
    }
  },
  {
    "sourceId": "n1-114",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What happens to the background colour of the match value when you edit a translation suggestion?",
      "options": [
        "It disappears (it becomes transparent).",
        "It changes to the Signed Off colour.",
        "It changes to the error colour.",
        "It retains its colour and displays 100%."
      ]
    },
    "es": {
      "prompt": "¿Qué le sucede al fondo del porcentaje cuando editas una propuesta?",
      "options": [
        "Se vuelve transparente.",
        "Adopta el color de Validado.",
        "Cambia al color de los errores.",
        "Conserva el color y muestra 100 %."
      ]
    }
  },
  {
    "sourceId": "n1-115",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Why is it useful that the background colour disappears?",
      "options": [
        "It alerts you when you may have forgotten to edit a fuzzy match segment.",
        "To identify closed files.",
        "To indicate forbidden terms.",
        "To confirm the TM was migrated."
      ]
    },
    "es": {
      "prompt": "¿Por qué resulta útil que desaparezca el fondo del porcentaje?",
      "options": [
        "Para detectar coincidencias parciales que quizá olvidaste editar.",
        "Para distinguir los archivos cerrados.",
        "Para señalar términos prohibidos.",
        "Para confirmar la migración de la memoria."
      ]
    }
  },
  {
    "sourceId": "n1-116",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What is the purpose of the column between the source and the target segment?",
      "options": [
        " Displaying the match value (if applicable). Showing the segment status.",
        "The language pair and file type.",
        "The termbase and review report.",
        "The template and due date."
      ]
    },
    "es": {
      "prompt": "¿Qué muestra la columna entre origen y destino?",
      "options": [
        "El porcentaje de coincidencia, si existe, y el estado del segmento.",
        "La combinación de idiomas y el formato de archivo.",
        "La base y el informe de revisión.",
        "La plantilla y la fecha de entrega."
      ]
    }
  },
  {
    "sourceId": "n1-117",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What are the three segment statuses covered in the Level 1 training?",
      "options": [
        " Untranslated (Not Translated). Draft. Translated.",
        "Draft, Rejected and Signed Off.",
        "Fuzzy, Exact and Context Match.",
        "Note, Warning and Error."
      ]
    },
    "es": {
      "prompt": "¿Qué tres estados se estudian en el nivel 1?",
      "options": [
        "Sin traducir, Borrador y Traducido.",
        "Borrador, Rechazado y Validado.",
        "Parcial, Exacta y Contexto.",
        "Nota, Advertencia y Error."
      ]
    }
  },
  {
    "sourceId": "n1-118",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What does the Translated status mean?",
      "options": [
        "That you have translated and confirmed the segment, thereby updating the TM.",
        "You edited the segment but have not confirmed it.",
        "You opened the segment for external review.",
        "You rejected the translation and saved a comment."
      ]
    },
    "es": {
      "prompt": "¿Qué significa el estado Traducido?",
      "options": [
        "Que tradujiste y confirmaste el segmento y se actualizó la memoria.",
        "Que editaste el segmento y sigue sin confirmar.",
        "Que abriste el segmento para revisión externa.",
        "Que rechazaste la traducción y guardaste un comentario."
      ]
    }
  },
  {
    "sourceId": "n2-1",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What was the main problem with earlier statistics- or phrase-based MT systems?",
      "options": [
        "Their results usually required extensive editing, sometimes to the point where modifying MT suggestions was as time-consuming as translating from scratch.",
        "They required approved terminology before showing suggestions.",
        "They only suggested translations after return packages were created.",
        "They locked all TM segments."
      ]
    },
    "es": {
      "prompt": "¿Cuál era el principal problema de los primeros sistemas estadísticos o basados en frases?",
      "options": [
        "Los resultados requerían tanta edición que a veces llevaba lo mismo que traducir desde cero.",
        "Exigían fichas aprobadas antes de consultar sugerencias.",
        "Solo sugerían traducciones tras crear paquetes de retorno.",
        "Bloqueaban todos los segmentos de la memoria."
      ]
    }
  },
  {
    "sourceId": "n2-2",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "When could earlier MT systems offer meaningful time-saving potential?",
      "options": [
        "Only if they were specifically \"trained\" for certain types of document.",
        "When the Editor hid low fuzzy matches.",
        "When the project package included reference files.",
        "When verification ignored forbidden terms."
      ]
    },
    "es": {
      "prompt": "¿Cuándo podían ahorrar tiempo los sistemas anteriores de traducción automática?",
      "options": [
        "Cuando se habían entrenado para tipos concretos de documentos.",
        "Cuando el Editor ocultaba las coincidencias parciales bajas.",
        "Cuando se exportaba el paquete con archivos de referencia.",
        "Cuando el verificador ignoraba los términos prohibidos."
      ]
    }
  },
  {
    "sourceId": "n2-3",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "In which year was the first NMT system made available to the market?",
      "options": [
        "In 2016.",
        "In 2010.",
        "In 2013.",
        "In 2019."
      ]
    },
    "es": {
      "prompt": "¿En qué año salió al mercado el primer sistema de traducción automática neuronal?",
      "options": [
        "En 2016.",
        "En 2010.",
        "En 2013.",
        "En 2019."
      ]
    }
  },
  {
    "sourceId": "n2-4",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What does NMT use to \"understand\" the source text?",
      "options": [
        "Artificial intelligence.",
        "TM concordance.",
        "Terminology verification.",
        "Project template fields."
      ]
    },
    "es": {
      "prompt": "¿Qué usa la NMT para «entender» el texto de origen?",
      "options": [
        "Inteligencia artificial.",
        "Concordancia de memoria.",
        "Verificación terminológica.",
        "Campos de la plantilla del proyecto."
      ]
    }
  },
  {
    "sourceId": "n2-5",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "At the time of writing, approximately what share of the machine translation market do NMT systems account for?",
      "options": [
        "About 95%.",
        "About 35%.",
        "About 55%.",
        "About 75%."
      ]
    },
    "es": {
      "prompt": "En la fecha de redacción del curso, ¿qué porcentaje del mercado de traducción automática correspondía aproximadamente a sistemas neuronales?",
      "options": [
        "Alrededor del 95 %.",
        "Alrededor del 35 %.",
        "Alrededor del 55 %.",
        "Alrededor del 75 %."
      ]
    }
  },
  {
    "sourceId": "n2-9",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What is one of the main strengths of NMT?",
      "options": [
        "It can save you a lot of time when handling unknown segments.",
        "It creates packages from approved terms.",
        "It aligns files with previous translations.",
        "It updates the termbase when segments are confirmed."
      ]
    },
    "es": {
      "prompt": "¿Cuál es un punto fuerte de la NMT?",
      "options": [
        "Puede ahorrar tiempo en segmentos que no se han traducido antes.",
        "Crea paquetes a partir de términos aprobados.",
        "Alinea archivos con traducciones previas.",
        "Actualiza la base al confirmar un segmento."
      ]
    }
  },
  {
    "sourceId": "n2-12",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "On the Translation Resources page of the project creation wizard, which option do you select under Use to add the NMT provider?",
      "options": [
        "Cloud-based Resources.",
        "File-based Translation Memory.",
        "Project Template.",
        "File-based Termbase."
      ]
    },
    "es": {
      "prompt": "En «Translation Resources», ¿qué opción de «Use» añade al proveedor de NMT?",
      "options": [
        "«Cloud-based Resources».",
        "«File-based Translation Memory».",
        "«Project Template».",
        "«File-based Termbase»."
      ]
    }
  },
  {
    "sourceId": "n2-13",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What happens if you are NOT logged in when you select Cloud-based Resources?",
      "options": [
        "You are prompted to enter your username and password.",
        "You are prompted for a local template.",
        "You are prompted for a verification profile.",
        "You are prompted for a local termbase."
      ]
    },
    "es": {
      "prompt": "¿Qué ocurre si seleccionas «Cloud-based Resources» sin iniciar sesión?",
      "options": [
        "Trados solicita el nombre de usuario y la contraseña.",
        "Te pide una plantilla local.",
        "Te pide un perfil de verificación.",
        "Te pide una base terminológica local."
      ]
    }
  },
  {
    "sourceId": "n2-14",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Which NMT engine does the Cloud-based Resources page list by default?",
      "options": [
        "The engine that applies by default to the selected language pair, called Generic - NMT.",
        "The last project’s engine, regardless of languages.",
        "The last local TM, as a custom engine.",
        "The template termbase, as an engine."
      ]
    },
    "es": {
      "prompt": "¿Qué motor de NMT muestra por defecto «Cloud-based Resources»?",
      "options": [
        "«Generic - NMT», para la combinación de idiomas seleccionada.",
        "El motor del último proyecto, con independencia de sus idiomas.",
        "La última memoria local, como motor personalizado.",
        "La base terminológica de la plantilla, como motor."
      ]
    }
  },
  {
    "sourceId": "n2-15",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "After saving, where is the Cloud-based Resources engine listed?",
      "options": [
        "Below the TM, on the Translation Resources page.",
        "Below the termbase in Terminology Verifier.",
        "Above the files in Project Files.",
        "Next to the threshold in Search."
      ]
    },
    "es": {
      "prompt": "Tras guardar, ¿dónde aparece el motor de recursos en la nube?",
      "options": [
        "Debajo de la memoria, en «Translation Resources».",
        "Debajo de la base, en Terminology Verifier.",
        "Encima de los archivos, en Project Files.",
        "Al lado del umbral, en Search."
      ]
    }
  },
  {
    "sourceId": "n2-16",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Let us assume that an NMT provider has been added to the project and that the Pre-translate Files batch task is run. What will Trados Studio insert into the segments for which NO match is found in the TM?",
      "options": [
        "Machine translation suggestions.",
        "Entries from the project termbase.",
        "Reference text from the package.",
        "Warnings from the quality report."
      ]
    },
    "es": {
      "prompt": "Si ejecutas «Pre-translate Files» con un proveedor de NMT, ¿qué se inserta en los segmentos sin coincidencia de memoria?",
      "options": [
        "Sugerencias de traducción automática.",
        "Entradas de la base del proyecto.",
        "Texto de referencia del paquete.",
        "Avisos del informe de calidad."
      ]
    }
  },
  {
    "sourceId": "n2-18",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How is a translation suggestion that originated from an NMT system marked in the Editor view?",
      "options": [
        "With an NMT icon.",
        "With a PerfectMatch icon.",
        "With a terminology warning.",
        "With a lock icon."
      ]
    },
    "es": {
      "prompt": "¿Cómo identifica el Editor una propuesta de NMT?",
      "options": [
        "Con un icono de NMT.",
        "Con un icono de PerfectMatch.",
        "Con un aviso terminológico.",
        "Con un candado."
      ]
    }
  },
  {
    "sourceId": "n2-19",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What happens when you confirm an NMT suggestion?",
      "options": [
        "The translation is added to the TM.",
        "It is added to the termbase.",
        "It is moved to the QA report.",
        "It is saved as a template."
      ]
    },
    "es": {
      "prompt": "¿Qué ocurre al confirmar una propuesta de NMT?",
      "options": [
        "Se añade la traducción a la memoria.",
        "Se añade a la base terminológica.",
        "Pasa al informe de calidad.",
        "Se guarda como plantilla."
      ]
    }
  },
  {
    "sourceId": "n2-20",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Apart from the wording, what else may editing an NMT suggestion involve?",
      "options": [
        "Adapting character formatting or adjusting spaces.",
        "Rebuild the termbase.",
        "Change the language pair and template.",
        "Export a package and compare reports."
      ]
    },
    "es": {
      "prompt": "Además de la redacción, ¿qué puede requerir editar una propuesta de NMT?",
      "options": [
        "Adaptar el formato de caracteres o los espacios.",
        "Reconstruir la base terminológica.",
        "Cambiar la combinación de idiomas y la plantilla.",
        "Exportar un paquete y comparar informes."
      ]
    }
  },
  {
    "sourceId": "n2-22",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How does LookAhead work?",
      "options": [
        "While you work on a segment, Trados Studio queries the NMT engine and the TM for the following few segments in the background and buffers the suggestions.",
        "It scans the termbase and confirms recognised terms.",
        "It runs QA on all files and rewrites confirmed segments.",
        "It changes the minimum threshold and imports the segments to the termbase."
      ]
    },
    "es": {
      "prompt": "¿Cómo funciona LookAhead?",
      "options": [
        "Consulta la memoria y el motor de NMT en segundo plano para los segmentos siguientes y almacena temporalmente las propuestas.",
        "Examina la base y confirma los términos reconocidos.",
        "Ejecuta QA en todos los archivos y reescribe los segmentos confirmados.",
        "Cambia el umbral mínimo e importa los segmentos a la base terminológica."
      ]
    }
  },
  {
    "sourceId": "n2-24",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "In which situations is LookAhead especially useful?",
      "options": [
        "When you use one or more large TMs or when the connection to the NMT provider is slow.",
        "When converting a termbase to a glossary.",
        "When generating a large return package.",
        "When verifying documents with protected tags."
      ]
    },
    "es": {
      "prompt": "¿En qué situaciones resulta especialmente útil LookAhead?",
      "options": [
        "Al trabajar con memorias grandes o una conexión lenta al proveedor de NMT.",
        "Al convertir una base en glosario.",
        "Al generar un paquete de retorno muy grande.",
        "Al verificar documentos con etiquetas protegidas."
      ]
    }
  },
  {
    "sourceId": "n2-26",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Why might you want to disable LookAhead?",
      "options": [
        "Because the priority given to speed can occasionally lead to situations in which NO fuzzy matches are offered.",
        "It always lowers the TM threshold.",
        "It disables Track Changes in review.",
        "It exports all suggestions to the termbase."
      ]
    },
    "es": {
      "prompt": "¿Por qué podrías desactivar LookAhead?",
      "options": [
        "Porque su prioridad por la velocidad puede hacer que omita alguna coincidencia parcial.",
        "Porque reduce siempre el umbral de las memorias.",
        "Porque desactiva el control de cambios al revisar.",
        "Porque exporta todas las propuestas a la base terminológica."
      ]
    }
  },
  {
    "sourceId": "n2-27",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Where can you enable or disable LookAhead?",
      "options": [
        "In File > Options > Editor > Automation (option Enable LookAhead).",
        "In Options > AutoSuggest, under dictionaries.",
        "In Project Settings > Verification > QA Checker.",
        "In Project Settings > Language Pairs > Termbases."
      ]
    },
    "es": {
      "prompt": "¿Dónde puedes activar o desactivar LookAhead?",
      "options": [
        "En File > Options > Editor > Automation, con «Enable LookAhead».",
        "En Options > AutoSuggest, en diccionarios.",
        "En Project Settings > Verification > QA Checker.",
        "En Project Settings > Language Pairs > Termbases."
      ]
    }
  },
  {
    "sourceId": "n2-28",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What happens when LookAhead is disabled?",
      "options": [
        "Trados Studio needs some time to send the query to the NMT system and get the response, so the NMT suggestions take a little longer to appear.",
        "All matches receive an alignment penalty.",
        "Terminology is hidden until confirmation.",
        "The Review view opens when you advance."
      ]
    },
    "es": {
      "prompt": "¿Qué sucede cuando LookAhead está desactivado?",
      "options": [
        "Las propuestas de NMT pueden tardar más porque la consulta se hace al llegar al segmento.",
        "Se aplica una penalización de alineación a toda coincidencia.",
        "Se oculta la terminología hasta confirmar.",
        "Al avanzar se abre la vista de revisión."
      ]
    }
  },
  {
    "sourceId": "n2-29",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Which matches does Trados Studio prioritize, TM matches or NMT matches?",
      "options": [
        "TM matches.",
        "NMT suggestions.",
        "Termbase hits.",
        "AutoSuggest dictionary hits."
      ]
    },
    "es": {
      "prompt": "¿Qué coincidencias prioriza Trados, las de memoria o las de NMT?",
      "options": [
        "Las de memoria.",
        "Las de NMT.",
        "Las de la base terminológica.",
        "Las de los diccionarios AutoSuggest."
      ]
    }
  },
  {
    "sourceId": "n2-30",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "By default, what does Trados Studio insert when NO TM match (fuzzy or exact) is found?",
      "options": [
        "A machine translation suggestion.",
        "A PerfectMatch hit.",
        "A complete termbase entry.",
        "A verification comment."
      ]
    },
    "es": {
      "prompt": "Por defecto, ¿qué inserta Trados si no encuentra coincidencias exactas ni parciales en la memoria?",
      "options": [
        "Una sugerencia de traducción automática.",
        "Una coincidencia PerfectMatch.",
        "Una ficha terminológica completa.",
        "Un comentario de verificación."
      ]
    }
  },
  {
    "sourceId": "n2-32",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Why might it be useful NOT to insert NMT matches automatically?",
      "options": [
        "You can look at the NMT suggestion in the Translation Results window first and, if it is not helpful, enter your own translation without needing to clear the target segment.",
        "You can turn fuzzy matches into context matches.",
        "You can mark suggestion terms as forbidden automatically.",
        "You can save all suggestions as packages."
      ]
    },
    "es": {
      "prompt": "¿Por qué conviene a veces desactivar la inserción automática de NMT?",
      "options": [
        "Puedes ver la sugerencia y escribir tu traducción sin borrar el segmento de destino.",
        "Puedes convertir coincidencias parciales en coincidencias de contexto.",
        "Puedes marcar automáticamente sus términos como prohibidos.",
        "Puedes guardar todas las propuestas como paquetes."
      ]
    }
  },
  {
    "sourceId": "n2-33",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "If automatic insertion is disabled, where does the NMT suggestion appear?",
      "options": [
        "In the Translation Results window above the document.",
        "In Term Recognition, beside terminology entries.",
        "In Reports, below verification results.",
        "In Files, under translation progress."
      ]
    },
    "es": {
      "prompt": "Si desactivas la inserción automática, ¿dónde aparece la propuesta de NMT?",
      "options": [
        "En «Translation Results», encima del documento.",
        "En «Term Recognition», junto a las fichas.",
        "En Informes, debajo de verificación.",
        "En Archivos, en el progreso de traducción."
      ]
    }
  },
  {
    "sourceId": "n2-34",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How can you insert an NMT suggestion that has NOT been inserted automatically?",
      "options": [
        " By clicking Apply Translation in the ribbon. By pressing Ctrl+T.",
        "With Search Concordance or F3.",
        "With Verify or F8.",
        "With Save Target As or Shift+F12."
      ]
    },
    "es": {
      "prompt": "¿Cómo insertas una propuesta de NMT que no se introdujo automáticamente?",
      "options": [
        "Mediante «Apply Translation» en la cinta o Ctrl+T.",
        "Con «Search Concordance» o F3.",
        "Con «Verify» o F8.",
        "Con «Save Target As» o Mayús+F12."
      ]
    }
  },
  {
    "sourceId": "n2-36",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What does using NMT as an AutoSuggest source allow you to do?",
      "options": [
        "Adopting only certain strings of translated text from the NMT translation (e.g., specific terms), even if you do NOT insert the full NMT suggestion for the segment.",
        "Align source and target files.",
        "Mark the whole suggestion as PerfectMatch.",
        "Update the termbase when Track Changes is enabled."
      ]
    },
    "es": {
      "prompt": "¿Qué permite usar NMT como fuente de AutoSuggest?",
      "options": [
        "Reutilizar solo fragmentos o términos de la propuesta sin insertar el segmento completo.",
        "Alinear el original con archivos de destino.",
        "Marcar la sugerencia completa como PerfectMatch.",
        "Actualizar la base al activar el control de cambios."
      ]
    }
  },
  {
    "sourceId": "n2-37",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How do you make the AutoSuggest window show a string from the NMT translation?",
      "options": [
        "By typing the first few characters of the string as it appears in the NMT translation.",
        "Confirm the segment and run terminology verification.",
        "Select the tag and open Reports.",
        "Mark the suggestion as a context match."
      ]
    },
    "es": {
      "prompt": "¿Cómo haces que AutoSuggest muestre un fragmento de NMT?",
      "options": [
        "Escribes sus primeros caracteres tal como aparecen en la propuesta.",
        "Confirmas el segmento y ejecutas el verificador terminológico.",
        "Seleccionas la etiqueta y abres Informes.",
        "Marcas la propuesta como coincidencia de contexto."
      ]
    }
  },
  {
    "sourceId": "n2-38",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How do you insert the selected AutoSuggest string into your segment?",
      "options": [
        "By pressing Enter.",
        "Press F8.",
        "Press F3.",
        "Press Esc."
      ]
    },
    "es": {
      "prompt": "¿Cómo insertas el fragmento seleccionado en AutoSuggest?",
      "options": [
        "Con Intro.",
        "Con F8.",
        "Con F3.",
        "Con Esc."
      ]
    }
  },
  {
    "sourceId": "n2-39",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How can you change the selection in the AutoSuggest list?",
      "options": [
        "With the arrow keys or the mouse.",
        "With F8 or Verify.",
        "With F3 or Search Concordance.",
        "With Ctrl+T or Apply Translation."
      ]
    },
    "es": {
      "prompt": "¿Cómo puedes cambiar la selección en la lista de AutoSuggest?",
      "options": [
        "Con las flechas o con el ratón.",
        "Con F8 o «Verify».",
        "Con F3 o «Search Concordance».",
        "Con Ctrl+T o «Apply Translation»."
      ]
    }
  },
  {
    "sourceId": "n2-41",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Where can you check or disable machine translation as an AutoSuggest provider?",
      "options": [
        "In File > Options > AutoSuggest (provider Translation Memory and Automated Translation).",
        "Under Project Settings > Verification > QA Checker.",
        "Under Options > Editor > Automation > Enable LookAhead.",
        "Under Project Settings > Language Pairs > Termbases."
      ]
    },
    "es": {
      "prompt": "¿Dónde puedes comprobar o desactivar la traducción automática como proveedor de AutoSuggest?",
      "options": [
        "En File > Options > AutoSuggest, en «Translation Memory and Automated Translation».",
        "En Project Settings > Verification > QA Checker.",
        "En Options > Editor > Automation > Enable LookAhead.",
        "En Project Settings > Language Pairs > Termbases."
      ]
    }
  },
  {
    "sourceId": "n2-43",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Why might you want an NMT suggestion even if a TM match has been found?",
      "options": [
        "Because in some cases an NMT suggestion may be better than a low fuzzy match.",
        "NMT converts the match into PerfectMatch.",
        "It allows the TM and termbase to be exported together.",
        "A TM match prevents the target file from being saved."
      ]
    },
    "es": {
      "prompt": "¿Por qué puedes querer una propuesta de NMT si ya hay una coincidencia de memoria?",
      "options": [
        "Porque a veces la NMT ofrece una opción mejor que una coincidencia parcial baja.",
        "Porque NMT convierte la coincidencia en PerfectMatch.",
        "Porque permite exportar la memoria junto a la base.",
        "Porque la coincidencia de memoria impide guardar el destino."
      ]
    }
  },
  {
    "sourceId": "n2-44",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What do we call the action by which Trados Studio automatically queries the TM and other resources for matches when you move into a new segment?",
      "options": [
        "Lookup.",
        "Verification.",
        "Alignment.",
        "Auto-propagation."
      ]
    },
    "es": {
      "prompt": "¿Cómo se llama la consulta automática de la memoria y otros recursos al pasar a un segmento nuevo?",
      "options": [
        "«Lookup», búsqueda de coincidencias.",
        "«Verification», verificación.",
        "«Alignment», alineación.",
        "«Auto-propagation», autopropagación."
      ]
    }
  },
  {
    "sourceId": "n2-45",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Where can you fine-tune the TM lookup behavior?",
      "options": [
        "In Project Settings > Language Pairs > All Language Pairs > Translation Memory and Automated Translation > Search.",
        "In Project Settings > Verification > QA Checker.",
        "In Options > Editor > Automation.",
        "In Project Settings > Language Pairs > Termbases."
      ]
    },
    "es": {
      "prompt": "¿Dónde puedes ajustar la búsqueda en la memoria?",
      "options": [
        "En Project Settings > Language Pairs > All Language Pairs > Translation Memory and Automated Translation > Search.",
        "En Project Settings > Verification > QA Checker.",
        "En Options > Editor > Automation.",
        "En Project Settings > Language Pairs > Termbases."
      ]
    }
  },
  {
    "sourceId": "n2-46",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Which option makes Trados Studio always provide an NMT suggestion even if a TM match has been found?",
      "options": [
        "Look up segments in MT even if a TM match has been found.",
        "Enable LookAhead.",
        "Lock context matches.",
        "Leave target segment empty."
      ]
    },
    "es": {
      "prompt": "¿Qué opción hace que Studio proponga NMT aunque encuentre coincidencias de memoria?",
      "options": [
        "«Look up segments in MT even if a TM match has been found».",
        "«Enable LookAhead».",
        "«Lock context matches».",
        "«Leave target segment empty»."
      ]
    }
  },
  {
    "sourceId": "n2-47",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "If both a TM match and an NMT suggestion are found, which one does Trados Studio list first?",
      "options": [
        "The TM match, even if its fuzzy value is low.",
        "The NMT suggestion, even if the TM match is exact.",
        "The one from an approved terminology entry.",
        "The most recently modified one."
      ]
    },
    "es": {
      "prompt": "Si Studio encuentra una coincidencia de memoria y una de NMT, ¿cuál muestra primero?",
      "options": [
        "La de memoria, aunque su porcentaje sea bajo.",
        "La de NMT, aunque la de memoria sea exacta.",
        "La que procede de una ficha aprobada.",
        "La de modificación más reciente."
      ]
    }
  },
  {
    "sourceId": "n2-48",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Which ribbon buttons allow you to switch between the NMT hit and the TM hit?",
      "options": [
        "Select Previous Match and Select Next Match.",
        "Previous Segment and Next Segment.",
        "Verify and Apply Translation.",
        "Search Concordance and Show Markup."
      ]
    },
    "es": {
      "prompt": "¿Qué botones alternan entre la coincidencia de NMT y la de memoria?",
      "options": [
        "«Select Previous Match» y «Select Next Match».",
        "«Previous Segment» y «Next Segment».",
        "«Verify» y «Apply Translation».",
        "«Search Concordance» y «Show Markup»."
      ]
    }
  },
  {
    "sourceId": "n2-49",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Which keyboard shortcuts allow you to switch between translation results?",
      "options": [
        "Ctrl+1, Ctrl+2, Ctrl+3, and so on.",
        "F3, F4, F5, and so on.",
        "Ctrl+Enter, Ctrl+T and Ctrl+Shift+U.",
        "Shift+F12, Ctrl+Shift+P and F8."
      ]
    },
    "es": {
      "prompt": "¿Qué atajos permiten cambiar entre resultados de traducción?",
      "options": [
        "Ctrl+1, Ctrl+2, Ctrl+3, etc.",
        "F3, F4, F5, etc.",
        "Ctrl+Intro, Ctrl+T y Ctrl+Mayús+U.",
        "Mayús+F12, Ctrl+Mayús+P y F8."
      ]
    }
  },
  {
    "sourceId": "n2-50",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How are two or more fuzzy matches from the TM sorted in the Translation Results window?",
      "options": [
        "By match value (e.g., a 95% match above a 90% match).",
        "By source length.",
        "By target alphabetical order.",
        "By verification severity."
      ]
    },
    "es": {
      "prompt": "¿Cómo se ordenan varias coincidencias parciales en «Translation Results»?",
      "options": [
        "Por porcentaje, de mayor a menor.",
        "Por longitud del origen.",
        "Por orden alfabético del destino.",
        "Por gravedad de avisos de verificación."
      ]
    }
  },
  {
    "sourceId": "n2-51",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How are matches with the same fuzzy value sorted?",
      "options": [
        "By date: the most recent unit in the TM is shown first.",
        "By length, shortest first.",
        "By tag count, highest first.",
        "By word count, longest first."
      ]
    },
    "es": {
      "prompt": "¿Cómo se ordenan las coincidencias con igual porcentaje?",
      "options": [
        "Por fecha, con la unidad más reciente primero.",
        "Por longitud, con la más corta primero.",
        "Por número de etiquetas, con la más etiquetada primero.",
        "Por número de palabras, con la más larga primero."
      ]
    }
  },
  {
    "sourceId": "n2-52",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "By default, how many hits can the Translation Results window show?",
      "options": [
        "Up to 5.",
        "Up to 3.",
        "Up to 10.",
        "Up to 20."
      ]
    },
    "es": {
      "prompt": "¿Cuántas coincidencias muestra por defecto «Translation Results»?",
      "options": [
        "Hasta 5.",
        "Hasta 3.",
        "Hasta 10.",
        "Hasta 20."
      ]
    }
  },
  {
    "sourceId": "n2-55",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What is the advantage of pre-translating with NMT?",
      "options": [
        "When you open the document, all segments are already machine translated, so you can simply go through it and edit the machine translations.",
        "All segments are signed off by PerfectMatch.",
        "All suggestions are confirmed in the TM.",
        "Verification fixes every terminology issue."
      ]
    },
    "es": {
      "prompt": "¿Qué ventaja tiene pretraducir con NMT?",
      "options": [
        "Cuando abres el documento puedes revisar directamente las propuestas automáticas de los segmentos.",
        "Todos los segmentos quedan validados por PerfectMatch.",
        "Todas las sugerencias se guardan ya confirmadas en la memoria.",
        "El verificador corrige todas las incidencias terminológicas."
      ]
    }
  },
  {
    "sourceId": "n2-56",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Let us assume that you pre-translate a document with NMT and the TM contains NO matching segments. Which segments will be pre- translated using NMT?",
      "options": [
        "ALL of them.",
        "Only those with context matches.",
        "Only those containing approved terms.",
        "Only those locked by PerfectMatch."
      ]
    },
    "es": {
      "prompt": "Si pretraduces con NMT y la memoria no encuentra coincidencias, ¿qué segmentos pretraduce NMT?",
      "options": [
        "Todos.",
        "Solo los que tienen coincidencias de contexto.",
        "Solo los que contienen términos aprobados.",
        "Solo los bloqueados por PerfectMatch."
      ]
    }
  },
  {
    "sourceId": "n2-57",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Which status do the segments pre-translated with NMT have?",
      "options": [
        "Draft.",
        "Translated.",
        "Signed Off.",
        "Translation Rejected."
      ]
    },
    "es": {
      "prompt": "¿Qué estado tienen los segmentos pretraducidos con NMT?",
      "options": [
        "Borrador («Draft»).",
        "Traducido («Translated»).",
        "Validado («Signed Off»).",
        "Rechazado («Translation Rejected»)."
      ]
    }
  },
  {
    "sourceId": "n2-58",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "When is a pre-translated segment stored in your TM?",
      "options": [
        "When you confirm it.",
        "When you open Reports.",
        "When you generate a preview.",
        "When you select it in the Editor."
      ]
    },
    "es": {
      "prompt": "¿Cuándo se guarda un segmento pretraducido en la memoria?",
      "options": [
        "Cuando lo confirmas.",
        "Cuando abres Informes.",
        "Cuando generas una vista previa.",
        "Cuando lo seleccionas en el Editor."
      ]
    }
  },
  {
    "sourceId": "n1-18a",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Can exact matches be accepted by the translator just as they are?",
      "options": [
        "Yes",
        "No"
      ]
    },
    "es": {
      "prompt": "¿Puede el traductor aceptar tal cual las coincidencias exactas?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n1-18b",
    "level": 1,
    "correct": 1,
    "en": {
      "prompt": "Can fuzzy matches be accepted by the translator just as they are?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "Trados indicates the parts the translator needs to change."
    },
    "es": {
      "prompt": "¿Puede el traductor aceptar tal cual las coincidencias parciales?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Trados indica las partes que hay que cambiar."
    }
  },
  {
    "sourceId": "n1-25",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "How would you complete this sentence? «The more you translate, the _____ TUs are stored in your TM, which makes the TM _____ likely to provide exact and fuzzy matches.»",
      "options": [
        "More / more",
        "More / less",
        "Fewer / more",
        "Fewer / less"
      ]
    },
    "es": {
      "prompt": "¿Cómo completarías esta frase? «Cuanto más traduces, _____ unidades se guardan en la memoria y es _____ probable que obtengas coincidencias exactas y parciales».",
      "options": [
        "más / más",
        "más / menos",
        "menos / más",
        "menos / menos"
      ]
    }
  },
  {
    "sourceId": "n1-161",
    "level": 1,
    "correct": 1,
    "en": {
      "prompt": "The Word preview opens with Ctrl+Shift+P. Is this type of preview available if the native application is NOT installed on your PC?",
      "options": [
        "Yes",
        "No"
      ]
    },
    "es": {
      "prompt": "La vista previa de Word se abre con Ctrl+Mayús+P. ¿Está disponible si no tienes instalada la aplicación nativa?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n1-119",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "How can you display the meaning of the status icons?",
      "options": [
        "Hovering over them with your mouse pointer.",
        "By pressing F8.",
        "By opening Concordance.",
        "By running the analysis report."
      ]
    },
    "es": {
      "prompt": "¿Cómo puedes consultar qué significa un icono de estado?",
      "options": [
        "Situando el puntero sobre el icono.",
        "Pulsando F8.",
        "Abriendo Concordancia.",
        "Ejecutando el informe de análisis."
      ]
    }
  },
  {
    "sourceId": "n1-121",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "When you change and re-confirm a translation, what does the TM store by default?",
      "options": [
        "Only the most recent translation, which overwrites the previous one.",
        "Both versions as separate entries.",
        "The previous version plus a comment.",
        "Only the source segment."
      ]
    },
    "es": {
      "prompt": "Al cambiar y volver a confirmar una traducción, ¿qué guarda la memoria por defecto?",
      "options": [
        "La versión más reciente, que sustituye a la anterior.",
        "Ambas versiones como entradas distintas.",
        "La versión anterior y un comentario con el cambio.",
        "Solo el segmento de origen."
      ]
    }
  },
  {
    "sourceId": "n1-122",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Why does the TM keep only one translation for each source segment by default?",
      "options": [
        "To ensure consistency and efficiency.",
        "To enable Track Changes.",
        "To flag forbidden terms.",
        "To lower the minimum match threshold."
      ]
    },
    "es": {
      "prompt": "¿Por qué guarda la memoria una sola traducción por segmento de origen de forma predeterminada?",
      "options": [
        "Para mantener la coherencia y trabajar con eficacia.",
        "Para habilitar el control de cambios.",
        "Para marcar términos prohibidos.",
        "Para reducir el umbral mínimo de coincidencia."
      ]
    }
  },
  {
    "sourceId": "n1-123",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "How can you store two or more alternative translations for the same source segment?",
      "options": [
        "Selecting Add as new translation (lower part of the Confirm button) before confirming the segment.",
        "Select Clear Formatting and confirm.",
        "Edit the source with Edit Source.",
        "Set the status to Draft and close the file."
      ]
    },
    "es": {
      "prompt": "¿Cómo puedes guardar traducciones alternativas de un mismo segmento?",
      "options": [
        "Elige «Add as new translation» en el menú de «Confirm» antes de confirmar.",
        "Selecciona «Clear Formatting» y confirma.",
        "Edita el original mediante «Edit Source».",
        "Cambia el estado a «Draft» y cierra el archivo."
      ]
    }
  },
  {
    "sourceId": "n1-124",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What do we call the automatic insertion of a translation into identical segments of the document?",
      "options": [
        "Auto-propagation.",
        "Pre-translation.",
        "Alignment.",
        "Verification."
      ]
    },
    "es": {
      "prompt": "¿Cómo se llama la inserción automática de una traducción en segmentos idénticos?",
      "options": [
        "Autopropagación.",
        "Pretraducción.",
        "Alineación.",
        "Verificación."
      ]
    }
  },
  {
    "sourceId": "n1-125",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What is the status of an auto-propagated exact match?",
      "options": [
        "Draft.",
        "Signed Off.",
        "Translation Rejected.",
        "Not Translated."
      ]
    },
    "es": {
      "prompt": "¿Qué estado tiene una coincidencia exacta autopropagada?",
      "options": [
        "Borrador («Draft»).",
        "Validado («Signed Off»).",
        "Rechazado («Translation Rejected»).",
        "Sin traducir («Not Translated»)."
      ]
    }
  },
  {
    "sourceId": "n1-126",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "In which situations may you need to edit an exact match?",
      "options": [
        " When you require a different translation because the context is different. When you are no longer happy with the previous translation.",
        "When the segment has been locked through PerfectMatch.",
        "When you disable auto-save.",
        "When the file opens with a different template."
      ]
    },
    "es": {
      "prompt": "¿Cuándo podrías tener que modificar una coincidencia exacta?",
      "options": [
        "Cuando cambia el contexto o la traducción previa ya no te parece adecuada.",
        "Cuando el segmento ya está bloqueado mediante PerfectMatch.",
        "Cuando desactivas el guardado automático.",
        "Cuando el archivo se abre con una plantilla distinta."
      ]
    }
  },
  {
    "sourceId": "n1-127",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "When using a TM, what are the three possible results for a segment?",
      "options": [
        " NO match: you translate from scratch. A fuzzy match: you (usually) edit the suggestion. An exact match: you (usually) accept the suggestion as it is.",
        "Aligned, disconnected or confirmed.",
        "Translated, rejected or signed off.",
        "Note, warning or error."
      ]
    },
    "es": {
      "prompt": "¿Qué tres resultados puede dar una memoria para un segmento?",
      "options": [
        "Ninguna coincidencia, coincidencia parcial o coincidencia exacta.",
        "Alineado, desconectado o confirmado.",
        "Traducido, rechazado o validado.",
        "Nota, advertencia o error."
      ]
    }
  },
  {
    "sourceId": "n1-128",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "How does Trados Studio mark incorrect or unknown words?",
      "options": [
        "With a wavy red line.",
        "With a blue underline.",
        "With a green alignment line.",
        "With a grey lock."
      ]
    },
    "es": {
      "prompt": "¿Cómo marca Trados Studio las palabras incorrectas o desconocidas?",
      "options": [
        "Con un subrayado rojo ondulado.",
        "Con un subrayado azul.",
        "Con una línea verde de alineación.",
        "Con un candado gris."
      ]
    }
  },
  {
    "sourceId": "n1-129",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What is the difference between Ignore All and Add to Dictionary?",
      "options": [
        "Ignore All excludes the word only for the current session; Add to Dictionary adds it to the spelling dictionary, so it will NOT be flagged again.",
        "The first stores the word permanently and the second accepts it for that session only.",
        "The first disables the terminology verifier and the second updates the TM.",
        "The first skips fuzzy matches and the second saves an alternative translation."
      ]
    },
    "es": {
      "prompt": "¿Qué diferencia hay entre «Ignore All» y «Add to Dictionary»?",
      "options": [
        "La primera oculta el aviso en esa sesión. La segunda incorpora la palabra al diccionario para futuras comprobaciones.",
        "La primera incorpora la palabra de forma permanente y la segunda solo la acepta en esa sesión.",
        "La primera desactiva el verificador terminológico y la segunda actualiza la memoria.",
        "La primera omite las coincidencias parciales y la segunda guarda una traducción alternativa."
      ]
    }
  },
  {
    "sourceId": "n1-130",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Where can you choose the spelling checker?",
      "options": [
        "In File > Options > Editor > Spelling.",
        "In Project Settings > Verification > QA Checker.",
        "In File > Options > AutoSuggest.",
        "In Project Settings > Language Pairs > Termbases."
      ]
    },
    "es": {
      "prompt": "¿Dónde puedes elegir el corrector ortográfico?",
      "options": [
        "En File > Options > Editor > Spelling.",
        "En Project Settings > Verification > QA Checker.",
        "En File > Options > AutoSuggest.",
        "En Project Settings > Language Pairs > Termbases."
      ]
    }
  },
  {
    "sourceId": "n1-131",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Which spelling checker does Trados Studio use by default?",
      "options": [
        "The open-source Hunspell Spell Checker.",
        "The MS Word Spell Checker.",
        "Terminology Verifier.",
        "QA Checker."
      ]
    },
    "es": {
      "prompt": "¿Qué corrector ortográfico utiliza Trados Studio por defecto?",
      "options": [
        "Hunspell, de código abierto.",
        "El corrector de MS Word.",
        "Terminology Verifier.",
        "QA Checker."
      ]
    }
  },
  {
    "sourceId": "n1-132",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What is the advantage of switching to the MS Word Spell Checker?",
      "options": [
        "The words that you have added to the dictionary in MS Word are picked up by Trados Studio, and vice versa.",
        "Termbase entries sync with the project TM.",
        "Word edits are entered into the TM automatically.",
        "QA warnings become Word comments."
      ]
    },
    "es": {
      "prompt": "¿Qué ventaja tiene usar el corrector de Word?",
      "options": [
        "Word y Trados Studio pueden usar las palabras añadidas al diccionario compartido.",
        "Las fichas terminológicas se sincronizan con la memoria del proyecto.",
        "Los cambios de Word se incorporan automáticamente a la memoria.",
        "Las advertencias de calidad se convierten en comentarios de Word."
      ]
    }
  },
  {
    "sourceId": "n1-133",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What are placeables?",
      "options": [
        "Elements that the TM can automatically place and adapt in the target segment, such as numbers, dates, times and alphanumeric characters.",
        "Term entries that must be approved before export.",
        "Verification messages that can be inserted as comments.",
        "Fuzzy matches that become locked when retrieved."
      ]
    },
    "es": {
      "prompt": "¿Qué son los elementos insertables («placeables»)?",
      "options": [
        "Elementos como números, fechas y horas que la memoria puede insertar y adaptar automáticamente.",
        "Entradas de terminología que deben aprobarse antes de exportar.",
        "Mensajes de verificación que se pueden insertar como comentarios.",
        "Coincidencias parciales que se bloquean al recuperarlas."
      ]
    }
  },
  {
    "sourceId": "n1-134",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "How are placeables marked in the source segment?",
      "options": [
        "With a blue underline.",
        "With a wavy red underline.",
        "With a confirmation tick.",
        "With a green lock."
      ]
    },
    "es": {
      "prompt": "¿Cómo se marcan los elementos insertables en el origen?",
      "options": [
        "Con subrayado azul.",
        "Con subrayado rojo ondulado.",
        "Con una marca de confirmación.",
        "Con un candado verde."
      ]
    }
  },
  {
    "sourceId": "n1-135",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Which keyboard shortcut inserts a placeable into the target segment?",
      "options": [
        "Ctrl+, (Control and comma).",
        "Ctrl+T.",
        "Ctrl+Enter.",
        "Ctrl+Space."
      ]
    },
    "es": {
      "prompt": "¿Qué atajo permite insertar un elemento insertable en el destino?",
      "options": [
        "Ctrl+, (Control y coma).",
        "Ctrl+T.",
        "Ctrl+Intro.",
        "Ctrl+Espacio."
      ]
    }
  },
  {
    "sourceId": "n1-136",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What do we call the list that appears when you press Ctrl+,?",
      "options": [
        "The QuickPlace list.",
        "The AutoSuggest list.",
        "The concordance list.",
        "The verification messages list."
      ]
    },
    "es": {
      "prompt": "¿Cómo se llama la lista que aparece al pulsar Ctrl+,?",
      "options": [
        "Lista QuickPlace.",
        "Lista AutoSuggest.",
        "Lista de concordancias.",
        "Lista de mensajes de verificación."
      ]
    }
  },
  {
    "sourceId": "n1-137",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Why is it better to insert placeables with QuickPlace than to type them manually?",
      "options": [
        "It is quicker, it helps avoid input errors and it localizes the format automatically (e.g., 5,000 into 5.000).",
        "It adds terms to the termbase and runs terminology verification.",
        "It repairs fuzzy matches and saves them as dictionary entries.",
        "It confirms the segment and generates the target file outside the Editor."
      ]
    },
    "es": {
      "prompt": "¿Por qué conviene usar QuickPlace en lugar de teclear los elementos insertables?",
      "options": [
        "Ahorra tiempo, evita errores de tecleo y adapta automáticamente el formato a la configuración regional.",
        "Añade equivalentes a la base y ejecuta la verificación terminológica.",
        "Repara coincidencias parciales y guarda el resultado como entrada de diccionario.",
        "Confirma el segmento y genera el archivo final sin pasar por el Editor."
      ]
    }
  },
  {
    "sourceId": "n1-139",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "When should you save the bilingual file?",
      "options": [
        "As early as possible, to make sure that NO changes are lost.",
        "Only after confirming the last segment.",
        "When finalising the project.",
        "After exporting the target file."
      ]
    },
    "es": {
      "prompt": "¿Cuándo conviene guardar por primera vez el archivo bilingüe?",
      "options": [
        "Cuanto antes, para evitar perder cambios.",
        "Solo después de confirmar el último segmento.",
        "Al finalizar el proyecto.",
        "Tras exportar el archivo de destino."
      ]
    }
  },
  {
    "sourceId": "n1-140",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What are two ways of saving the file?",
      "options": [
        "The floppy disk icon in the quick access toolbar and Ctrl+S.",
        "Confirm and Ctrl+Enter.",
        "Apply Translation and Ctrl+T.",
        "Verify and F8."
      ]
    },
    "es": {
      "prompt": "¿Cuáles son dos formas de guardar el archivo?",
      "options": [
        "El icono del disquete en la barra de acceso rápido y Ctrl+S.",
        "El botón «Confirm» y Ctrl+Intro.",
        "«Apply Translation» y Ctrl+T.",
        "«Verify» y F8."
      ]
    }
  },
  {
    "sourceId": "n1-141",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "When you save the file in Trados Studio, which file are you saving?",
      "options": [
        "The bilingual SDL XLIFF file (.sdlxliff), NOT the MS Word file.",
        "The original Word document.",
        "The target Word file ready for delivery.",
        "The SDLTM translation memory."
      ]
    },
    "es": {
      "prompt": "¿Qué archivo guardas al guardar la traducción en Trados Studio?",
      "options": [
        "El archivo bilingüe SDLXLIFF, no el documento de Word.",
        "El documento de Word de origen.",
        "El Word de destino listo para entregar.",
        "La memoria de traducción SDLTM."
      ]
    }
  },
  {
    "sourceId": "n1-143",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Why does the translation take place in an intermediary bilingual format?",
      "options": [
        "Because files such as MS Word or PowerPoint cannot contain the source and target segments at the same time.",
        "To convert every source segment to an approved term.",
        "To pre-translate without a TM or MT provider.",
        "To export packages without generating target files."
      ]
    },
    "es": {
      "prompt": "¿Por qué se traduce en un formato bilingüe intermedio?",
      "options": [
        "Para trabajar con los segmentos de origen y destino a la vez, algo que no ofrece el archivo nativo.",
        "Para convertir cada segmento de origen en un término aprobado.",
        "Para pretraducir sin memoria de traducción ni proveedor automático.",
        "Para exportar paquetes sin generar archivos de destino."
      ]
    }
  },
  {
    "sourceId": "n1-144",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "By default, where is the SDL XLIFF file saved, and with which name?",
      "options": [
        "In the same location as the original file, with the same name plus the language pair and the .sdlxliff extension.",
        "In the TM folder, named after the customer and ending in .sdltm.",
        "In the package folder, named after the template and ending in .sdlppx.",
        "In the reports folder, named after the target and ending in .xml."
      ]
    },
    "es": {
      "prompt": "Por defecto, ¿dónde y con qué nombre se guarda el SDLXLIFF?",
      "options": [
        "Junto al original, con su mismo nombre más los idiomas y la extensión .sdlxliff.",
        "En la carpeta de memorias, con el nombre del cliente y extensión .sdltm.",
        "En la carpeta de paquetes, con el nombre de la plantilla y extensión .sdlppx.",
        "En la carpeta de informes, con el nombre del destino y extensión .xml."
      ]
    }
  },
  {
    "sourceId": "n1-145",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "How often does Trados Studio save the document automatically by default?",
      "options": [
        "Every 10 minutes.",
        "Every 2 minutes.",
        "Every 5 minutes.",
        "Every 30 minutes."
      ]
    },
    "es": {
      "prompt": "¿Cada cuánto se guarda el documento automáticamente por defecto?",
      "options": [
        "Cada 10 minutos.",
        "Cada 2 minutos.",
        "Cada 5 minutos.",
        "Cada 30 minutos."
      ]
    }
  },
  {
    "sourceId": "n1-146",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What is required for the auto-save feature to work?",
      "options": [
        "Saving the SDL XLIFF file manually first.",
        "Confirm all segments.",
        "Export a Word review copy.",
        "Lock the project TM."
      ]
    },
    "es": {
      "prompt": "¿Qué se necesita para que funcione el guardado automático?",
      "options": [
        "Guardar manualmente el SDLXLIFF una primera vez.",
        "Confirmar todos los segmentos.",
        "Exportar una copia de revisión de Word.",
        "Bloquear la memoria del proyecto."
      ]
    }
  },
  {
    "sourceId": "n1-148",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "When translating a segment with character formatting, what should you do first?",
      "options": [
        "Translating the segment, and then applying the formatting.",
        "Apply formatting before writing the translation.",
        "Run Verify before translating.",
        "Generate the target file first."
      ]
    },
    "es": {
      "prompt": "Si un segmento tiene formato de caracteres, ¿qué conviene hacer primero?",
      "options": [
        "Traducir el segmento y aplicar el formato después.",
        "Aplicar el formato antes de escribir la traducción.",
        "Ejecutar «Verify» antes de traducir.",
        "Generar primero el archivo de destino."
      ]
    }
  },
  {
    "sourceId": "n1-151",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "How can you remove character formatting?",
      "options": [
        "Pressing Ctrl+Space or using the Clear Formatting button.",
        "With Ctrl+T or Apply Translation.",
        "With Ctrl+S or Save.",
        "With Ctrl+Enter or Confirm."
      ]
    },
    "es": {
      "prompt": "¿Cómo puedes quitar el formato de caracteres?",
      "options": [
        "Mediante Ctrl+Espacio o con «Clear Formatting».",
        "Mediante Ctrl+T o «Apply Translation».",
        "Mediante Ctrl+S o el botón Guardar.",
        "Mediante Ctrl+Intro o «Confirm»."
      ]
    }
  },
  {
    "sourceId": "n1-153",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Why can Trados Studio NOT apply character formatting automatically?",
      "options": [
        "Because it does NOT know which words in the target segment need to be formatted.",
        "The Editor does not recognise source tags.",
        "TMs store only isolated terms.",
        "Formatting is always applied in Projects."
      ]
    },
    "es": {
      "prompt": "¿Por qué no puede Trados aplicar por sí solo el formato de caracteres en el caso descrito?",
      "options": [
        "Porque no sabe a qué palabras del segmento de destino debe aplicarlo.",
        "Porque el Editor no reconoce etiquetas en el original.",
        "Porque las memorias guardan únicamente términos aislados.",
        "Porque el formato se aplica siempre en la vista Proyectos."
      ]
    }
  },
  {
    "sourceId": "n1-154",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Which command applies the formatting automatically using artificial intelligence?",
      "options": [
        "Auto-Insert Tags.",
        "Clear Formatting.",
        "Edit Source.",
        "Verify."
      ]
    },
    "es": {
      "prompt": "¿Qué comando aplica el formato automáticamente con IA?",
      "options": [
        "«Auto-Insert Tags».",
        "«Clear Formatting».",
        "«Edit Source».",
        "«Verify»."
      ]
    }
  },
  {
    "sourceId": "n1-155",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "How many segments must the TM contain for Auto-Insert Tags to work?",
      "options": [
        "At least 1,000 (it works better with several thousand).",
        "At least 100, with better results at 500.",
        "At least 500, with better results at 750.",
        "At least 5,000, with better results at 10,000."
      ]
    },
    "es": {
      "prompt": "¿Cuántos segmentos debe contener la memoria para que funcione «Auto-Insert Tags»?",
      "options": [
        "Como mínimo 1.000, aunque varios miles dan mejores resultados.",
        "Como mínimo 100, aunque 500 dan mejores resultados.",
        "Como mínimo 500, aunque 750 dan mejores resultados.",
        "Como mínimo 5.000, aunque 10.000 dan mejores resultados."
      ]
    }
  },
  {
    "sourceId": "n2-59",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What is alignment?",
      "options": [
        "The process of synchronizing source and target files whose content is NOT stored in a TM, so that the bilingual content can be imported into a TM.",
        "Checking target terms against the project termbase.",
        "Creating a package for distributing files among translators.",
        "Replacing fuzzy matches with neural suggestions."
      ]
    },
    "es": {
      "prompt": "¿Qué es la alineación?",
      "options": [
        "La sincronización de archivos de origen y destino cuyo contenido no está en la memoria, para luego importarlo.",
        "La revisión de términos del destino con la base del proyecto.",
        "La creación de un paquete para repartir archivos entre traductores.",
        "La sustitución de coincidencias parciales por sugerencias neuronales."
      ]
    }
  },
  {
    "sourceId": "n2-61",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What is the main challenge during alignment?",
      "options": [
        "Determining how well the two documents match each other (e.g., whether segments or paragraphs were left out or the segmentation changed).",
        "Choosing the minimum threshold before pre-translation.",
        "Choosing terms to add to the spelling dictionary.",
        "Selecting who receives the review package."
      ]
    },
    "es": {
      "prompt": "¿Cuál es la principal dificultad de la alineación?",
      "options": [
        "Determinar hasta qué punto coinciden los documentos, por ejemplo, si faltan segmentos o cambió la segmentación.",
        "Elegir el umbral mínimo antes de ejecutar la pretraducción.",
        "Decidir qué términos se añadirán al diccionario ortográfico.",
        "Seleccionar qué destinatarios reciben el paquete de revisión."
      ]
    }
  },
  {
    "sourceId": "n2-62",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Why might content be left out of a translation?",
      "options": [
        "Because it is NOT relevant to the target audience.",
        "QA Checker hides the content automatically.",
        "The TM prevents exact matches from being edited.",
        "QuickPlace removes the source formatting."
      ]
    },
    "es": {
      "prompt": "¿Por qué puede haberse omitido contenido en la traducción?",
      "options": [
        "Porque no es pertinente para el público destinatario.",
        "Porque QA Checker oculta automáticamente el contenido.",
        "Porque la memoria no permite editar coincidencias exactas.",
        "Porque QuickPlace suprime el formato del original."
      ]
    }
  },
  {
    "sourceId": "n2-63",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How do translators often change the segmentation?",
      "options": [
        "By splitting one source segment into two target segments, for example.",
        "By storing two TMs in one folder.",
        "By accepting a term entry with multiple senses.",
        "By saving a target file before finishing."
      ]
    },
    "es": {
      "prompt": "¿Cómo cambian a menudo los traductores la segmentación?",
      "options": [
        "Por ejemplo, dividiendo un segmento de origen en dos de destino.",
        "Almacenando dos memorias en una sola carpeta.",
        "Aceptando una entrada terminológica con varias acepciones.",
        "Guardando un archivo de destino antes de terminar."
      ]
    }
  },
  {
    "sourceId": "n2-66",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "From which screen can you start aligning a single file pair?",
      "options": [
        "From the Welcome screen (Align Documents > Align Single File Pair).",
        "From Reports, with Verify > Run Verification.",
        "From Editor, with Review > Track Changes.",
        "From Projects, with Packages > Create Return Package."
      ]
    },
    "es": {
      "prompt": "¿Desde dónde puedes iniciar la alineación de un único par de archivos?",
      "options": [
        "Desde Bienvenida, con Align Documents > Align Single File Pair.",
        "Desde Informes, con Verify > Run Verification.",
        "Desde Editor, con Review > Track Changes.",
        "Desde Proyectos, con Packages > Create Return Package."
      ]
    }
  },
  {
    "sourceId": "n2-67",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "On the Align Documents page, how can you create a new, empty TM for the alignment result?",
      "options": [
        "By clicking Create and selecting New File-based Translation Memory.",
        "Click Open and select a return package.",
        "Click Import and select a termbase.",
        "Click Save and export the preview."
      ]
    },
    "es": {
      "prompt": "En «Align Documents», ¿cómo creas una memoria vacía para el resultado?",
      "options": [
        "Pulsa «Create» y selecciona «New File-based Translation Memory».",
        "Pulsa «Open» y selecciona un paquete de retorno.",
        "Pulsa «Import» y selecciona una base terminológica.",
        "Pulsa «Save» y exporta la vista previa."
      ]
    }
  },
  {
    "sourceId": "n2-68",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What can you store in a TM in addition to the segments?",
      "options": [
        "Meta-information about each segment pair (e.g., the project name or the customer's name).",
        "The Trados Studio installer and its licence data.",
        "The complete source files of all projects as attachments.",
        "Quality certificates generated by the verifier."
      ]
    },
    "es": {
      "prompt": "Además de los segmentos, ¿qué puedes guardar en una memoria?",
      "options": [
        "Metadatos de cada par, como el nombre del proyecto o el del cliente.",
        "El instalador de Trados Studio y sus datos de licencia.",
        "Los archivos originales de todos los proyectos como anexos.",
        "Los certificados de calidad que genera el verificador."
      ]
    }
  },
  {
    "sourceId": "n2-69",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "On which page of the New Translation Memory wizard can you define additional fields?",
      "options": [
        "On the Fields page.",
        "On Alignment.",
        "On Language Resources.",
        "On Verification."
      ]
    },
    "es": {
      "prompt": "¿En qué página del asistente de nueva memoria defines campos adicionales?",
      "options": [
        "En «Fields».",
        "En «Alignment».",
        "En «Language Resources».",
        "En «Verification»."
      ]
    }
  },
  {
    "sourceId": "n2-70",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Why might you add a Project field to a TM that will be populated from an alignment?",
      "options": [
        "To be able to identify later the segments that were imported from that alignment.",
        "To make QA automatically verify all project files.",
        "To confirm all pairs at import without checking them.",
        "To store the native target file inside the TM."
      ]
    },
    "es": {
      "prompt": "¿Por qué añadir un campo «Project» a una memoria que recibirá una alineación?",
      "options": [
        "Para identificar después los segmentos importados desde esa alineación.",
        "Para que QA verifique automáticamente todos los archivos del proyecto.",
        "Para confirmar todos los pares al importar sin revisarlos.",
        "Para almacenar el archivo de destino nativo dentro de la memoria."
      ]
    }
  },
  {
    "sourceId": "n2-71",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What are some examples of field types?",
      "options": [
        "Free text fields and pre-populated lists.",
        "Exact and fuzzy matches.",
        "Tracked changes and comments.",
        "Analysis and verification reports."
      ]
    },
    "es": {
      "prompt": "¿Qué ejemplos de tipos de campo hay?",
      "options": [
        "Campos de texto libre y listas con valores predefinidos.",
        "Coincidencias exactas y parciales.",
        "Controles de cambios y comentarios.",
        "Informes de análisis y verificación."
      ]
    }
  },
  {
    "sourceId": "n2-72",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Which field type should you choose to store a project name?",
      "options": [
        "Text.",
        "Date.",
        "Number.",
        "Boolean value."
      ]
    },
    "es": {
      "prompt": "¿Qué tipo de campo elegirías para escribir el nombre de un proyecto?",
      "options": [
        "Texto.",
        "Fecha.",
        "Número.",
        "Valor booleano."
      ]
    }
  },
  {
    "sourceId": "n2-73",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Which buttons allow you to select the source file and the target file?",
      "options": [
        "The Browse buttons below the Source File and Target File text fields.",
        "The Verify buttons in Reports.",
        "The Import buttons in the termbase wizard.",
        "The Confirm buttons on the Editor ribbon."
      ]
    },
    "es": {
      "prompt": "¿Qué botones sirven para seleccionar los archivos de origen y destino?",
      "options": [
        "Los botones «Browse» de los campos Source File y Target File.",
        "Los botones «Verify» de la vista Informes.",
        "Los botones «Import» del asistente de base terminológica.",
        "Los botones «Confirm» en la cinta del Editor."
      ]
    }
  },
  {
    "sourceId": "n2-74",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "In which view is the alignment result shown?",
      "options": [
        "In the Alignment view, in a side-by-side view.",
        "In Editor, in the Word preview.",
        "In Reports, as a match table.",
        "In Projects, as a package list."
      ]
    },
    "es": {
      "prompt": "¿En qué vista aparece el resultado de la alineación?",
      "options": [
        "En Alineación, en columnas paralelas.",
        "En Editor, en la vista previa de Word.",
        "En Informes, como una tabla de coincidencias.",
        "En Proyectos, como una lista de paquetes."
      ]
    }
  },
  {
    "sourceId": "n2-75",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "In the Alignment view, where are the source segments and where are the target segments?",
      "options": [
        "The source segments are on the left-hand side and the target segments on the right-hand side.",
        "Target on the left and source on the right.",
        "Source and target together in one column.",
        "Source in Files and target in Reports."
      ]
    },
    "es": {
      "prompt": "¿Dónde están los segmentos de origen y destino en Alineación?",
      "options": [
        "Origen a la izquierda y destino a la derecha.",
        "Destino a la izquierda y origen a la derecha.",
        "Origen y destino juntos en una sola columna.",
        "Origen en Archivos y destino en Informes."
      ]
    }
  },
  {
    "sourceId": "n2-76",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What does the column between the source and target segments show?",
      "options": [
        "The connections made between source and target content during the alignment.",
        "Source spell-check results.",
        "The status of each project file.",
        "Approved termbase entries."
      ]
    },
    "es": {
      "prompt": "¿Qué muestra la columna central de la vista Alineación?",
      "options": [
        "Las conexiones entre contenidos de origen y destino.",
        "Los resultados del corrector de origen.",
        "El estado de cada archivo del proyecto.",
        "Las fichas aprobadas de la base terminológica."
      ]
    }
  },
  {
    "sourceId": "n2-77",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What do the colors of the dotted lines indicate?",
      "options": [
        "How reliable the alignment algorithm considers a segment pairing to be.",
        "The severity of spelling warnings.",
        "The match type returned by the TM.",
        "The status of the termbase."
      ]
    },
    "es": {
      "prompt": "¿Qué expresan los colores de las líneas de puntos?",
      "options": [
        "La fiabilidad que el algoritmo atribuye al par alineado.",
        "La gravedad de los avisos ortográficos.",
        "La clase de coincidencia obtenida de la memoria.",
        "El estado de la base terminológica."
      ]
    }
  },
  {
    "sourceId": "n2-78",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What does a green dotted line mean?",
      "options": [
        "Good quality (e.g., a trust score of 100).",
        "The pair was manually confirmed and locked.",
        "The pair has average confidence, such as 88.",
        "The pair has low confidence, such as 50."
      ]
    },
    "es": {
      "prompt": "¿Qué significa una línea verde de puntos?",
      "options": [
        "Que el par tiene un nivel alto de confianza, por ejemplo, 100.",
        "Que se ha confirmado manualmente y queda bloqueado.",
        "Que su confianza es intermedia, por ejemplo, 88.",
        "Que tiene confianza baja, por ejemplo, 50."
      ]
    }
  },
  {
    "sourceId": "n2-79",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What does a yellow dotted line mean?",
      "options": [
        "Average quality (e.g., a trust score of 88).",
        "High confidence, such as 100.",
        "Low confidence, such as 50.",
        "Manual confirmation locking the pair."
      ]
    },
    "es": {
      "prompt": "¿Qué indica una línea amarilla de puntos?",
      "options": [
        "Un nivel intermedio de confianza, por ejemplo, 88.",
        "Un nivel alto de confianza, como 100.",
        "Un nivel bajo de confianza, como 50.",
        "Una confirmación manual que bloquea el par."
      ]
    }
  },
  {
    "sourceId": "n2-80",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What does a red dotted line mean?",
      "options": [
        "Low quality (e.g., a trust score of 50).",
        "Average confidence, such as 88.",
        "High confidence, such as 100.",
        "Manual confirmation locking the pair."
      ]
    },
    "es": {
      "prompt": "¿Qué indica una línea roja de puntos?",
      "options": [
        "Un nivel bajo de confianza, por ejemplo, 50.",
        "Un nivel intermedio de confianza, como 88.",
        "Un nivel alto de confianza, como 100.",
        "Una confirmación manual que bloquea el par."
      ]
    }
  },
  {
    "sourceId": "n2-81",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How can you see the quality and trust score of an alignment pair?",
      "options": [
        "By moving the mouse pointer over the ID number of the segment pair (tooltip).",
        "By pressing F8 to open verification results.",
        "By searching for the source text in Concordance.",
        "By opening the project template properties."
      ]
    },
    "es": {
      "prompt": "¿Cómo consultas la calidad y la puntuación de confianza de un par?",
      "options": [
        "Situando el puntero sobre su número de identificación.",
        "Pulsando F8 para abrir los resultados de verificación.",
        "Buscando el texto de origen en Concordancia.",
        "Abriendo las propiedades de la plantilla del proyecto."
      ]
    }
  },
  {
    "sourceId": "n2-83",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Which factors does the algorithm take into account to estimate how reliable a segment pair is?",
      "options": [
        "Document context, structure, formatting and segment content.",
        "The NMT provider, template and user licence.",
        "The due date, termbases and QA warnings.",
        "The number of TMs, project name and permissions."
      ]
    },
    "es": {
      "prompt": "¿Qué tiene en cuenta el algoritmo para estimar la fiabilidad de un par?",
      "options": [
        "El contexto, la estructura, el formato y el contenido de los segmentos.",
        "El proveedor de NMT, la plantilla y la licencia del usuario.",
        "La fecha de entrega, las bases terminológicas y las advertencias de calidad.",
        "La cantidad de memorias, el nombre del proyecto y los permisos."
      ]
    }
  },
  {
    "sourceId": "n2-85",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What is the keyboard shortcut for confirming a segment pair in the Alignment view?",
      "options": [
        "Ctrl+Shift+F.",
        "Ctrl+T.",
        "F8.",
        "Ctrl+Shift+P."
      ]
    },
    "es": {
      "prompt": "¿Qué atajo confirma un par en Alineación?",
      "options": [
        "Ctrl+Mayús+F.",
        "Ctrl+T.",
        "F8.",
        "Ctrl+Mayús+P."
      ]
    }
  },
  {
    "sourceId": "n2-86",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How is a confirmed segment pair shown?",
      "options": [
        "With a solid green line and a trust score of 100.",
        "A yellow dotted line with a score of 88.",
        "A red dotted line with a score of 50.",
        "A green dotted line with no score."
      ]
    },
    "es": {
      "prompt": "¿Cómo se representa un par confirmado?",
      "options": [
        "Con una línea verde continua y confianza de 100.",
        "Con una línea amarilla de puntos y confianza de 88.",
        "Con una línea roja de puntos y confianza de 50.",
        "Con una línea verde de puntos sin puntuación."
      ]
    }
  },
  {
    "sourceId": "n2-88",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Apart from 1:1 alignments, what other kinds of alignment can occur?",
      "options": [
        "n:n alignments (e.g., 1:2 alignments).",
        "Only 0:0 pairs.",
        "Only 100% TM matches.",
        "Only 1:1 pairs with different tags."
      ]
    },
    "es": {
      "prompt": "Además de las alineaciones 1:1, ¿qué otros emparejamientos puede haber?",
      "options": [
        "Pares n:n, por ejemplo, 1:2.",
        "Solo pares 0:0.",
        "Solo coincidencias 100 % de memoria.",
        "Solo pares 1:1 con etiquetas distintas."
      ]
    }
  },
  {
    "sourceId": "n2-91",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What is the advantage of confirming segment pairs?",
      "options": [
        "You can see more clearly which segment pairs you have already verified.",
        "It turns all pairs into PerfectMatch hits.",
        "It checks spelling in both documents.",
        "It automatically generates the project's final files."
      ]
    },
    "es": {
      "prompt": "¿Qué ventaja tiene confirmar los pares alineados?",
      "options": [
        "Permite distinguir cuáles ya has revisado.",
        "Convierte todos los segmentos en coincidencias PerfectMatch.",
        "Corrige la ortografía de los dos documentos.",
        "Genera automáticamente los archivos finales del proyecto."
      ]
    }
  },
  {
    "sourceId": "n2-93",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What is the file extension of a saved alignment result?",
      "options": [
        "*.sdlalign.",
        ".sdlxliff",
        ".sdltm",
        ".sdlppx"
      ]
    },
    "es": {
      "prompt": "¿Qué extensión tiene un resultado de alineación guardado?",
      "options": [
        ".sdlalign.",
        ".sdlxliff",
        ".sdltm",
        ".sdlppx"
      ]
    }
  },
  {
    "sourceId": "n2-94",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Which file name does Trados Studio suggest for the alignment file?",
      "options": [
        "The name of the source and target files (e.g., English_German.sdlalign).",
        "The project name with the .sdlppx extension.",
        "The TM name with the .sdltm extension.",
        "The target file name with the .docx extension."
      ]
    },
    "es": {
      "prompt": "¿Qué nombre propone Trados para el archivo de alineación?",
      "options": [
        "Un nombre basado en los archivos de origen y destino, como English_German.sdlalign.",
        "El nombre del proyecto con extensión .sdlppx.",
        "El nombre de la memoria con extensión .sdltm.",
        "El nombre del archivo de destino con extensión .docx."
      ]
    }
  },
  {
    "sourceId": "n2-95",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Which location does Trados Studio suggest for the alignment file?",
      "options": [
        "The path of the original files.",
        "The cloud projects folder.",
        "The project templates folder.",
        "The default termbase folder."
      ]
    },
    "es": {
      "prompt": "¿Qué ubicación propone Trados para guardar la alineación?",
      "options": [
        "La ruta de los archivos originales.",
        "La carpeta de proyectos en la nube.",
        "La carpeta de plantillas de proyecto.",
        "La carpeta predeterminada de bases terminológicas."
      ]
    }
  },
  {
    "sourceId": "n2-96",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What happens if you close the Alignment view with unsaved changes?",
      "options": [
        "You are prompted to save the alignment result file.",
        "Trados generates and opens a return package.",
        "The TM is updated without displaying a message.",
        "The target file is exported with the confirmed pairs."
      ]
    },
    "es": {
      "prompt": "¿Qué pasa si cierras Alineación con cambios pendientes de guardar?",
      "options": [
        "Trados te pide que guardes el archivo de resultados de alineación.",
        "Trados genera un paquete de retorno y lo abre.",
        "Se actualiza la memoria sin mostrar ningún aviso.",
        "Se exporta el documento de destino con los pares confirmados."
      ]
    }
  },
  {
    "sourceId": "n2-97",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How can you re-open a saved alignment result?",
      "options": [
        "By clicking Align Documents in the ribbon, selecting Open Alignment, and then selecting the *.sdlalign file.",
        "In Files, select Open for Review and choose the .sdlxliff.",
        "In Projects, select Open Project Package and choose the .sdlppx.",
        "In Translation Memories, select Import and choose the .sdltm."
      ]
    },
    "es": {
      "prompt": "¿Cómo puedes abrir de nuevo una alineación guardada?",
      "options": [
        "En la cinta, selecciona Align Documents > Open Alignment y elige el .sdlalign.",
        "En Files, selecciona Open for Review y elige el .sdlxliff.",
        "En Projects, selecciona Open Project Package y elige el .sdlppx.",
        "En Translation Memories, selecciona Import y elige el .sdltm."
      ]
    }
  },
  {
    "sourceId": "n1-156",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "How is formatting information technically stored?",
      "options": [
        "In the form of tags.",
        "As review comments.",
        "As segment statuses.",
        "As terminology entries."
      ]
    },
    "es": {
      "prompt": "¿Cómo se guarda técnicamente la información de formato?",
      "options": [
        "Mediante etiquetas.",
        "Mediante comentarios de revisión.",
        "Mediante estados de segmento.",
        "Mediante fichas terminológicas."
      ]
    }
  },
  {
    "sourceId": "n1-157",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What does the structure information column show?",
      "options": [
        "Whether a segment belongs to a paragraph (P), title (T), subtitle (ST), table cell (TC), etc.",
        "Whether it comes from TM, NMT, PerfectMatch or concordance.",
        "Whether its status is draft, translated, reviewed or signed off.",
        "Whether it contains a QA note, warning or error."
      ]
    },
    "es": {
      "prompt": "¿Qué muestra la columna de información estructural?",
      "options": [
        "Si el segmento pertenece, por ejemplo, a un párrafo (P), un título (T), un subtítulo (ST) o una celda (TC).",
        "Si procede de memoria, NMT, PerfectMatch o concordancia.",
        "Si su estado es borrador, traducido, revisado o validado.",
        "Si contiene una nota, una advertencia o un error de calidad."
      ]
    }
  },
  {
    "sourceId": "n1-158",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Why is the information in the structure information column useful?",
      "options": [
        "Because segments may have to be translated differently depending on where they occur.",
        "It enables automatic saving.",
        "It identifies the configured NMT provider.",
        "It shows the minimum match threshold."
      ]
    },
    "es": {
      "prompt": "¿Por qué es útil la información estructural?",
      "options": [
        "Porque la ubicación del segmento puede determinar cómo conviene traducirlo.",
        "Porque permite activar el guardado automático.",
        "Porque indica qué proveedor de NMT se ha configurado.",
        "Porque muestra el umbral mínimo de coincidencia."
      ]
    }
  },
  {
    "sourceId": "n1-159",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "How can you open a preview of the document in its native application?",
      "options": [
        "Clicking the preview button (magnifying glass) in the quick access toolbar or pressing Ctrl+Shift+P.",
        "With Verify or F8.",
        "With Apply Translation or Ctrl+T.",
        "With Confirm or Ctrl+Enter."
      ]
    },
    "es": {
      "prompt": "¿Cómo abres una vista previa en la aplicación nativa?",
      "options": [
        "Con la lupa de la barra de acceso rápido o Ctrl+Mayús+P.",
        "Con «Verify» o F8.",
        "Con «Apply Translation» o Ctrl+T.",
        "Con «Confirm» o Ctrl+Intro."
      ]
    }
  },
  {
    "sourceId": "n1-160",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "In this preview, how are the segments that you have NOT translated yet shown?",
      "options": [
        "In the original language.",
        "As empty cells.",
        "As NMT suggestions.",
        "As locked matches."
      ]
    },
    "es": {
      "prompt": "En la vista previa nativa, ¿cómo aparecen los segmentos aún sin traducir?",
      "options": [
        "En el idioma original.",
        "Como celdas vacías.",
        "Como sugerencias de NMT.",
        "Como coincidencias bloqueadas."
      ]
    }
  },
  {
    "sourceId": "n1-162",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What is a placeholder tag?",
      "options": [
        "A tag that represents an element embedded in the segment, such as a picture or a field.",
        "A tag that identifies an exact TM match.",
        "A marker that flags a QA warning.",
        "A marker that indicates the segment has been signed off."
      ]
    },
    "es": {
      "prompt": "¿Qué es una etiqueta de marcador de posición?",
      "options": [
        "Una etiqueta que representa un elemento incrustado, como una imagen o un campo.",
        "Una etiqueta que señala una coincidencia exacta de memoria.",
        "Una marca que indica una advertencia de calidad.",
        "Una marca que indica que el segmento se ha validado."
      ]
    }
  },
  {
    "sourceId": "n1-163",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "When translating a segment with tags, what should you do first?",
      "options": [
        "Translating the segment, and then inserting the tags.",
        "Insert the target tags before translating.",
        "Confirm the empty segment and then use NMT.",
        "Lock the segment and run verification."
      ]
    },
    "es": {
      "prompt": "Si un segmento tiene etiquetas, ¿qué conviene hacer primero?",
      "options": [
        "Traducir el segmento y después insertar las etiquetas.",
        "Insertar las etiquetas del destino y luego traducir.",
        "Confirmar el segmento vacío y después usar NMT.",
        "Bloquear el segmento y ejecutar la verificación."
      ]
    }
  },
  {
    "sourceId": "n1-164",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What are two ways of inserting a tag into the target segment?",
      "options": [
        " Pressing Ctrl+, (QuickPlace). Clicking the corresponding tag in the source segment while keeping Ctrl pressed.",
        "With Ctrl+T or by clicking Translation Results.",
        "With F8 or Verify in the ribbon.",
        "With Ctrl+Space or Clear Formatting."
      ]
    },
    "es": {
      "prompt": "¿De qué dos maneras puedes insertar una etiqueta en el destino?",
      "options": [
        "Con Ctrl+, en QuickPlace o haciendo Ctrl+clic en la etiqueta de origen.",
        "Con Ctrl+T o haciendo clic en la ventana «Translation Results».",
        "Con F8 o eligiendo «Verify» en la cinta.",
        "Con Ctrl+Espacio o «Clear Formatting»."
      ]
    }
  },
  {
    "sourceId": "n1-165",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "When is it preferable to insert tags by clicking them in the source segment?",
      "options": [
        "When the segment contains several tags with the same name, as you can see more clearly which tag you are inserting.",
        "When you want to remove all target formatting.",
        "When you need to confirm the segment after applying a match.",
        "When you want to generate the native preview."
      ]
    },
    "es": {
      "prompt": "¿Cuándo conviene insertar etiquetas haciendo clic en las del origen?",
      "options": [
        "Cuando hay varias con el mismo nombre y necesitas distinguir cuál insertas.",
        "Cuando quieres eliminar el formato de todo el destino.",
        "Cuando necesitas confirmar el segmento al aplicar una coincidencia.",
        "Cuando deseas generar la vista previa nativa."
      ]
    }
  },
  {
    "sourceId": "n1-166",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What should you check around the tags after inserting them?",
      "options": [
        "That the spaces around the tags correspond to the spacing in the source segment.",
        "That the TM is set to read-only.",
        "That the segment has a 100% match score.",
        "That the termbase is linked to the template."
      ]
    },
    "es": {
      "prompt": "¿Qué debes comprobar alrededor de las etiquetas después de insertarlas?",
      "options": [
        "Que los espacios correspondan al espaciado del segmento de origen.",
        "Que la memoria esté configurada en solo lectura.",
        "Que el segmento tenga una puntuación del 100 %.",
        "Que la base terminológica esté vinculada a la plantilla."
      ]
    }
  },
  {
    "sourceId": "n1-167",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "How can you see the full tag text?",
      "options": [
        "Hovering over the tag (tooltip).",
        "By pressing F8 to open verification.",
        "By saving the target file.",
        "By switching to Alignment."
      ]
    },
    "es": {
      "prompt": "¿Cómo puedes ver el texto completo de una etiqueta?",
      "options": [
        "Situando el puntero encima para abrir su información emergente.",
        "Pulsando F8 para abrir la verificación.",
        "Guardando el archivo de destino.",
        "Pasando a la vista Alineación."
      ]
    }
  },
  {
    "sourceId": "n1-168",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Which ribbon button makes the whitespace characters visible?",
      "options": [
        "Show whitespace characters.",
        "Clear Formatting.",
        "Show Markup.",
        "Reset Window Layout."
      ]
    },
    "es": {
      "prompt": "¿Qué botón de la cinta muestra los caracteres de espacio en blanco?",
      "options": [
        "«Show whitespace characters».",
        "«Clear Formatting».",
        "«Show Markup».",
        "«Reset Window Layout»."
      ]
    }
  },
  {
    "sourceId": "n1-170",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Which preview is synchronized with your translation in real time?",
      "options": [
        "The preview in the Preview window (Preview tab on the right-hand side).",
        "The native preview opened with Ctrl+Shift+P.",
        "The analysis report in Reports.",
        "The package file preview."
      ]
    },
    "es": {
      "prompt": "¿Qué vista previa se sincroniza con la traducción en tiempo real?",
      "options": [
        "La ventana «Preview», en la pestaña del lado derecho.",
        "La vista previa nativa que se abre con Ctrl+Mayús+P.",
        "El informe de análisis en la vista Informes.",
        "La vista previa de un archivo dentro de un paquete."
      ]
    }
  },
  {
    "sourceId": "n1-171",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "How do you activate the real-time preview?",
      "options": [
        "Moving the mouse pointer over the Preview tab and clicking Click here to generate initial preview.",
        "Open Review and enable Track Changes.",
        "Open Translation Results and select Apply Translation.",
        "Run Export for External Review."
      ]
    },
    "es": {
      "prompt": "¿Cómo activas la vista previa en tiempo real?",
      "options": [
        "Sitúas el puntero sobre «Preview» y pulsas «Click here to generate initial preview».",
        "Abres «Review» y activas «Track Changes».",
        "Abres «Translation Results» y seleccionas «Apply Translation».",
        "Ejecutas «Export for External Review»."
      ]
    }
  },
  {
    "sourceId": "n1-173",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "How can you lock the Preview window in place?",
      "options": [
        "Clicking the Auto-hide button (pin).",
        "By enabling Track Changes.",
        "By locking the segment in the Editor.",
        "By saving a new target file."
      ]
    },
    "es": {
      "prompt": "¿Cómo puedes mantener fija la ventana «Preview»?",
      "options": [
        "Pulsando la chincheta del botón «Auto-hide».",
        "Activando el control de cambios.",
        "Bloqueando el segmento en el Editor.",
        "Guardando un archivo de destino nuevo."
      ]
    }
  },
  {
    "sourceId": "n1-174",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Which button restores the windows that have been closed (e.g., the Preview tab)?",
      "options": [
        "Reset Window Layout (View tab).",
        "Show Markup in Review.",
        "Add Files in Projects.",
        "Clear Formatting in Home."
      ]
    },
    "es": {
      "prompt": "¿Qué botón restaura ventanas cerradas, como «Preview»?",
      "options": [
        "«Reset Window Layout», en «View».",
        "«Show Markup», en «Review».",
        "«Add Files», en «Projects».",
        "«Clear Formatting», en «Home»."
      ]
    }
  },
  {
    "sourceId": "n1-175",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What does the Copy Source to Target button do?",
      "options": [
        "It copies the entire content of the source segment, including formatting and tags, into the target cell.",
        "It copies only tags without replacing target text.",
        "It saves the source text to the memory as an approved term.",
        "It copies the entire source file to the final folder."
      ]
    },
    "es": {
      "prompt": "¿Qué hace «Copy Source to Target»?",
      "options": [
        "Copia todo el contenido del segmento de origen al destino, incluido el formato y las etiquetas.",
        "Copia solo las etiquetas, sin sustituir el texto del destino.",
        "Guarda en la memoria el texto original como término aprobado.",
        "Copia el archivo de origen íntegro a la carpeta final."
      ]
    }
  },
  {
    "sourceId": "n1-176",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What is the keyboard shortcut for Copy Source to Target?",
      "options": [
        "Ctrl+Ins.",
        "Ctrl+T.",
        "Ctrl+S.",
        "Ctrl+Enter."
      ]
    },
    "es": {
      "prompt": "¿Qué atajo ejecuta «Copy Source to Target»?",
      "options": [
        "Ctrl+Insert.",
        "Ctrl+T.",
        "Ctrl+S.",
        "Ctrl+Intro."
      ]
    }
  },
  {
    "sourceId": "n1-177",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What happens to the content of the target cell when you copy the source to the target?",
      "options": [
        "It is overwritten, even if the segment is confirmed.",
        "The source is appended to the existing text.",
        "Only confirmed target text is retained.",
        "It is stored as a review comment."
      ]
    },
    "es": {
      "prompt": "¿Qué pasa con el contenido de destino al copiar el origen?",
      "options": [
        "Se sustituye incluso si el segmento ya está confirmado.",
        "Se conserva y se adjunta el origen al final.",
        "Se mantiene solo el texto de la versión confirmada.",
        "Se almacena en un comentario de revisión."
      ]
    }
  },
  {
    "sourceId": "n1-178",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What does the AT symbol mean?",
      "options": [
        "Automated Translation.",
        "Alignment Tag.",
        "Approved Term.",
        "Analysis Task."
      ]
    },
    "es": {
      "prompt": "¿Qué significa el indicador «AT»?",
      "options": [
        "Automated Translation (traducción automática).",
        "Alignment Tag (etiqueta de alineación).",
        "Approved Term (término aprobado).",
        "Analysis Task (tarea de análisis)."
      ]
    }
  },
  {
    "sourceId": "n1-179",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Which segments does Trados Studio translate automatically in the sample document?",
      "options": [
        "Segments that contain only hyperlink addresses.",
        "Segments containing an empty table cell.",
        "Segments including a footnote.",
        "All segments marked as Draft."
      ]
    },
    "es": {
      "prompt": "¿Qué segmentos traduce Studio automáticamente en el documento de ejemplo?",
      "options": [
        "Los que solo contienen direcciones de hipervínculos.",
        "Los que contienen una celda de tabla vacía.",
        "Los que incluyen una nota al pie.",
        "Todos los que están marcados como borrador."
      ]
    }
  },
  {
    "sourceId": "n1-180",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Before delivering the translation, what should you check?",
      "options": [
        "That there is a confirmation icon between ALL segment pairs.",
        "That the project contains only one TM.",
        "That all formatting marks have been hidden.",
        "That all bilingual files have been deleted."
      ]
    },
    "es": {
      "prompt": "¿Qué conviene comprobar antes de entregar la traducción?",
      "options": [
        "Que existe un icono de confirmación entre todos los pares de segmentos.",
        "Que el proyecto solo contiene una memoria.",
        "Que se han ocultado todas las marcas de formato.",
        "Que se han eliminado los archivos bilingües."
      ]
    }
  },
  {
    "sourceId": "n1-181",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Which command generates the target file in its original format?",
      "options": [
        "File > Save Target As.",
        "File > Save As.",
        "Review > Export for External Review.",
        "Home > Copy Source to Target."
      ]
    },
    "es": {
      "prompt": "¿Qué comando genera el archivo de destino con su formato original?",
      "options": [
        "File > Save Target As.",
        "File > Save As.",
        "Review > Export for External Review.",
        "Home > Copy Source to Target."
      ]
    }
  },
  {
    "sourceId": "n1-182",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What happens if you leave the suggested file path and name unchanged when saving the target file?",
      "options": [
        "You overwrite the original source file.",
        "A separate copy is always created in the TM folder.",
        "Only the SDLXLIFF file is replaced.",
        "A copy is saved inside the return package."
      ]
    },
    "es": {
      "prompt": "¿Qué sucede si mantienes la ruta y el nombre sugeridos al guardar el archivo de destino?",
      "options": [
        "Se sobrescribe el archivo original.",
        "Se crea siempre una copia separada en la carpeta de memoria.",
        "Se sustituye únicamente el archivo SDLXLIFF.",
        "Se guarda una copia dentro del paquete de retorno."
      ]
    }
  },
  {
    "sourceId": "n1-183",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Where should you make corrections after generating the target file?",
      "options": [
        "In the bilingual file in Trados Studio, NOT directly in MS Word, so that the TM is updated.",
        "Directly in Word in the target file.",
        "In the original file before opening the project.",
        "In the verification report without opening the file."
      ]
    },
    "es": {
      "prompt": "¿Dónde debes hacer las correcciones después de generar el archivo de destino?",
      "options": [
        "En el archivo bilingüe en Trados Studio, para que se actualice la memoria.",
        "Directamente en Word sobre el archivo de destino.",
        "En el archivo original antes de abrir el proyecto.",
        "En el informe de verificación, sin abrir el archivo."
      ]
    }
  },
  {
    "sourceId": "n1-184",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Which command re-generates the corrected target document?",
      "options": [
        "File > Save target.",
        "File > Close.",
        "Review > Track Changes.",
        "Home > Save as Project Template."
      ]
    },
    "es": {
      "prompt": "¿Qué comando vuelve a generar el documento de destino corregido?",
      "options": [
        "File > Save target.",
        "File > Close.",
        "Review > Track Changes.",
        "Home > Save as Project Template."
      ]
    }
  },
  {
    "sourceId": "n1-185",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What are two ways of closing the document?",
      "options": [
        "Pressing Ctrl+F4 or File > Close.",
        "Ctrl+S or File > Save.",
        "Ctrl+T or Apply Translation.",
        "F8 or Verify."
      ]
    },
    "es": {
      "prompt": "¿Cuáles son dos maneras de cerrar el documento?",
      "options": [
        "Ctrl+F4 o File > Close.",
        "Ctrl+S o File > Save.",
        "Ctrl+T o «Apply Translation».",
        "F8 o «Verify»."
      ]
    }
  },
  {
    "sourceId": "n1-186",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "If you are prompted to save changes when closing, which file does the prompt refer to?",
      "options": [
        "The bilingual file (.sdlxliff), NOT the MS Word target file.",
        "The original Word file.",
        "The final target Word file.",
        "The .sdltm translation memory."
      ]
    },
    "es": {
      "prompt": "Si al cerrar se pide guardar los cambios, ¿a qué archivo se refiere?",
      "options": [
        "Al archivo bilingüe .sdlxliff.",
        "Al original de Word.",
        "Al Word final de destino.",
        "A la memoria .sdltm."
      ]
    }
  },
  {
    "sourceId": "n1-187",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Which view do you see after closing the document?",
      "options": [
        "The Files view.",
        "Alignment.",
        "Translation Memories.",
        "Reports."
      ]
    },
    "es": {
      "prompt": "¿Qué vista aparece al cerrar el documento?",
      "options": [
        "Archivos.",
        "Alineación.",
        "Memorias de traducción.",
        "Informes."
      ]
    }
  },
  {
    "sourceId": "n1-188",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What does a progress bar below 100% indicate in the Files view?",
      "options": [
        "That NOT ALL segments have been confirmed.",
        "A termbase has not been loaded.",
        "The template has not been saved.",
        "The TM has reached its size limit."
      ]
    },
    "es": {
      "prompt": "¿Qué indica una barra de progreso inferior al 100 % en Archivos?",
      "options": [
        "Que todavía quedan segmentos sin confirmar.",
        "Que hay una base terminológica sin cargar.",
        "Que no se ha guardado la plantilla.",
        "Que la memoria ha alcanzado su límite de tamaño."
      ]
    }
  },
  {
    "sourceId": "n2-98",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Which window allows you to jump to the first unconfirmed segment?",
      "options": [
        "The Alignment Navigation window (Status > Unconfirmed, then Next).",
        "Translation Results, by selecting the first exact match.",
        "Term Recognition, by filtering approved terms.",
        "Reports, by opening the most recent analysis report."
      ]
    },
    "es": {
      "prompt": "¿Qué ventana permite saltar al primer segmento sin confirmar?",
      "options": [
        "«Alignment Navigation», con Status > Unconfirmed y después Next.",
        "«Translation Results», eligiendo la primera coincidencia exacta.",
        "«Term Recognition», filtrando términos aprobados.",
        "«Reports», abriendo el último informe de análisis."
      ]
    }
  },
  {
    "sourceId": "n2-99",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Where is the Alignment Navigation tab located?",
      "options": [
        "On the right-hand side of the application window.",
        "On the left, below Projects.",
        "In the status bar at the bottom.",
        "Inside the quick-access ribbon."
      ]
    },
    "es": {
      "prompt": "¿Dónde está la pestaña «Alignment Navigation»?",
      "options": [
        "En el lado derecho de la ventana de la aplicación.",
        "En el lado izquierdo, debajo de Proyectos.",
        "En la barra de estado inferior.",
        "Dentro de la cinta de acceso rápido."
      ]
    }
  },
  {
    "sourceId": "n2-100",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Which ribbon command removes the line between an incorrectly connected source segment and target segment?",
      "options": [
        "Disconnect.",
        "Connect.",
        "Insert After.",
        "Confirm."
      ]
    },
    "es": {
      "prompt": "¿Qué comando de la cinta quita la línea entre dos segmentos mal vinculados?",
      "options": [
        "«Disconnect».",
        "«Connect».",
        "«Insert After».",
        "«Confirm»."
      ]
    }
  },
  {
    "sourceId": "n2-101",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Which ribbon command draws a line between two selected segments?",
      "options": [
        "Connect.",
        "Disconnect.",
        "Remove From List.",
        "Verify."
      ]
    },
    "es": {
      "prompt": "¿Qué comando de la cinta enlaza dos segmentos seleccionados?",
      "options": [
        "«Connect».",
        "«Disconnect».",
        "«Remove From List».",
        "«Verify»."
      ]
    }
  },
  {
    "sourceId": "n2-102",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How do you select a source segment and a target segment at the same time?",
      "options": [
        "By clicking their segment ID numbers (clicking inside the segments will NOT select them both).",
        "By clicking inside both segments.",
        "By confirming the source segment first.",
        "By selecting Copy Source to Target."
      ]
    },
    "es": {
      "prompt": "¿Cómo seleccionas al mismo tiempo un segmento de origen y uno de destino?",
      "options": [
        "Haciendo clic en sus números de identificación.",
        "Haciendo clic dentro de ambos segmentos.",
        "Confirmando primero el segmento de origen.",
        "Eligiendo «Copy Source to Target»."
      ]
    }
  },
  {
    "sourceId": "n2-104",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Let us assume that a source segment has no target-language equivalent. How can you give it one?",
      "options": [
        "By right-clicking a target segment, selecting Insert After, entering the translation in the new empty row, and connecting it with the source segment.",
        "Use Disconnect on the source, run Quick Import and retrieve an exact match.",
        "Confirm the source and use Copy Source to Target from the alignment report.",
        "Open the QA report, add a target comment and update the termbase."
      ]
    },
    "es": {
      "prompt": "Si un segmento de origen carece de equivalente, ¿cómo puedes añadirlo?",
      "options": [
        "Haz clic con el botón derecho en un destino, usa «Insert After», escribe la traducción en la fila nueva y conéctala al original.",
        "Usa «Disconnect» en el original, ejecuta «Quick Import» y recupera una coincidencia exacta.",
        "Confirma el segmento de origen y usa «Copy Source to Target» desde el informe de alineación.",
        "Abre el informe de calidad, añade un comentario en destino y actualiza la base terminológica."
      ]
    }
  },
  {
    "sourceId": "n2-105",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Which ribbon command allows you to import the alignment result into the TM?",
      "options": [
        "Import into Translation Memory.",
        "Save Target As.",
        "Export for External Review.",
        "Analyze Files."
      ]
    },
    "es": {
      "prompt": "¿Qué comando de la cinta importa el resultado de la alineación a una memoria?",
      "options": [
        "«Import into Translation Memory».",
        "«Save Target As».",
        "«Export for External Review».",
        "«Analyze Files»."
      ]
    }
  },
  {
    "sourceId": "n2-106",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What are the two import options?",
      "options": [
        " Quick Import. Advanced Import.",
        "File-based Resources and Cloud-based Resources.",
        "Open for Translation and Open for Review.",
        "Verify and Finalize."
      ]
    },
    "es": {
      "prompt": "¿Cuáles son las dos opciones para importar una alineación?",
      "options": [
        "«Quick Import» y «Advanced Import».",
        "«File-based Resources» y «Cloud-based Resources».",
        "«Open for Translation» y «Open for Review».",
        "«Verify» y «Finalize»."
      ]
    }
  },
  {
    "sourceId": "n2-107",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What happens when you choose Quick Import?",
      "options": [
        "ALL the aligned segment pairs are instantly imported into the TM.",
        "Pairs are listed in a report but not imported yet.",
        "Pairs are sent to a termbase for validation.",
        "A wizard opens to assign each field before import."
      ]
    },
    "es": {
      "prompt": "¿Qué pasa al elegir «Quick Import»?",
      "options": [
        "Todos los pares alineados se importan de inmediato a la memoria.",
        "Solo se muestran en el informe y quedan pendientes de importación.",
        "Los pares pasan a una base terminológica para validación.",
        "Se abre un asistente para asignar campo por campo antes de importar."
      ]
    }
  },
  {
    "sourceId": "n2-108",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Which wizard opens when you choose Advanced Import?",
      "options": [
        "The Translation Memory Import wizard.",
        "The Project Package wizard.",
        "The Project Verification wizard.",
        "The New Termbase wizard."
      ]
    },
    "es": {
      "prompt": "¿Qué asistente se abre al elegir «Advanced Import»?",
      "options": [
        "El asistente de importación de memorias de traducción.",
        "El asistente de creación de paquetes.",
        "El asistente de verificación del proyecto.",
        "El asistente de creación de bases terminológicas."
      ]
    }
  },
  {
    "sourceId": "n2-109",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What is probably the most important option on the Alignment and TM options page?",
      "options": [
        "The option to apply field values (meta-information) to each segment pair that is imported.",
        "Select another NMT provider for each segment.",
        "Create a return package with pending pairs.",
        "Apply native preview to the aligned files."
      ]
    },
    "es": {
      "prompt": "¿Qué opción destaca en la página de opciones de alineación y memoria?",
      "options": [
        "Aplicar valores de campo a cada par de segmentos que se importa.",
        "Seleccionar otro proveedor neuronal para cada segmento.",
        "Crear un paquete de retorno con los pares pendientes.",
        "Aplicar la vista previa nativa a los archivos alineados."
      ]
    }
  },
  {
    "sourceId": "n2-110",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "In which window can you enter the value for a TM field during the import?",
      "options": [
        "In the Field Values window (opened by clicking Edit).",
        "In Translation Results, with Apply Translation.",
        "In Term Recognition, with Add New Term.",
        "In Alignment Navigation, with Next."
      ]
    },
    "es": {
      "prompt": "¿En qué ventana puedes escribir el valor de un campo durante la importación?",
      "options": [
        "En «Field Values», que se abre con «Edit».",
        "En «Translation Results», con «Apply Translation».",
        "En «Term Recognition», con «Add New Term».",
        "En «Alignment Navigation», con «Next»."
      ]
    }
  },
  {
    "sourceId": "n2-112",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What does the alignment metadata include?",
      "options": [
        "Information such as the quality value of each segment pair.",
        "The complete Word review history.",
        "The NMT provider credentials.",
        "All glossaries attached to the project."
      ]
    },
    "es": {
      "prompt": "¿Qué incluyen los metadatos de alineación?",
      "options": [
        "Datos como el valor de calidad de cada par de segmentos.",
        "El historial completo de revisión de Word.",
        "Las credenciales del proveedor neuronal.",
        "Todos los glosarios adjuntos al proyecto."
      ]
    }
  },
  {
    "sourceId": "n2-113",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What can alignment metadata be used for?",
      "options": [
        "For example, to filter the segments when you view the TM content in the Translation Memories view.",
        "To install the native application without downloading it.",
        "To clear tracked changes in a target file.",
        "To assign recipients to a project package."
      ]
    },
    "es": {
      "prompt": "¿Para qué sirven los metadatos de alineación?",
      "options": [
        "Por ejemplo, para filtrar los segmentos en la vista Memorias de traducción.",
        "Para instalar la aplicación nativa sin descargarla.",
        "Para borrar los cambios de revisión en un archivo final.",
        "Para asignar destinatarios a un paquete de proyecto."
      ]
    }
  },
  {
    "sourceId": "n2-114",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What message appears when the import finishes?",
      "options": [
        "A message box confirming the number of imported segment pairs.",
        "A warning showing the project due date.",
        "A summary of forbidden termbase entries.",
        "A request to save the final target document."
      ]
    },
    "es": {
      "prompt": "¿Qué mensaje aparece cuando termina la importación?",
      "options": [
        "Un cuadro que confirma cuántos pares se importaron.",
        "Una advertencia con la fecha de entrega del proyecto.",
        "Un resumen de los términos prohibidos de la base.",
        "Una solicitud de guardar el documento de destino final."
      ]
    }
  },
  {
    "sourceId": "n2-115",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "In which view can you see the content of a TM?",
      "options": [
        "In the Translation Memories view.",
        "In Files.",
        "In Reports.",
        "In Projects."
      ]
    },
    "es": {
      "prompt": "¿En qué vista puedes consultar el contenido de una memoria?",
      "options": [
        "En Memorias de traducción.",
        "En Archivos.",
        "En Informes.",
        "En Proyectos."
      ]
    }
  },
  {
    "sourceId": "n2-116",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How do you open a TM in the Translation Memories view?",
      "options": [
        "By clicking Open in the ribbon and selecting the TM.",
        "Click Save Target As and select the TM.",
        "Click Open Alignment and select the SDLXLIFF.",
        "Click Apply Translation on a match."
      ]
    },
    "es": {
      "prompt": "¿Cómo abres una memoria en la vista Memorias de traducción?",
      "options": [
        "Pulsas «Open» en la cinta y seleccionas la memoria.",
        "Pulsas «Save Target As» y seleccionas la memoria.",
        "Pulsas «Open Alignment» y eliges el SDLXLIFF.",
        "Pulsas «Apply Translation» sobre una coincidencia."
      ]
    }
  },
  {
    "sourceId": "n2-117",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How is the TM content displayed?",
      "options": [
        "In a side-by-side view, with the field values (e.g., Project) in a column on the right.",
        "In a single column, with field values at the end of the file.",
        "In a PDF report, with a different file for each language.",
        "As a tree with projects as the main folders."
      ]
    },
    "es": {
      "prompt": "¿Cómo ves los datos de la memoria?",
      "options": [
        "Origen y destino en paralelo, con los valores de campo en una columna a la derecha.",
        "En una columna única, con los valores al final del archivo.",
        "En un informe PDF, con un archivo distinto por idioma.",
        "En forma de árbol con proyectos como carpetas principales."
      ]
    }
  },
  {
    "sourceId": "n2-118",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How can you remove a TM from the Translation Memories view when you no longer need to display it?",
      "options": [
        "By right-clicking the TM name in the navigation pane and selecting Remove From List.",
        "Select Delete in the target files menu.",
        "Disconnect all its units from Alignment.",
        "Apply Clear Formatting in Editor and close Trados."
      ]
    },
    "es": {
      "prompt": "¿Cómo retiras de la vista una memoria que ya no necesitas consultar?",
      "options": [
        "Haz clic con el botón derecho en la memoria del panel de navegación y selecciona «Remove From List».",
        "Selecciona «Delete» en el menú de archivos de destino.",
        "Desconecta todas sus unidades desde Alineación.",
        "Aplica «Clear Formatting» en el Editor y cierra Trados."
      ]
    }
  },
  {
    "sourceId": "n2-119",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Let us assume that you translate a document with a TM created from an alignment and you get a 99% match for a segment that is identical. Why is it NOT a 100% match?",
      "options": [
        "Because an alignment penalty of 1% has been applied.",
        "The NMT provider deducted one confidence point.",
        "The spell checker found an unknown word.",
        "An unverified terminology entry was found."
      ]
    },
    "es": {
      "prompt": "Con una memoria de alineación, ¿por qué un segmento idéntico aparece como coincidencia del 99 %?",
      "options": [
        "Porque se ha aplicado una penalización de alineación del 1 %.",
        "Porque el proveedor neuronal le restó un punto de confianza.",
        "Porque el corrector encontró una palabra fuera del diccionario.",
        "Porque hay una entrada de base terminológica sin verificar."
      ]
    }
  },
  {
    "sourceId": "n2-121",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What is the purpose of the alignment penalty?",
      "options": [
        "To alert the user that the suggestion comes from an alignment and might NOT be 100% reliable (e.g., because of a missed misalignment).",
        "To lock segments that were aligned manually.",
        "To prevent the Editor from retrieving context matches.",
        "To normalise every pair’s confidence score to 100."
      ]
    },
    "es": {
      "prompt": "¿Para qué se aplica la penalización de alineación?",
      "options": [
        "Para avisar de que la propuesta viene de una alineación y podría no ser plenamente fiable.",
        "Para bloquear los segmentos que se alinearon a mano.",
        "Para impedir que el Editor recupere coincidencias de contexto.",
        "Para normalizar la puntuación de confianza de todos los pares a 100."
      ]
    }
  },
  {
    "sourceId": "n2-122",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How can you see that an alignment penalty has been applied to a match?",
      "options": [
        "By moving the mouse pointer over the icon below the match value in the Translation Results window.",
        "By clicking Verify and opening the spelling report.",
        "By checking the name of the active termbase.",
        "By checking the native file’s modification date."
      ]
    },
    "es": {
      "prompt": "¿Cómo puedes ver si se aplicó una penalización de alineación?",
      "options": [
        "Acercando el puntero al icono bajo el porcentaje en «Translation Results».",
        "Pulsando «Verify» y abriendo el informe ortográfico.",
        "Consultando el nombre de la base terminológica activa.",
        "Viendo la fecha de modificación del archivo nativo."
      ]
    }
  },
  {
    "sourceId": "n2-123",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What happens once an aligned unit has been confirmed during translation?",
      "options": [
        "It will be offered as a 100% or CM match the next time the same segment comes up.",
        "The unit is deleted from the TM and displayed as an NMT suggestion.",
        "The penalty is applied twice the next time it appears.",
        "The unit moves to the termbase as a forbidden term."
      ]
    },
    "es": {
      "prompt": "¿Qué pasa tras confirmar al traducir una unidad procedente de una alineación?",
      "options": [
        "La próxima vez que aparezca el segmento podrá ofrecerse como coincidencia del 100 % o de contexto.",
        "La unidad se eliminará de la memoria y aparecerá como sugerencia neuronal.",
        "La penalización volverá a aplicarse dos veces al recuperar la unidad.",
        "La unidad se trasladará a la base como término prohibido."
      ]
    }
  },
  {
    "sourceId": "n2-124",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How can you disable the alignment penalty?",
      "options": [
        "By setting the Alignment penalty value to 0 in Project Settings > Translation Memory and Automated Translation > Penalties.",
        "Set the minimum search threshold to 0.",
        "Clear Track Changes on the Review tab.",
        "Disable Add alignment metadata in Editor."
      ]
    },
    "es": {
      "prompt": "¿Cómo desactivas la penalización de alineación?",
      "options": [
        "Ajusta «Alignment penalty» a 0 en Project Settings > Translation Memory and Automated Translation > Penalties.",
        "Ajusta a 0 el umbral mínimo en la configuración de búsqueda.",
        "Desmarca «Track Changes» en la pestaña Review.",
        "Desactiva «Add alignment metadata» en el Editor."
      ]
    }
  },
  {
    "sourceId": "n2-125",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Where are the TM field values (e.g., Project) displayed during translation?",
      "options": [
        "In the Translation Results window, next to the target segment.",
        "In Reports, next to the due date.",
        "In Term Recognition, next to the terminology entry.",
        "In the file-type configuration menu."
      ]
    },
    "es": {
      "prompt": "¿Dónde ves los valores de campo de la memoria durante la traducción?",
      "options": [
        "En «Translation Results», junto al segmento de destino.",
        "En la vista Informes, junto a la fecha de entrega.",
        "En «Term Recognition», junto a la ficha del término.",
        "En el menú de configuración de tipos de archivo."
      ]
    }
  },
  {
    "sourceId": "n2-126",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Why can the field values in the Translation Results window be useful during translation?",
      "options": [
        "Because they show the origin of the segments.",
        "They indicate whether a Word file can be generated.",
        "They determine the colour of spelling errors.",
        "They change the status of terminology entries."
      ]
    },
    "es": {
      "prompt": "¿Por qué resultan útiles los valores de campo que muestra «Translation Results»?",
      "options": [
        "Porque indican la procedencia de los segmentos.",
        "Porque señalan si el archivo puede generarse en Word.",
        "Porque determinan el color de los errores ortográficos.",
        "Porque cambian el estado de las fichas terminológicas."
      ]
    }
  },
  {
    "sourceId": "n2-127",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Apart from spell checking and tag verification, what kind of issues can Trados Studio help you check?",
      "options": [
        " Redundant spaces. Wrong punctuation. Repeated words. Failure to use translations from the termbase. Usage of potentially forbidden terms.",
        "Licence incompatibilities, network permissions and installation paths.",
        "NMT connectivity, disk space and version changes.",
        "Installer size, package status and certificate date."
      ]
    },
    "es": {
      "prompt": "Además de ortografía y etiquetas, ¿qué problemas puede comprobar Trados?",
      "options": [
        "Espacios sobrantes, puntuación incorrecta, repeticiones y uso inadecuado de terminología.",
        "Incompatibilidades de licencia, permisos de red y rutas de instalación.",
        "Conexión al proveedor neuronal, espacio de disco y cambios de versión.",
        "Tamaño del instalador, estado de los paquetes y fecha del certificado."
      ]
    }
  },
  {
    "sourceId": "n2-128",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "In which two ways can verification happen?",
      "options": [
        " In real time during translation, when a segment is confirmed. In batch mode, on the whole document or on several files of a project, typically after translation.",
        "In concordance during translation or when saving the TM.",
        "In native preview or when exporting a template.",
        "In Alignment when connecting pairs or in Reports when opening a package."
      ]
    },
    "es": {
      "prompt": "¿De qué dos maneras puede ejecutarse la verificación?",
      "options": [
        "En tiempo real al confirmar un segmento o por lotes en uno o varios archivos.",
        "En modo de concordancia durante la traducción o al guardar la memoria.",
        "En la vista previa nativa o al exportar una plantilla.",
        "En Alineación al conectar un par o en Informes al abrir un paquete."
      ]
    }
  },
  {
    "sourceId": "n1-189",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "When do people usually create a project?",
      "options": [
        "When they need to process more than one file as part of the same task.",
        "When confirming one segment.",
        "When connecting an alignment pair.",
        "When adding a term to the dictionary."
      ]
    },
    "es": {
      "prompt": "¿Cuándo se suele crear un proyecto?",
      "options": [
        "Cuando hay que procesar varios archivos en el mismo encargo.",
        "Cuando se confirma un solo segmento.",
        "Cuando se conecta un par alineado.",
        "Cuando se añade un término al diccionario."
      ]
    }
  },
  {
    "sourceId": "n1-190",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "After selecting a file in the Welcome view, how do you create a local project?",
      "options": [
        "Clicking Create new project and selecting Create local project.",
        "With Create new project > Create cloud project.",
        "With Translate as single document.",
        "With Open Project Package."
      ]
    },
    "es": {
      "prompt": "Tras seleccionar un archivo en Bienvenida, ¿cómo creas un proyecto local?",
      "options": [
        "Con Create new project > Create local project.",
        "Con Create new project > Create cloud project.",
        "Con «Translate as single document».",
        "Con «Open Project Package»."
      ]
    }
  },
  {
    "sourceId": "n1-191",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What is the difference between a local project and a Cloud project?",
      "options": [
        "In a local project, the files are stored and processed on your hard disk or a network drive; in a Cloud project, they are uploaded to the Cloud.",
        "A local project only supports Word and a cloud project only PDF.",
        "A local project uses NMT and a cloud project uses only TMs.",
        "A local project requires one file and a cloud project requires multiple files."
      ]
    },
    "es": {
      "prompt": "¿Qué distingue un proyecto local de uno en la nube?",
      "options": [
        "El proyecto local se guarda y procesa en el disco o la red. Los archivos del proyecto en la nube se cargan en ella.",
        "El proyecto local solo admite Word y el de la nube solo PDF.",
        "El proyecto local usa NMT y el de la nube solo memorias.",
        "El proyecto local obliga a traducir un archivo y el de la nube obliga a traducir varios."
      ]
    }
  },
  {
    "sourceId": "n1-192",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What do we call the element at the top of the wizard that shows its steps?",
      "options": [
        "The metro map.",
        "Status bar.",
        "Projects view.",
        "Concordance pane."
      ]
    },
    "es": {
      "prompt": "¿Cómo se llama el elemento superior que muestra los pasos del asistente?",
      "options": [
        "Mapa de metro.",
        "Barra de estado.",
        "Vista de proyectos.",
        "Panel de concordancias."
      ]
    }
  },
  {
    "sourceId": "n1-193",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "How can you move forward and backward in the wizard?",
      "options": [
        "Clicking the 'stations' of the metro map.",
        "By changing segment status.",
        "By pressing Verify in the ribbon.",
        "By alternating matches with Ctrl+1."
      ]
    },
    "es": {
      "prompt": "¿Cómo puedes avanzar o retroceder en el asistente?",
      "options": [
        "Haciendo clic en las estaciones del mapa de metro.",
        "Cambiando el estado de los segmentos.",
        "Pulsando «Verify» en la cinta.",
        "Alternando coincidencias con Ctrl+1."
      ]
    }
  },
  {
    "sourceId": "n1-194",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Which 'metro station' is NOT shown in the Freelance Edition?",
      "options": [
        "PerfectMatch.",
        "Project Files.",
        "Language Pairs.",
        "Translation Resources."
      ]
    },
    "es": {
      "prompt": "¿Qué estación no aparece en la edición Freelance?",
      "options": [
        "PerfectMatch.",
        "Archivos del proyecto.",
        "Combinaciones de idiomas.",
        "Recursos de traducción."
      ]
    }
  },
  {
    "sourceId": "n1-195",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Which names does Trados Studio assign to projects by default?",
      "options": [
        "Project 1, Project 2, etc. (it is advisable to enter a more descriptive name).",
        "The customer name and delivery date.",
        "The TM name and its language pair.",
        "The MT provider name."
      ]
    },
    "es": {
      "prompt": "¿Qué nombres asigna Studio a los proyectos de forma predeterminada?",
      "options": [
        "«Project 1», «Project 2», etc. Conviene introducir un nombre descriptivo.",
        "El nombre del cliente y el plazo de entrega.",
        "El nombre de la memoria y su combinación de idiomas.",
        "El nombre del proveedor de traducción automática."
      ]
    }
  },
  {
    "sourceId": "n1-196",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Where are project files stored by default?",
      "options": [
        "In C:\\Users\\UserName\\Documents\\Studio [version]\\Projects, in a sub-folder with the same name as the project.",
        "In Translation Memories, in one SDLTM per project.",
        "In Termbases, in a folder named after the source language.",
        "Beside the project template, named after the TM."
      ]
    },
    "es": {
      "prompt": "¿Dónde se guardan por defecto los archivos de proyecto?",
      "options": [
        "En una subcarpeta con el nombre del proyecto dentro de Documents\\Studio [version]\\Projects.",
        "En la carpeta Translation Memories, en un archivo SDLTM por proyecto.",
        "En la carpeta Termbases, en una carpeta por idioma fuente.",
        "En la misma carpeta que la plantilla, con el nombre de la memoria."
      ]
    }
  },
  {
    "sourceId": "n1-197",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "How can you prevent Trados Studio from creating the project-specific sub-folder?",
      "options": [
        "Unchecking the Autofill box next to Location Path.",
        "By clearing Update on the TM.",
        "By turning off Track Changes.",
        "By removing the language pair."
      ]
    },
    "es": {
      "prompt": "¿Cómo evitas que Studio cree una subcarpeta propia para el proyecto?",
      "options": [
        "Desmarcando «Autofill» junto a «Location Path».",
        "Desmarcando «Update» en la memoria.",
        "Desactivando «Track Changes».",
        "Quitando la combinación de idiomas."
      ]
    }
  },
  {
    "sourceId": "n1-199",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Where can you change the default language pair?",
      "options": [
        "In File > Options > Editor > Languages.",
        "In File > Options > Editor > Spelling.",
        "In Project Settings > Verification > QA Checker.",
        "In File > Options > AutoSuggest."
      ]
    },
    "es": {
      "prompt": "¿Dónde modificas la combinación de idiomas predeterminada?",
      "options": [
        "En File > Options > Editor > Languages.",
        "En File > Options > Editor > Spelling.",
        "En Project Settings > Verification > QA Checker.",
        "En File > Options > AutoSuggest."
      ]
    }
  },
  {
    "sourceId": "n1-200",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "How can you quickly select a target language in the language list?",
      "options": [
        "Entering the language code (e.g., es-es for Spanish).",
        "By typing the TM name.",
        "By pressing Verify in the ribbon.",
        "By opening Reports."
      ]
    },
    "es": {
      "prompt": "¿Cómo seleccionas rápidamente un idioma de destino en la lista?",
      "options": [
        "Escribiendo su código, como es-es para español.",
        "Escribiendo el nombre de la memoria.",
        "Pulsando «Verify» en la cinta.",
        "Abriendo la vista Informes."
      ]
    }
  },
  {
    "sourceId": "n1-201",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Where do the languages that you have already selected appear in the list?",
      "options": [
        "At the top of the list.",
        "At the bottom of the list.",
        "In Reports.",
        "Next to the termbases."
      ]
    },
    "es": {
      "prompt": "¿Dónde aparecen los idiomas que ya seleccionaste?",
      "options": [
        "Al principio de la lista.",
        "Al final de la lista.",
        "En la vista Informes.",
        "Junto a las bases terminológicas."
      ]
    }
  },
  {
    "sourceId": "n1-202",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "How many target languages can a project contain in each edition?",
      "options": [
        " Freelance Edition: up to three. Professional Edition: an unlimited number.",
        "One in Freelance and three in Professional.",
        "Unlimited in both editions.",
        "Three in both editions."
      ]
    },
    "es": {
      "prompt": "¿Cuántos idiomas de destino admite un proyecto en cada edición?",
      "options": [
        "Hasta tres en Freelance y un número ilimitado en Professional.",
        "Uno en Freelance y tres en Professional.",
        "Ilimitados en ambas ediciones.",
        "Tres en ambas ediciones."
      ]
    }
  },
  {
    "sourceId": "n1-204",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "In most situations, which three things is it enough to select in the wizard?",
      "options": [
        " The translatable file(s). The language pair(s). The TM(s).",
        "Return packages, QA reports and review profiles.",
        "NMT provider, termbase and native preview.",
        "TM filters, spelling dictionary and verification warnings."
      ]
    },
    "es": {
      "prompt": "¿Qué tres elementos suele bastar con seleccionar en el asistente?",
      "options": [
        "Archivos traducibles, combinaciones de idiomas y memorias.",
        "Paquetes de retorno, informes de calidad y perfiles de revisión.",
        "Proveedor neuronal, base terminológica y vista previa nativa.",
        "Filtros de memoria, diccionario ortográfico y avisos de verificación."
      ]
    }
  },
  {
    "sourceId": "n1-205",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What are the three things that Trados Studio does when it prepares the project?",
      "options": [
        " It converts the translatable files into SDL XLIFF. It pre-translates the exact matches found in the TM. It analyses the files.",
        "It generates the target files, closes the TMs and sends packages.",
        "It aligns the documents, approves terms and migrates the TM.",
        "It extracts terminology entries, confirms all segments and exports Word."
      ]
    },
    "es": {
      "prompt": "¿Qué tres operaciones realiza Studio al preparar un proyecto?",
      "options": [
        "Convierte a SDLXLIFF, pretraduce las coincidencias exactas y analiza los archivos.",
        "Genera los archivos finales, cierra las memorias y envía paquetes.",
        "Alinea los documentos, valida los términos y migra la memoria.",
        "Extrae las fichas terminológicas, confirma todos los segmentos y exporta Word."
      ]
    }
  },
  {
    "sourceId": "n1-206",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What is one difference with regard to saving between a project and a single file?",
      "options": [
        "In a project, the files are converted to .sdlxliff from the very beginning, so AutoSave is active immediately.",
        "A project saves over the original without creating SDLXLIFF files.",
        "Single-file translation always creates the target before the bilingual file.",
        "Projects only support auto-save after finalisation."
      ]
    },
    "es": {
      "prompt": "¿En qué se diferencia el guardado en un proyecto y en un archivo individual?",
      "options": [
        "En un proyecto se crean los SDLXLIFF desde el principio y el guardado automático ya está activo.",
        "En un proyecto se guarda sobre el original sin crear SDLXLIFF.",
        "Al traducir un único archivo, siempre se genera el destino antes que el bilingüe.",
        "Los proyectos solo admiten el guardado automático después de finalizar."
      ]
    }
  },
  {
    "sourceId": "n1-207",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What do we call the automatic insertion of exact matches when creating a project?",
      "options": [
        "Pre-translation.",
        "Alignment.",
        "Concordance.",
        "Verification."
      ]
    },
    "es": {
      "prompt": "¿Cómo se llama la inserción automática de coincidencias exactas al crear un proyecto?",
      "options": [
        "Pretraducción.",
        "Alineación.",
        "Concordancia.",
        "Verificación."
      ]
    }
  },
  {
    "sourceId": "n1-209",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What does the file analysis determine?",
      "options": [
        "The number of segments, words and characters, the repetitions and the exact and fuzzy matches found in the TM.",
        "Spelling mistakes, forbidden terms and missing tags.",
        "Recipients, delivery formats and review deadlines.",
        "Licence settings, user lists and active providers."
      ]
    },
    "es": {
      "prompt": "¿Qué determina el análisis de archivos?",
      "options": [
        "Recuentos de segmentos, palabras y caracteres, repeticiones y coincidencias exactas y parciales.",
        "Errores ortográficos, términos prohibidos y etiquetas omitidas.",
        "Destinatarios, formatos de entrega y plazos de revisión.",
        "Ajustes de licencia, listas de usuarios y proveedores activos."
      ]
    }
  },
  {
    "sourceId": "n1-210",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Why is the information of the file analysis important?",
      "options": [
        "For quoting and invoicing.",
        "They help activate the licence.",
        "They reset the Editor layout.",
        "They let you edit the source without opening it."
      ]
    },
    "es": {
      "prompt": "¿Por qué son importantes los datos del análisis de archivos?",
      "options": [
        "Sirven para preparar presupuestos y facturas.",
        "Sirven para activar la licencia.",
        "Permiten restablecer el Editor.",
        "Permiten editar el origen sin abrirlo."
      ]
    }
  },
  {
    "sourceId": "n1-211",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "How can you analyse or pre-translate a single file?",
      "options": [
        "Clicking Batch Tasks and selecting the required task.",
        "In Term Recognition, by adding a term.",
        "In Alignment Navigation, by selecting Next.",
        "In Show Markup, by selecting No Markup."
      ]
    },
    "es": {
      "prompt": "¿Cómo analizas o pretraduces un archivo individual?",
      "options": [
        "En «Batch Tasks», seleccionando la tarea adecuada.",
        "En «Term Recognition», añadiendo un término.",
        "En «Alignment Navigation», pulsando «Next».",
        "En «Show Markup», seleccionando «No Markup»."
      ]
    }
  },
  {
    "sourceId": "n1-212",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Why can it be a good idea to create a project even to translate only one file?",
      "options": [
        "Because analysis and pre-translation are done automatically, which requires fewer clicks.",
        "Exact matches remain unavailable until external review is finished.",
        "Studio turns the TM into a termbase.",
        "A return package is sent automatically."
      ]
    },
    "es": {
      "prompt": "¿Por qué puede convenir crear un proyecto incluso para un solo archivo?",
      "options": [
        "El análisis y la pretraducción se ejecutan automáticamente.",
        "Siempre se omiten las coincidencias parciales durante toda la traducción.",
        "Studio convierte la memoria en una base terminológica.",
        "Se envía un paquete de retorno automáticamente."
      ]
    }
  },
  {
    "sourceId": "n1-213",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Which view does Trados Studio switch to after creating the project?",
      "options": [
        "The Projects view.",
        "To Translation Memories.",
        "To Alignment.",
        "To Reports."
      ]
    },
    "es": {
      "prompt": "¿A qué vista pasa Studio tras crear el proyecto?",
      "options": [
        "A Proyectos.",
        "A Memorias de traducción.",
        "A Alineación.",
        "A Informes."
      ]
    }
  },
  {
    "sourceId": "n1-214",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Why is a file that you translated as a single document also listed in the Projects view?",
      "options": [
        "Because Trados Studio automatically creates a project 'in the background'.",
        "Saving the target creates a package.",
        "The TM automatically turns the file into a template.",
        "Spell-check registers every file as a project."
      ]
    },
    "es": {
      "prompt": "¿Por qué aparece en Proyectos un archivo traducido como documento individual?",
      "options": [
        "Porque Studio crea un proyecto automáticamente en segundo plano.",
        "Porque guardar el destino crea un paquete.",
        "Porque la memoria convierte el archivo en una plantilla de forma automática.",
        "Porque el corrector registra cada archivo como proyecto."
      ]
    }
  },
  {
    "sourceId": "n1-215",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What does the Confirmation Statistics tab show?",
      "options": [
        "A bar chart with the number of untranslated and translated (pre-translated) words.",
        "A list of forbidden terms by language.",
        "A report of formatting errors by delivery.",
        "A list of alignment links by colour."
      ]
    },
    "es": {
      "prompt": "¿Qué muestra «Confirmation Statistics»?",
      "options": [
        "Un gráfico de barras con las palabras traducidas y sin traducir.",
        "Una lista de términos prohibidos por idioma.",
        "Un informe de errores de formato por entrega.",
        "Una lista de conexiones de alineación por color."
      ]
    }
  },
  {
    "sourceId": "n1-216",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What is the default counting unit in Trados Studio? Why?",
      "options": [
        "Words, as most quotations and invoices are based on the word count.",
        "Characters, because they determine confirmation status.",
        "Segments, because they show warning severity.",
        "Files, because they count termbase entries."
      ]
    },
    "es": {
      "prompt": "¿Cuál es la unidad de recuento predeterminada de Studio y por qué?",
      "options": [
        "Palabras, porque se usan habitualmente para presupuestar y facturar.",
        "Caracteres, porque determinan el estado de confirmación.",
        "Segmentos, porque indican la gravedad de los avisos.",
        "Archivos, porque cuentan las entradas terminológicas."
      ]
    }
  },
  {
    "sourceId": "n1-218",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Why are fuzzy matches included in the Not Translated count?",
      "options": [
        "Because, by default, Trados Studio only pre-translates exact (100%) matches.",
        "Fuzzy matches can only come from alignment.",
        "All TM hits only appear after delivery.",
        "The verifier uses the termbase instead of the TM."
      ]
    },
    "es": {
      "prompt": "¿Por qué cuentan las coincidencias parciales como «Not Translated»?",
      "options": [
        "Porque por defecto solo se pretraducen las coincidencias exactas.",
        "Porque las coincidencias parciales solo se obtienen mediante alineación.",
        "Porque las coincidencias de memoria se muestran únicamente tras la entrega.",
        "Porque el verificador usa la base en lugar de la memoria."
      ]
    }
  },
  {
    "sourceId": "n1-219",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Which tab shows a table with more detailed statistics?",
      "options": [
        "The Analysis Statistics tab.",
        "Confirmation Statistics.",
        "Term Recognition.",
        "Translation Results."
      ]
    },
    "es": {
      "prompt": "¿Qué pestaña muestra estadísticas detalladas en una tabla?",
      "options": [
        "«Analysis Statistics».",
        "«Confirmation Statistics».",
        "«Term Recognition».",
        "«Translation Results»."
      ]
    }
  },
  {
    "sourceId": "n1-220",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "How are fuzzy matches subdivided in the Analysis Statistics?",
      "options": [
        "Into low fuzzy matches (e.g., 50-74%) and high fuzzy matches (e.g., 95-99%).",
        "By provider, into neural and terminology matches.",
        "By severity, into errors and warnings.",
        "By status, into marked and locked matches."
      ]
    },
    "es": {
      "prompt": "¿Cómo se subdividen las coincidencias parciales en «Analysis Statistics»?",
      "options": [
        "Por intervalos de similitud, por ejemplo, 50–74 % y 95–99 %.",
        "Por proveedor, en neurales y terminológicas.",
        "Por gravedad, en errores y advertencias.",
        "Por estado, en marcadas y bloqueadas."
      ]
    }
  },
  {
    "sourceId": "n1-221",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What is a context match (CM)?",
      "options": [
        "An exact match whose preceding segment is also the same as in the document from which the TM match was generated.",
        "A fuzzy match with the same approved terminology.",
        "An NMT suggestion generated with an empty TM.",
        "A confirmed alignment of two source segments to one target."
      ]
    },
    "es": {
      "prompt": "¿Qué es una coincidencia de contexto (CM)?",
      "options": [
        "Una coincidencia exacta cuyo segmento anterior también coincide con el del documento previo.",
        "Una coincidencia parcial con los mismos términos aprobados.",
        "Una sugerencia neuronal generada con una memoria vacía.",
        "Una alineación confirmada de dos segmentos de origen con uno de destino."
      ]
    }
  },
  {
    "sourceId": "n1-222",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Which is more reliable, a context match or a standard 100% match?",
      "options": [
        "A context match.",
        "The standard 100% match.",
        "Both are equally reliable.",
        "It depends on the severity shown by QA Checker."
      ]
    },
    "es": {
      "prompt": "¿Qué es más fiable, una coincidencia de contexto o una coincidencia del 100 % estándar?",
      "options": [
        "La coincidencia de contexto.",
        "La coincidencia estándar del 100 %.",
        "Ambas tienen la misma fiabilidad.",
        "Depende de la gravedad que indique QA Checker."
      ]
    }
  },
  {
    "sourceId": "n2-130",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Which built-in verification plug-ins does Trados Studio come with?",
      "options": [
        " QA Checker 3.0. Terminology Verifier.",
        "PerfectMatch and AutoSuggest.",
        "Glossary Converter and MultiTerm Convert.",
        "QuickPlace and Concordance."
      ]
    },
    "es": {
      "prompt": "¿Qué complementos de verificación incorpora Trados Studio?",
      "options": [
        "QA Checker 3.0 y Terminology Verifier.",
        "PerfectMatch y AutoSuggest.",
        "Glossary Converter y MultiTerm Convert.",
        "QuickPlace y Concordance."
      ]
    }
  },
  {
    "sourceId": "n2-131",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Where can you find additional verifiers?",
      "options": [
        "In the RWS AppStore.",
        "In Translation Memories.",
        "In the AutoSuggest list.",
        "In the Translation Results window."
      ]
    },
    "es": {
      "prompt": "¿Dónde puedes encontrar verificadores adicionales?",
      "options": [
        "En RWS AppStore.",
        "En la vista Memorias de traducción.",
        "En la lista AutoSuggest.",
        "En la ventana «Translation Results»."
      ]
    }
  },
  {
    "sourceId": "n2-132",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What kind of potential problems can QA Checker 3.0 check for?",
      "options": [
        "For example, wrong numbers, punctuation errors and problems with segment length.",
        "Missing cloud paths and expired licences.",
        "Duplicate packages and overdue delivery dates.",
        "Insufficient permissions to install plug-ins."
      ]
    },
    "es": {
      "prompt": "¿Qué problemas puede detectar QA Checker 3.0?",
      "options": [
        "Números incorrectos, errores de puntuación y problemas de longitud de segmentos.",
        "Rutas inexistentes en la nube y licencias caducadas.",
        "Duplicados en los paquetes y plazos de entrega vencidos.",
        "Permisos insuficientes para instalar complementos."
      ]
    }
  },
  {
    "sourceId": "n2-134",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Why is it useful to configure QA Checker before you start translating?",
      "options": [
        "To benefit from the QA checks during translation.",
        "It converts fuzzy matches to exact matches.",
        "It automatically updates previous project TMs.",
        "It sends a return package before opening the file."
      ]
    },
    "es": {
      "prompt": "¿Por qué conviene configurar QA Checker antes de traducir?",
      "options": [
        "Así puedes aprovechar las comprobaciones durante la traducción.",
        "Así conviertes las coincidencias parciales en exactas.",
        "Así Studio actualiza automáticamente las memorias de proyectos anteriores.",
        "Así se envía un paquete de retorno antes de abrir el archivo."
      ]
    }
  },
  {
    "sourceId": "n2-135",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Apart from configuring them during project creation, how can QA settings be reused?",
      "options": [
        "By saving them in a project template or exporting them to a separate QA settings file.",
        "By importing them into a termbase or saving them as SDLXLIFF.",
        "By adding them as TM fields or exporting them in a glossary.",
        "By saving them in the native document or its preview."
      ]
    },
    "es": {
      "prompt": "¿Cómo puedes reutilizar los ajustes de verificación?",
      "options": [
        "Guardándolos en una plantilla de proyecto o exportándolos a un archivo de configuración de QA.",
        "Importándolos en una base o guardándolos como SDLXLIFF.",
        "Añadiéndolos como campos de memoria o exportándolos en un glosario.",
        "Guardándolos en el documento nativo o en su vista previa."
      ]
    }
  },
  {
    "sourceId": "n2-136",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "In the Project Settings window, under which node is QA Checker 3.0 located?",
      "options": [
        "Under Verification.",
        "Language Resources.",
        "File Types.",
        "Translation Memory."
      ]
    },
    "es": {
      "prompt": "¿En qué apartado de «Project Settings» está QA Checker 3.0?",
      "options": [
        "«Verification».",
        "«Language Resources».",
        "«File Types».",
        "«Translation Memory»."
      ]
    }
  },
  {
    "sourceId": "n2-137",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Which is the only QA Checker option active by default?",
      "options": [
        "Check for forgotten and empty translations (on the Segments Verification page).",
        "Check for repeated words in target.",
        "Check for multiple spaces.",
        "Check that source and target end in the same punctuation."
      ]
    },
    "es": {
      "prompt": "¿Qué opción de QA Checker está activa por defecto?",
      "options": [
        "«Check for forgotten and empty translations».",
        "«Check for repeated words in target».",
        "«Check for multiple spaces».",
        "«Check that source and target end in the same punctuation»."
      ]
    }
  },
  {
    "sourceId": "n2-138",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What does the option Check for forgotten and empty translations do?",
      "options": [
        "It reports an error if you confirm a segment pair without having entered any translation.",
        "It reports different source and target punctuation.",
        "It flags repeated words in target.",
        "It detects fuzzy matches that have not been adapted."
      ]
    },
    "es": {
      "prompt": "¿Qué comprueba «Check for forgotten and empty translations»?",
      "options": [
        "Informa de un error si confirmas un par cuyo destino está vacío.",
        "Informa de que el origen termina en una puntuación distinta.",
        "Marca la repetición de palabras en el destino.",
        "Detecta las coincidencias parciales que no se han adaptado."
      ]
    }
  },
  {
    "sourceId": "n2-140",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Which option flags segment pairs in which the target text is much longer than the source text?",
      "options": [
        "Longer by (%).",
        "Check for repeated words in target.",
        "Check for multiple spaces.",
        "Check for forgotten and empty translations."
      ]
    },
    "es": {
      "prompt": "¿Qué opción señala destinos mucho más largos que sus segmentos de origen?",
      "options": [
        "«Longer by (%)».",
        "«Check for repeated words in target».",
        "«Check for multiple spaces».",
        "«Check for forgotten and empty translations»."
      ]
    }
  },
  {
    "sourceId": "n2-141",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What is the default value of Longer by (%)?",
      "options": [
        "50 (translations 50% or more longer are reported).",
        "25%.",
        "30%.",
        "100%."
      ]
    },
    "es": {
      "prompt": "¿Qué porcentaje usa por defecto «Longer by (%)»?",
      "options": [
        "50 %.",
        "25 %.",
        "30 %.",
        "100 %."
      ]
    }
  },
  {
    "sourceId": "n2-142",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "On which QA Checker page can you activate the check for repeated words?",
      "options": [
        "On the Inconsistencies page (Check for repeated words in target).",
        "In QA Checker Profile, through Export Settings.",
        "In Term picklist fields, by selecting the field.",
        "In Translation Results, through Apply Translation."
      ]
    },
    "es": {
      "prompt": "¿En qué página de QA Checker activas la comprobación de palabras repetidas?",
      "options": [
        "En «Inconsistencies», mediante «Check for repeated words in target».",
        "En «QA Checker Profile», mediante «Export Settings».",
        "En «Term picklist fields», mediante la selección de campos.",
        "En «Translation Results», mediante «Apply Translation»."
      ]
    }
  },
  {
    "sourceId": "n2-143",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What is next to each verification option?",
      "options": [
        "A dropdown list with the available severity levels.",
        "A field for choosing the NMT engine.",
        "A list of segment confirmation statuses.",
        "A project language selector."
      ]
    },
    "es": {
      "prompt": "¿Qué aparece al lado de cada comprobación?",
      "options": [
        "Una lista desplegable con niveles de gravedad.",
        "Un campo para elegir el motor NMT.",
        "Una lista de estados de confirmación.",
        "Un selector de lenguas del proyecto."
      ]
    }
  },
  {
    "sourceId": "n2-144",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What are the three severity levels, from highest to lowest?",
      "options": [
        " Error (high), red icon. Warning (medium), orange warning triangle. Note (low).",
        "Warning, Error and Note.",
        "Note, Warning and Error.",
        "Signed Off, Translated and Draft."
      ]
    },
    "es": {
      "prompt": "¿Cuáles son los tres niveles de gravedad de mayor a menor?",
      "options": [
        "Error, advertencia y nota.",
        "Advertencia, error y nota.",
        "Nota, advertencia y error.",
        "Validado, traducido y borrador."
      ]
    }
  },
  {
    "sourceId": "n2-145",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Which severity level do repeated words have by default?",
      "options": [
        "Warning.",
        "Error.",
        "Note.",
        "Signed Off."
      ]
    },
    "es": {
      "prompt": "¿Qué gravedad se asigna por defecto a las palabras repetidas?",
      "options": [
        "Advertencia.",
        "Error.",
        "Nota.",
        "Validado."
      ]
    }
  },
  {
    "sourceId": "n2-147",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Who decides whether a verification issue really requires correction and how serious it is?",
      "options": [
        "The user.",
        "The NMT provider.",
        "The alignment algorithm.",
        "The project template."
      ]
    },
    "es": {
      "prompt": "¿Quién decide si hay que corregir un problema de verificación y qué gravedad tiene en su contexto?",
      "options": [
        "La persona usuaria.",
        "El proveedor de NMT.",
        "El algoritmo de alineación.",
        "La plantilla de proyecto."
      ]
    }
  },
  {
    "sourceId": "n2-148",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What does the option Check that source and target end in the same punctuation report?",
      "options": [
        "Segment pairs whose source and target end in different punctuation (e.g., a colon in the source and a full stop in the target).",
        "Segments with double spaces between words.",
        "Segments ending with a formatting tag.",
        "Translations that are longer than their source."
      ]
    },
    "es": {
      "prompt": "¿Qué señala «Check that source and target end in the same punctuation»?",
      "options": [
        "Los segmentos cuyo origen y destino terminan con signos de puntuación distintos.",
        "Los segmentos que contienen dobles espacios entre palabras.",
        "Los segmentos que terminan con una etiqueta de formato.",
        "Las traducciones que superan en longitud al original."
      ]
    }
  },
  {
    "sourceId": "n2-149",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Which option reports the accidental insertion of multiple spaces between words?",
      "options": [
        "Check for multiple spaces.",
        "Check for repeated words in target.",
        "Longer by (%).",
        "Check for forgotten and empty translations."
      ]
    },
    "es": {
      "prompt": "¿Qué opción detecta varios espacios entre palabras?",
      "options": [
        "«Check for multiple spaces».",
        "«Check for repeated words in target».",
        "«Longer by (%)».",
        "«Check for forgotten and empty translations»."
      ]
    }
  },
  {
    "sourceId": "n2-150",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What is the default severity level of Check for multiple spaces? Why?",
      "options": [
        "Note, because this kind of problem is usually only cosmetic.",
        "Error, because it blocks export.",
        "Warning, because the segment is rejected.",
        "Error, because the confirmed translation is lost."
      ]
    },
    "es": {
      "prompt": "¿Qué gravedad se asigna por defecto a los espacios múltiples y por qué?",
      "options": [
        "Nota, porque normalmente es un problema de presentación.",
        "Error, porque bloquea la exportación.",
        "Advertencia, porque el segmento queda rechazado.",
        "Error, porque se pierde la traducción confirmada."
      ]
    }
  },
  {
    "sourceId": "n2-152",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What is a false positive in a QA check?",
      "options": [
        "An issue flagged by Trados Studio although the translation is correct (e.g., a target segment ending in an exclamation mark when the source ends in a full stop).",
        "A genuine problem that the check fails to detect.",
        "An exact match automatically applied by the TM.",
        "A forbidden term that appears in the source."
      ]
    },
    "es": {
      "prompt": "¿Qué es un falso positivo en la verificación?",
      "options": [
        "Un aviso sobre una traducción que en su contexto es correcta.",
        "Un error real que la comprobación no detecta.",
        "Una coincidencia exacta que se aplica automáticamente.",
        "Un término prohibido que aparece en el original."
      ]
    }
  },
  {
    "sourceId": "n2-153",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How does the number of activated verification options affect the risk of false positives?",
      "options": [
        "The more options you activate, the greater the risk of false positives.",
        "Activating more options eliminates spelling false positives.",
        "The number of options only changes warning colours.",
        "Additional checks recategorise errors as notes."
      ]
    },
    "es": {
      "prompt": "¿Cómo influye activar más opciones en los falsos positivos?",
      "options": [
        "Cuantas más opciones activas, mayor es el riesgo de avisos injustificados.",
        "Activar más opciones elimina los falsos positivos de ortografía.",
        "El número de opciones solo cambia el color de los avisos.",
        "Activar más comprobaciones recategoriza los errores como notas."
      ]
    }
  },
  {
    "sourceId": "n2-154",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What does the word list check allow you to do?",
      "options": [
        "Flagging incorrect use of words or strings of words.",
        "To save aligned pairs in a translation memory.",
        "To sort concordance results by date.",
        "To hide tags in the target file."
      ]
    },
    "es": {
      "prompt": "¿Para qué sirve la comprobación mediante lista de palabras?",
      "options": [
        "Para señalar el uso incorrecto de palabras o secuencias de palabras.",
        "Para guardar pares alineados en una memoria.",
        "Para ordenar por fecha los resultados de concordancia.",
        "Para ocultar las etiquetas del archivo de destino."
      ]
    }
  },
  {
    "sourceId": "n2-155",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "In which situations is the word list check useful?",
      "options": [
        " When a style guide stipulates a specific form (e.g., Web-site instead of Website). When the name of an organization, company or product has changed.",
        "When the source uses tags that must be copied into target.",
        "When multiple TMs need to be combined in an engine.",
        "When the number of exact matches needs to be calculated."
      ]
    },
    "es": {
      "prompt": "¿Cuándo resulta útil la comprobación mediante lista de palabras?",
      "options": [
        "Cuando la guía de estilo exige una grafía o cambia el nombre de una organización o producto.",
        "Cuando el original usa etiquetas que deben copiarse a destino.",
        "Cuando se quiere combinar varias memorias en un motor.",
        "Cuando se necesita calcular el número de coincidencias exactas."
      ]
    }
  },
  {
    "sourceId": "n2-156",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How many lines do you need to add to the word list for each incorrect form?",
      "options": [
        "One line for each incorrect/correct word form pair.",
        "Two rows, one per form.",
        "Three rows, one per severity level.",
        "One row for every form in the project combined."
      ]
    },
    "es": {
      "prompt": "¿Cuántas filas necesitas por cada forma incorrecta en la lista de palabras?",
      "options": [
        "Una fila por cada par de forma incorrecta y correcta.",
        "Dos filas, una por forma.",
        "Tres filas, una por cada gravedad.",
        "Una única fila para todas las formas de un proyecto."
      ]
    }
  },
  {
    "sourceId": "n2-157",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "In the word list, under which columns do you enter the forms?",
      "options": [
        "Wrong form and Correct form.",
        "Source File and Target File.",
        "Project and Customer.",
        "Status and Severity."
      ]
    },
    "es": {
      "prompt": "¿En qué columnas se introducen las formas de la lista de palabras?",
      "options": [
        "«Wrong form» y «Correct form».",
        "«Source File» y «Target File».",
        "«Project» y «Customer».",
        "«Status» y «Severity»."
      ]
    }
  },
  {
    "sourceId": "n2-158",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Where can you export the QA settings of a project?",
      "options": [
        "In QA Checker 3.0 > QA Checker Profile, by clicking Export Settings.",
        "Verification > Terminology Verifier > Term picklist fields.",
        "Home > Batch Tasks > Analyze Files.",
        "Translation Memories > Import > Field Values."
      ]
    },
    "es": {
      "prompt": "¿Desde dónde puedes exportar los ajustes de QA del proyecto?",
      "options": [
        "QA Checker 3.0 > QA Checker Profile > Export Settings.",
        "Verification > Terminology Verifier > Term picklist fields.",
        "Home > Batch Tasks > Analyze Files.",
        "Translation Memories > Import > Field Values."
      ]
    }
  },
  {
    "sourceId": "n2-160",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Which two kinds of terminology issues can the Terminology Verifier flag?",
      "options": [
        " Target segments that contain terms that are NOT meant to be used (forbidden terms). Target segments that omit terms that are meant to be used.",
        "Punctuation differences and redundant spaces.",
        "Incorrectly localised numbers and misplaced tags.",
        "Unconfirmed segments and fuzzy matches."
      ]
    },
    "es": {
      "prompt": "¿Qué dos problemas detecta Terminology Verifier?",
      "options": [
        "Términos prohibidos en el destino y omisiones de términos previstos.",
        "Diferencias de puntuación y espacios redundantes.",
        "Números mal localizados y etiquetas desordenadas.",
        "Segmentos sin confirmar y coincidencias parciales."
      ]
    }
  },
  {
    "sourceId": "n2-161",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What does Check for possible non-usage of target terms do?",
      "options": [
        "It flags segments in which you failed to use a term suggested by the termbase.",
        "It flags different punctuation in source and target.",
        "It detects missing exact matches from the TM.",
        "It identifies segments left unconfirmed on closing."
      ]
    },
    "es": {
      "prompt": "¿Qué comprueba «Check for possible non-usage of target terms»?",
      "options": [
        "Señala los segmentos donde no se usó un término sugerido por la base terminológica.",
        "Señala diferencias de puntuación entre original y destino.",
        "Detecta que falta una coincidencia exacta de memoria.",
        "Identifica los segmentos que no se confirmaron al cerrar."
      ]
    }
  },
  {
    "sourceId": "n2-162",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What does Check for terms which may have been set as forbidden do?",
      "options": [
        "It flags instances in which you used a termbase term that has been marked as forbidden.",
        "It checks whether the target is too long.",
        "It detects repeated words missing from the dictionary.",
        "It flags TM units excluded by a filter."
      ]
    },
    "es": {
      "prompt": "¿Qué hace «Check for terms which may have been set as forbidden»?",
      "options": [
        "Detecta el uso de términos de la base marcados como prohibidos.",
        "Comprueba que el destino no sea demasiado largo.",
        "Detecta palabras repetidas que no están en el diccionario.",
        "Marca las unidades de memoria excluidas por un filtro."
      ]
    }
  },
  {
    "sourceId": "n2-163",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "In the Terminology Verifier settings, under which section do you select the field that marks forbidden terms?",
      "options": [
        "Under Term picklist fields.",
        "Segments Verification.",
        "QA Checker Profile.",
        "Field Values."
      ]
    },
    "es": {
      "prompt": "¿En qué sección de Terminology Verifier eliges el campo que marca los términos prohibidos?",
      "options": [
        "«Term picklist fields».",
        "«Segments Verification».",
        "«QA Checker Profile».",
        "«Field Values»."
      ]
    }
  },
  {
    "sourceId": "n2-167",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How does verification during translation help reduce the downstream review effort?",
      "options": [
        "By helping you avoid mistakes while translating.",
        "It signs off segments without checking them.",
        "It applies PerfectMatch throughout the document.",
        "It replaces target with source where warnings are found."
      ]
    },
    "es": {
      "prompt": "¿Cómo reduce la verificación durante la traducción el esfuerzo de revisión posterior?",
      "options": [
        "Permite detectar y evitar errores mientras traduces.",
        "Confirma los segmentos como válidos sin examinarlos.",
        "Aplica PerfectMatch a todo el documento.",
        "Sustituye el destino por el original donde hay advertencias."
      ]
    }
  },
  {
    "sourceId": "n1-223",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What are repetitions?",
      "options": [
        "Segments with NO match in the TM that occur more than once in the document.",
        "Segments already confirmed in another TM.",
        "Context matches that occur only once.",
        "Terms that occur several times in one entry."
      ]
    },
    "es": {
      "prompt": "¿Qué son las repeticiones?",
      "options": [
        "Segmentos sin coincidencia en la memoria que aparecen varias veces en el documento.",
        "Segmentos ya confirmados en otra memoria.",
        "Coincidencias de contexto que solo aparecen una vez.",
        "Términos que aparecen varias veces en una ficha."
      ]
    }
  },
  {
    "sourceId": "n1-224",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Which match type is even more reliable than a context match?",
      "options": [
        "PerfectMatch.",
        "A 95% fuzzy match.",
        "A concordance hit on one term.",
        "An NMT suggestion."
      ]
    },
    "es": {
      "prompt": "¿Qué tipo de coincidencia ofrece mayor fiabilidad que una coincidencia de contexto?",
      "options": [
        "PerfectMatch.",
        "Una coincidencia parcial del 95 %.",
        "Una concordancia de un término.",
        "Una propuesta de NMT."
      ]
    }
  },
  {
    "sourceId": "n1-225",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "How do you open the project file for translation?",
      "options": [
        "Double-clicking the project in the Projects view and then the file in the Files view.",
        "Select the TM in Alignment and choose Open Alignment.",
        "Select the project in Reports and run Verify.",
        "Open Term Recognition and choose a source entry."
      ]
    },
    "es": {
      "prompt": "¿Cómo abres un archivo del proyecto para traducirlo?",
      "options": [
        "Haz doble clic en el proyecto en Proyectos y luego en el archivo en Archivos.",
        "Selecciona la memoria en Alineación y pulsa «Open Alignment».",
        "Selecciona el proyecto en Informes y ejecuta «Verify».",
        "Abre «Term Recognition» y elige una ficha de origen."
      ]
    }
  },
  {
    "sourceId": "n1-228",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "In which ribbon tab is the Display Filter?",
      "options": [
        "The Review tab.",
        "On Home.",
        "On View.",
        "On Help."
      ]
    },
    "es": {
      "prompt": "¿En qué pestaña aparece el filtro de visualización?",
      "options": [
        "En Revisión («Review»).",
        "En Inicio («Home»).",
        "En Ver («View»).",
        "En Ayuda («Help»)."
      ]
    }
  },
  {
    "sourceId": "n1-229",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Which Display Filter option shows only the segments that still require translation?",
      "options": [
        "Not translated.",
        "With messages.",
        "All segments.",
        "Locked."
      ]
    },
    "es": {
      "prompt": "¿Qué filtro muestra solo lo que falta por traducir?",
      "options": [
        "«Not translated».",
        "«With messages».",
        "«All segments».",
        "«Locked»."
      ]
    }
  },
  {
    "sourceId": "n1-230",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "How can you show ALL of the segments again?",
      "options": [
        "Selecting All Segments in the Display Filter.",
        "Select Locked in the display filter.",
        "Close the active TM.",
        "Switch to Alignment."
      ]
    },
    "es": {
      "prompt": "¿Cómo vuelves a mostrar todos los segmentos?",
      "options": [
        "Seleccionando «All Segments» en el filtro de visualización.",
        "Seleccionando «Locked» en el filtro.",
        "Cerrando la memoria activa.",
        "Cambiando a la vista Alineación."
      ]
    }
  },
  {
    "sourceId": "n1-231",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What is a segment fragment?",
      "options": [
        "A previously translated short segment that comes up as part of a longer segment and is suggested by the TM.",
        "A formatting tag inserted during confirmation.",
        "An NMT suggestion saved as a comment.",
        "A forbidden term detected by QA."
      ]
    },
    "es": {
      "prompt": "¿Qué es un fragmento de segmento?",
      "options": [
        "Un segmento corto ya traducido que la memoria propone al encontrarlo dentro de uno más largo.",
        "Una etiqueta de formato que el Editor inserta al confirmar.",
        "Una sugerencia de NMT almacenada como comentario.",
        "Una aparición de un término prohibido detectada por QA."
      ]
    }
  },
  {
    "sourceId": "n1-232",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Which set of features does fragment matching belong to?",
      "options": [
        "upLIFT.",
        "PerfectMatch.",
        "QuickPlace.",
        "QA Checker."
      ]
    },
    "es": {
      "prompt": "¿A qué conjunto de funciones pertenece la búsqueda de fragmentos?",
      "options": [
        "upLIFT.",
        "PerfectMatch.",
        "QuickPlace.",
        "QA Checker."
      ]
    }
  },
  {
    "sourceId": "n1-233",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "How do you insert a segment fragment?",
      "options": [
        "Typing the first letter of the fragment and pressing Enter.",
        "Confirm the segment with Ctrl+Enter.",
        "Generate a preview with Ctrl+Shift+P.",
        "Open Concordance with F3 without selecting a suggestion."
      ]
    },
    "es": {
      "prompt": "¿Cómo insertas una propuesta de fragmento?",
      "options": [
        "Tecleas su primera letra y pulsas Intro.",
        "Confirmas el segmento con Ctrl+Intro.",
        "Generas la vista previa con Ctrl+Mayús+P.",
        "Abres Concordancia con F3, sin seleccionar una propuesta."
      ]
    }
  },
  {
    "sourceId": "n1-235",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What does the concordance search allow you to do?",
      "options": [
        "Looking up ALL of the segments in the TM that contain a particular term or string.",
        "Find forbidden terms in a QA profile.",
        "Find formatting differences between two aligned files.",
        "Find packages with the same due date."
      ]
    },
    "es": {
      "prompt": "¿Qué permite la búsqueda de concordancia?",
      "options": [
        "Buscar los segmentos de la memoria que contienen un término o una cadena determinados.",
        "Buscar los términos prohibidos en el perfil QA.",
        "Identificar las diferencias de formato entre dos archivos alineados.",
        "Buscar paquetes que comparten una fecha de entrega."
      ]
    }
  },
  {
    "sourceId": "n1-236",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What is the keyboard shortcut for the concordance search?",
      "options": [
        "F3.",
        "F8.",
        "Ctrl+T.",
        "Ctrl+Enter."
      ]
    },
    "es": {
      "prompt": "¿Qué atajo ejecuta una búsqueda de concordancia?",
      "options": [
        "F3.",
        "F8.",
        "Ctrl+T.",
        "Ctrl+Intro."
      ]
    }
  },
  {
    "sourceId": "n1-237",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Where are the concordance search results shown?",
      "options": [
        "In the Concordance Search tab of the Translation Results window.",
        "In Term Recognition, under Terminology Verifier.",
        "In Reports, below file analysis.",
        "In Files, inside the package preview."
      ]
    },
    "es": {
      "prompt": "¿Dónde se muestran los resultados de concordancia?",
      "options": [
        "En la pestaña «Concordance Search» de «Translation Results».",
        "En «Term Recognition», dentro del verificador terminológico.",
        "En Informes, debajo del análisis de archivos.",
        "En Archivos, en la vista previa del paquete."
      ]
    }
  },
  {
    "sourceId": "n1-239",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "How can you insert the translation found through the concordance search into your document?",
      "options": [
        "Re-typing it or using copy and paste (Ctrl+C, Ctrl+V).",
        "Regenerate the report with F8.",
        "Create a package with Send package by Email.",
        "Select Confirm from the Reports pane."
      ]
    },
    "es": {
      "prompt": "¿Cómo incorporas a la traducción el texto encontrado por concordancia?",
      "options": [
        "Volviendo a escribirlo o copiándolo y pegándolo con Ctrl+C y Ctrl+V.",
        "Generando de nuevo el informe con F8.",
        "Creando un paquete con «Send package by Email».",
        "Ejecutando «Confirm» desde el panel de informes."
      ]
    }
  },
  {
    "sourceId": "n1-240",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What is the default minimum match value for TM lookups?",
      "options": [
        "70%.",
        "50%.",
        "85%.",
        "100%."
      ]
    },
    "es": {
      "prompt": "¿Cuál es el porcentaje mínimo de coincidencia de memoria predeterminado?",
      "options": [
        "70 %.",
        "50 %.",
        "85 %.",
        "100 %."
      ]
    }
  },
  {
    "sourceId": "n1-241",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Why can very short segments fail to produce a match even if they look very similar?",
      "options": [
        "Because one word can account for more than 30% of the segment.",
        "Verification disables the TM for short segments.",
        "The Editor turns all short words into tags.",
        "Fragment matching only works for 100% matches."
      ]
    },
    "es": {
      "prompt": "¿Por qué pueden quedarse sin coincidencia segmentos muy cortos que parecen similares?",
      "options": [
        "Porque una sola palabra puede representar más del 30 % del segmento.",
        "Porque el verificador desactiva la memoria para los segmentos cortos.",
        "Porque el Editor convierte todas las palabras cortas en etiquetas.",
        "Porque la búsqueda de fragmentos solo funciona con coincidencias del 100 %."
      ]
    }
  },
  {
    "sourceId": "n1-242",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Where can you change the minimum match value?",
      "options": [
        "In Project Settings > Languages > All Languages > Translation Memory and Automated Translation > Search.",
        "In Project Settings > Verification > QA Checker.",
        "In File > Options > Editor > Spelling.",
        "In Project Settings > File Types > Tag Verification."
      ]
    },
    "es": {
      "prompt": "¿Dónde puedes cambiar el porcentaje mínimo de coincidencia?",
      "options": [
        "En Project Settings > Languages > All Languages > Translation Memory and Automated Translation > Search.",
        "En Project Settings > Verification > QA Checker.",
        "En File > Options > Editor > Spelling.",
        "En Project Settings > File Types > Tag Verification."
      ]
    }
  },
  {
    "sourceId": "n1-243",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Which values can the minimum match value take?",
      "options": [
        "Any value from 30 to 100.",
        "Between 0 and 50.",
        "Between 50 and 90.",
        "Between 70 and 99."
      ]
    },
    "es": {
      "prompt": "¿Qué valores admite el umbral mínimo de coincidencia?",
      "options": [
        "Entre 30 y 100.",
        "Entre 0 y 50.",
        "Entre 50 y 90.",
        "Entre 70 y 99."
      ]
    }
  },
  {
    "sourceId": "n1-245",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What are the advantage and the disadvantage of lowering the minimum match value?",
      "options": [
        " Advantage: you get more matches. Disadvantage: it can take more time to manage ALL of the differences in very low matches.",
        "You get fewer matches but target files are saved automatically.",
        "You get more context matches but lose terminology entries.",
        "Review is faster but exact matches are unavailable."
      ]
    },
    "es": {
      "prompt": "¿Qué ventaja y desventaja tiene reducir el porcentaje mínimo de coincidencia?",
      "options": [
        "Obtienes más coincidencias, pero ajustar las de similitud baja puede consumir más tiempo.",
        "Obtienes menos coincidencias, pero se guardan automáticamente los destinos.",
        "Se generan más coincidencias de contexto, pero se pierde la terminología.",
        "Se agiliza la revisión, pero se impide obtener coincidencias exactas."
      ]
    }
  },
  {
    "sourceId": "n1-246",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What are two ways of generating the target file?",
      "options": [
        "File > Save Target As or Shift+F12.",
        "File > Save As or Ctrl+S.",
        "Review > Verify or F8.",
        "Home > Apply Translation or Ctrl+T."
      ]
    },
    "es": {
      "prompt": "¿Cuáles son dos maneras de generar el archivo de destino?",
      "options": [
        "File > Save Target As o Mayús+F12.",
        "File > Save As o Ctrl+S.",
        "Review > Verify o F8.",
        "Home > Apply Translation o Ctrl+T."
      ]
    }
  },
  {
    "sourceId": "n1-247",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "In which two situations is it useful to create a template for your projects?",
      "options": [
        " When they follow the same pattern, meaning that they share characteristics such as same language pairs, same TM(s) and same minimum match value. When we want the current project to act as a model for all subsequent projects.",
        "When you only want to save one SDLXLIFF without changing project settings.",
        "When you want to store one translation without confirming it.",
        "When you need to convert a local glossary to a cloud termbase."
      ]
    },
    "es": {
      "prompt": "¿En qué situaciones conviene crear una plantilla de proyecto?",
      "options": [
        "Cuando tus encargos comparten idiomas, memorias o umbrales, o cuando quieres utilizar el proyecto actual como modelo.",
        "Cuando solo quieres guardar un SDLXLIFF sin modificar ajustes de proyecto.",
        "Cuando quieres memorizar una sola traducción sin confirmarla.",
        "Cuando necesitas convertir un glosario local en una base en la nube."
      ]
    }
  },
  {
    "sourceId": "n2-168",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Let us suppose that you use a wrong word form included in the word list and confirm the segment. What will you see?",
      "options": [
        "A warning triangle next to the translation.",
        "A PerfectMatch lock.",
        "A blue Draft pencil.",
        "A green alignment line."
      ]
    },
    "es": {
      "prompt": "¿Qué aparece al confirmar un segmento con una forma incorrecta de la lista de palabras?",
      "options": [
        "Un triángulo de advertencia junto a la traducción.",
        "Un candado de PerfectMatch.",
        "Un lápiz azul de borrador.",
        "Una línea verde de alineación."
      ]
    }
  },
  {
    "sourceId": "n2-169",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How can you get more information about a verification issue in a segment?",
      "options": [
        "By moving the mouse pointer over the icon.",
        "Press F3 to look up the source in the TM.",
        "Open the native file preview.",
        "Change the segment status to Draft."
      ]
    },
    "es": {
      "prompt": "¿Cómo obtienes más detalles sobre una incidencia de verificación del segmento?",
      "options": [
        "Sitúa el puntero sobre el icono.",
        "Pulsa F3 para buscar el original en la memoria.",
        "Abre la vista previa del archivo nativo.",
        "Cambia el estado del segmento a Borrador."
      ]
    }
  },
  {
    "sourceId": "n2-170",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What happens when you correct the mistake and re-confirm the segment?",
      "options": [
        "The icon is removed.",
        "The icon becomes a lock.",
        "A termbase entry opens.",
        "The package is generated automatically."
      ]
    },
    "es": {
      "prompt": "¿Qué ocurre al corregir el problema y volver a confirmar?",
      "options": [
        "Desaparece el icono.",
        "El icono se convierte en un candado.",
        "Se abre una ficha terminológica.",
        "Se vuelve a generar el paquete automáticamente."
      ]
    }
  },
  {
    "sourceId": "n2-172",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How can you show the Status values in the Term Recognition window?",
      "options": [
        "Through Hitlist settings > Select Fields, by checking Status under Target > Term.",
        "In Project Settings > QA Checker Profile, choose Export Settings.",
        "In Review > Track Changes, select Show Markup.",
        "In Alignment Navigation, change the status to Confirmed."
      ]
    },
    "es": {
      "prompt": "¿Cómo muestras los valores de estado en «Term Recognition»?",
      "options": [
        "En Hitlist settings > Select Fields, marca Status en Target > Term.",
        "En Project Settings > QA Checker Profile, elige Export Settings.",
        "En Review > Track Changes, selecciona Show Markup.",
        "En Alignment Navigation, cambia el estado a Confirmed."
      ]
    }
  },
  {
    "sourceId": "n2-173",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Which icon do you see if you confirm a segment that contains a forbidden term?",
      "options": [
        "A red error icon.",
        "A blue note.",
        "A PerfectMatch lock.",
        "A green confirmation mark."
      ]
    },
    "es": {
      "prompt": "¿Qué icono aparece al confirmar un segmento con un término prohibido?",
      "options": [
        "Un icono rojo de error.",
        "Una nota azul.",
        "Un candado de PerfectMatch.",
        "Una marca verde de confirmación."
      ]
    }
  },
  {
    "sourceId": "n2-174",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Let us assume that you replace a forbidden term with the approved one, but the segment has another issue flagged by QA Checker. What happens to the icon?",
      "options": [
        "The error icon is replaced with the less severe orange warning triangle.",
        "The error icon becomes a confirmation lock.",
        "The icon disappears despite the other issue.",
        "The orange triangle turns into an NMT origin icon."
      ]
    },
    "es": {
      "prompt": "Si sustituyes un término prohibido pero queda una advertencia de QA, ¿cómo cambia el icono?",
      "options": [
        "El icono rojo de error deja paso al triángulo naranja de advertencia.",
        "El icono de error cambia a un candado de confirmación.",
        "Desaparece el icono aunque quede la otra incidencia.",
        "El triángulo naranja se convierte en un icono de origen neuronal."
      ]
    }
  },
  {
    "sourceId": "n2-175",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Which icon do you see if you do NOT use the term suggested by the termbase?",
      "options": [
        "A warning icon.",
        "A segment lock.",
        "A 100% match marker.",
        "An NMT origin tag."
      ]
    },
    "es": {
      "prompt": "¿Qué icono aparece si omites el término sugerido por la base?",
      "options": [
        "Un icono de advertencia.",
        "Un candado de segmento.",
        "Una marca de coincidencia 100 %.",
        "Una etiqueta de fuente NMT."
      ]
    }
  },
  {
    "sourceId": "n2-176",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "In the case of non-use of a termbase term, what does the tooltip also show?",
      "options": [
        "The term that you should have used.",
        "The return package path.",
        "The TM’s language pair.",
        "The alignment resource identifier."
      ]
    },
    "es": {
      "prompt": "Si omites un término de la base, ¿qué muestra también la información emergente?",
      "options": [
        "El término que deberías haber usado.",
        "La ruta del paquete de retorno.",
        "La combinación de idiomas de la memoria.",
        "El identificador del recurso de alineación."
      ]
    }
  },
  {
    "sourceId": "n2-178",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Which keyboard shortcut allows you to open a project in the Projects view?",
      "options": [
        "Ctrl+O.",
        "Ctrl+F4.",
        "Ctrl+T.",
        "Shift+F12."
      ]
    },
    "es": {
      "prompt": "¿Qué atajo abre un proyecto en la vista Proyectos?",
      "options": [
        "Ctrl+O.",
        "Ctrl+F4.",
        "Ctrl+T.",
        "Mayús+F12."
      ]
    }
  },
  {
    "sourceId": "n2-179",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What is the file extension of a Trados Studio project file?",
      "options": [
        "*.sdlproj.",
        ".sdlppx",
        ".sdltm",
        ".sdlalign"
      ]
    },
    "es": {
      "prompt": "¿Qué extensión tiene un archivo de proyecto de Trados Studio?",
      "options": [
        ".sdlproj.",
        ".sdlppx",
        ".sdltm",
        ".sdlalign"
      ]
    }
  },
  {
    "sourceId": "n2-180",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What is the file extension of a QA Checker profile?",
      "options": [
        "*.sdlqasettings.",
        ".sdlproj",
        ".sdlxliff",
        ".sdlalign"
      ]
    },
    "es": {
      "prompt": "¿Qué extensión tiene un perfil de QA Checker?",
      "options": [
        ".sdlqasettings.",
        ".sdlproj",
        ".sdlxliff",
        ".sdlalign"
      ]
    }
  },
  {
    "sourceId": "n2-181",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "On which QA Checker settings page can you import or export a QA Checker profile?",
      "options": [
        "On the QA Checker Profiles page.",
        "In Inconsistencies.",
        "In Term picklist fields.",
        "In Translation Results."
      ]
    },
    "es": {
      "prompt": "¿En qué página puedes importar o exportar un perfil de QA Checker?",
      "options": [
        "En «QA Checker Profiles».",
        "En «Inconsistencies».",
        "En «Term picklist fields».",
        "En «Translation Results»."
      ]
    }
  },
  {
    "sourceId": "n2-182",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What happens to the existing QA Checker settings when you import settings from a profile?",
      "options": [
        "They are overwritten.",
        "They remain unchanged.",
        "They are added as terminology settings.",
        "They become a review report."
      ]
    },
    "es": {
      "prompt": "¿Qué pasa con los ajustes de QA existentes al importar un perfil?",
      "options": [
        "Se sobrescriben.",
        "Se conservan sin cambios.",
        "Se añaden como ajustes terminológicos.",
        "Se convierten en un informe de revisión."
      ]
    }
  },
  {
    "sourceId": "n2-183",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How can you run QA Checker on the whole document?",
      "options": [
        "By clicking Verify on the Review tab of the ribbon or by pressing F8.",
        "Use Apply Translation in Home or press Ctrl+T.",
        "Use Save Target As or press Shift+F12.",
        "Use Concordance Search or press F3."
      ]
    },
    "es": {
      "prompt": "¿Cómo ejecutas QA Checker en todo el documento?",
      "options": [
        "Con «Verify» en «Review» o pulsando F8.",
        "Con «Apply Translation» en «Home» o pulsando Ctrl+T.",
        "Con «Save Target As» o pulsando Mayús+F12.",
        "Con «Concordance Search» o pulsando F3."
      ]
    }
  },
  {
    "sourceId": "n2-184",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "After running the verification, how are the segments with (potential) problems marked?",
      "options": [
        "With a note, warning or error icon.",
        "With an exact or fuzzy match value.",
        "With a locked target tag.",
        "With a coloured alignment line."
      ]
    },
    "es": {
      "prompt": "¿Cómo se marcan tras la verificación los segmentos con posibles problemas?",
      "options": [
        "Con un icono de nota, advertencia o error.",
        "Con un valor de coincidencia exacta o parcial.",
        "Con una etiqueta de destino bloqueada.",
        "Con una línea de color en Alineación."
      ]
    }
  },
  {
    "sourceId": "n2-185",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Apart from the icons, where are ALL the issues found listed?",
      "options": [
        "In the Messages window above the document.",
        "In Translation Results, below the TM.",
        "In the AutoSuggest list.",
        "In the package inside Files."
      ]
    },
    "es": {
      "prompt": "Además de en los iconos, ¿dónde aparecen todas las incidencias detectadas?",
      "options": [
        "En «Messages», encima del documento.",
        "En «Translation Results», debajo de la memoria.",
        "En la lista AutoSuggest.",
        "En la vista Archivos, dentro del paquete."
      ]
    }
  },
  {
    "sourceId": "n2-186",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Which Display Filter option shows only the segments in which an issue has been found?",
      "options": [
        "With messages.",
        "Not translated.",
        "Locked.",
        "All Segments."
      ]
    },
    "es": {
      "prompt": "¿Qué opción del filtro muestra solo los segmentos con incidencias detectadas?",
      "options": [
        "«With messages».",
        "«Not translated».",
        "«Locked».",
        "«All Segments»."
      ]
    }
  },
  {
    "sourceId": "n2-187",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What happens when you click a message in the Messages window?",
      "options": [
        "You are taken directly to the corresponding segment and the string that caused the message is highlighted.",
        "The mistake is corrected and the segment is confirmed automatically.",
        "The review package containing the file opens.",
        "The TM opens and marks the unit for deletion."
      ]
    },
    "es": {
      "prompt": "¿Qué ocurre si haces clic en un aviso de «Messages»?",
      "options": [
        "El Editor va al segmento correspondiente y resalta la cadena que originó el aviso.",
        "Se corrige el error y se confirma el segmento automáticamente.",
        "Se abre el paquete de revisión que contiene el archivo.",
        "Se abre la memoria y se marca la unidad para borrarla."
      ]
    }
  },
  {
    "sourceId": "n2-188",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What happens when you double-click a message?",
      "options": [
        "The Verification Message Details window opens.",
        "The Alignment wizard opens.",
        "A new termbase entry is created.",
        "The target file is generated."
      ]
    },
    "es": {
      "prompt": "¿Qué sucede al hacer doble clic en un mensaje de verificación?",
      "options": [
        "Se abre «Verification Message Details».",
        "Se abre el asistente de alineación.",
        "Se crea una entrada terminológica nueva.",
        "Se genera el archivo de destino."
      ]
    }
  },
  {
    "sourceId": "n2-189",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Which button in the Verification Message Details window corrects the mistake automatically?",
      "options": [
        "Change.",
        "Ignore.",
        "Close.",
        "Cancel."
      ]
    },
    "es": {
      "prompt": "¿Qué botón de «Verification Message Details» corrige el problema automáticamente?",
      "options": [
        "«Change».",
        "«Ignore».",
        "«Close».",
        "«Cancel»."
      ]
    }
  },
  {
    "sourceId": "n1-249",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What are some of the settings contained in a project template?",
      "options": [
        "The languages, the TM(s), the minimum match value, and any other options that you may have configured.",
        "The confirmed translations from every file.",
        "The passwords of all project users.",
        "Every entry in the associated termbases."
      ]
    },
    "es": {
      "prompt": "¿Qué ajustes puede contener una plantilla de proyecto?",
      "options": [
        "Los idiomas, las memorias, el umbral mínimo de coincidencia y otros ajustes del proyecto.",
        "Las traducciones confirmadas de todos los archivos.",
        "Las contraseñas de los usuarios que participan en el proyecto.",
        "Las fichas de todas las bases terminológicas asociadas."
      ]
    }
  },
  {
    "sourceId": "n1-250",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Where are templates stored by default?",
      "options": [
        "In Documents, under the folder for the installed Studio version, in Project Templates.",
        "In Translation Memories, alongside the TMs.",
        "In Reports, alongside the analysis reports.",
        "In the target files folder of each project."
      ]
    },
    "es": {
      "prompt": "¿En qué carpeta se guardan por defecto las plantillas?",
      "options": [
        "En Documents, dentro de la carpeta de la versión de Studio, en «Project Templates».",
        "En «Translation Memories», junto a las memorias.",
        "En «Reports», junto a los informes de análisis.",
        "En la carpeta de archivos meta de cada proyecto."
      ]
    }
  },
  {
    "sourceId": "n1-252",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "When choosing a name for a template, what recommendation should you follow?",
      "options": [
        "Choosing a descriptive name.",
        "The text of the first project segment.",
        "The NMT provider identifier.",
        "The licence expiration date."
      ]
    },
    "es": {
      "prompt": "¿Qué nombre conviene dar a una plantilla?",
      "options": [
        "Un nombre descriptivo.",
        "El nombre del primer segmento del proyecto.",
        "El identificador del proveedor neuronal.",
        "La fecha de caducidad de la licencia."
      ]
    }
  },
  {
    "sourceId": "n1-253",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "In which view can you create a project template?",
      "options": [
        "In the Projects view.",
        "In Alignment.",
        "In Reports.",
        "In Translation Memories."
      ]
    },
    "es": {
      "prompt": "¿En qué vista puedes crear una plantilla de proyecto?",
      "options": [
        "En Proyectos.",
        "En Alineación.",
        "En Informes.",
        "En Memorias de traducción."
      ]
    }
  },
  {
    "sourceId": "n1-254",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Which context menu command allows you to create a project template from a project?",
      "options": [
        "Create Project Template.",
        "Create Project Package.",
        "Open Project Package.",
        "Analyze Files."
      ]
    },
    "es": {
      "prompt": "¿Qué comando contextual crea una plantilla basada en un proyecto?",
      "options": [
        "«Create Project Template».",
        "«Create Project Package».",
        "«Open Project Package».",
        "«Analyze Files»."
      ]
    }
  },
  {
    "sourceId": "n1-255",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What is the advantage of using templates?",
      "options": [
        "Creating projects becomes much easier, as ALL of the settings are taken from the template.",
        "They replace review with automatic confirmation.",
        "They convert all fuzzy matches into exact matches.",
        "They automatically create a bilingual TM from source files."
      ]
    },
    "es": {
      "prompt": "¿Qué ventaja ofrecen las plantillas?",
      "options": [
        "Facilitan la creación de proyectos porque recuperan los ajustes guardados.",
        "Sustituyen el trabajo de revisión por una confirmación automática.",
        "Hacen que todas las coincidencias parciales pasen a ser exactas.",
        "Crean automáticamente una memoria bilingüe a partir de los originales."
      ]
    }
  },
  {
    "sourceId": "n1-258",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "In the project creation wizard, where do you select a project template?",
      "options": [
        "In the Use Settings from dropdown list.",
        "In the Autofill checkbox.",
        "In Add alignment metadata.",
        "In Longer by (%)."
      ]
    },
    "es": {
      "prompt": "¿Dónde eliges la plantilla en el asistente de proyectos?",
      "options": [
        "En la lista «Use Settings from».",
        "En la casilla «Autofill».",
        "En «Add alignment metadata».",
        "En «Longer by (%)»."
      ]
    }
  },
  {
    "sourceId": "n1-259",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "After selecting a project template, what are you prompted to do?",
      "options": [
        "Confirming that you want to use the settings from the template.",
        "Replace the TM with a termbase.",
        "Export a return package.",
        "Save the final target file."
      ]
    },
    "es": {
      "prompt": "Tras elegir una plantilla, ¿qué te pide Trados Studio?",
      "options": [
        "Que confirmes que quieres usar sus ajustes.",
        "Que reemplaces la memoria por una base terminológica.",
        "Que exportes un paquete de retorno.",
        "Que guardes el documento de destino final."
      ]
    }
  },
  {
    "sourceId": "n1-260",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "In the metro map, what does the green bullet with a check mark in the Translation Resources step indicate?",
      "options": [
        "That the TM settings have been picked up from the template.",
        "All target files have been generated.",
        "The project has passed verification.",
        "All segments have been signed off."
      ]
    },
    "es": {
      "prompt": "¿Qué indica el círculo verde con una marca en «Translation Resources» del mapa de metro?",
      "options": [
        "Que los ajustes de memoria se han recuperado de la plantilla.",
        "Que ya se han generado todos los archivos de destino.",
        "Que el proyecto ha pasado toda la verificación.",
        "Que se han validado todos los segmentos."
      ]
    }
  },
  {
    "sourceId": "n1-262",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Where can you view the full analysis report?",
      "options": [
        "In the Reports view (Reports button in the navigation pane), with the Analyze files item selected.",
        "In Term Recognition, by selecting Hitlist settings.",
        "In Editor, by selecting Translation Results.",
        "In Alignment, by selecting Open Alignment."
      ]
    },
    "es": {
      "prompt": "¿Dónde puedes ver el informe de análisis completo?",
      "options": [
        "En Informes, seleccionando «Analyze files».",
        "En «Term Recognition», seleccionando «Hitlist settings».",
        "En Editor, seleccionando «Translation Results».",
        "En Alineación, seleccionando «Open Alignment»."
      ]
    }
  },
  {
    "sourceId": "n1-263",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Compared with the Analysis Statistics tab, what are the two main features of the Analyze Files report?",
      "options": [
        "It is much more detailed and it is printable.",
        "It only shows translated words and cannot be saved.",
        "It only shows QA warnings and comments.",
        "It only lists segments that have been locked."
      ]
    },
    "es": {
      "prompt": "¿En qué se distingue «Analyze Files» de la pestaña «Analysis Statistics»?",
      "options": [
        "Es más detallado y se puede imprimir.",
        "Solo muestra palabras traducidas y no se puede guardar.",
        "Muestra exclusivamente avisos de QA y comentarios.",
        "Solo enumera los segmentos que se han bloqueado."
      ]
    }
  },
  {
    "sourceId": "n1-264",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What does the name of the analysis report include?",
      "options": [
        "The date and time that the analysis was performed.",
        "The reviewer and warning severity.",
        "The NMT provider password.",
        "Every segment’s confirmation date."
      ]
    },
    "es": {
      "prompt": "¿Qué incluye el nombre del informe de análisis?",
      "options": [
        "La fecha y la hora del análisis.",
        "El nombre del revisor y la gravedad de los avisos.",
        "La contraseña del proveedor neuronal.",
        "La fecha de confirmación de cada segmento."
      ]
    }
  },
  {
    "sourceId": "n1-265",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "How are the statistics organised in the analysis report?",
      "options": [
        " First, the statistics for ALL of the translatable files combined. Further down, the statistics for each file individually.",
        "Approved terms first, then forbidden terms.",
        "Target data first, then translation memories.",
        "Locked segments first, then drafts."
      ]
    },
    "es": {
      "prompt": "¿Cómo se organizan los datos en el informe de análisis?",
      "options": [
        "Primero el total conjunto y después las estadísticas de cada archivo.",
        "Primero los términos aprobados y después los prohibidos.",
        "Primero los datos de destino y después las memorias.",
        "Primero los segmentos bloqueados y después los borradores."
      ]
    }
  },
  {
    "sourceId": "n1-266",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Where is the Total count located in the analysis results table?",
      "options": [
        "At the bottom of the table.",
        "In the target file's header.",
        "In the segment confirmation menu.",
        "In the TM's Project field."
      ]
    },
    "es": {
      "prompt": "¿Dónde está el total («Total») en la tabla de análisis?",
      "options": [
        "Al pie de la tabla.",
        "En el encabezado del archivo de destino.",
        "En el menú de confirmación de segmentos.",
        "En el campo «Project» de la memoria."
      ]
    }
  },
  {
    "sourceId": "n1-267",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "In which units is the total count presented?",
      "options": [
        "Segments, words and characters.",
        "Files, packages and projects.",
        "Terms, entries and termbases.",
        "Notes, warnings and errors."
      ]
    },
    "es": {
      "prompt": "¿En qué unidades se presenta el total de análisis?",
      "options": [
        "En segmentos, palabras y caracteres.",
        "En archivos, paquetes y proyectos.",
        "En términos, fichas y bases.",
        "En notas, advertencias y errores."
      ]
    }
  },
  {
    "sourceId": "n1-268",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What does the New/AT row list?",
      "options": [
        "The segments for which NO match has been found in the TM, i.e., the segments that need to be translated from scratch.",
        "100% and context matches.",
        "Segments locked by PerfectMatch.",
        "Warnings from Terminology Verifier."
      ]
    },
    "es": {
      "prompt": "¿Qué recoge la fila «New/AT»?",
      "options": [
        "Segmentos para los que no se ha encontrado ninguna coincidencia de memoria.",
        "Coincidencias del 100 % y de contexto.",
        "Segmentos que se han bloqueado mediante PerfectMatch.",
        "Avisos generados por Terminology Verifier."
      ]
    }
  },
  {
    "sourceId": "n1-269",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What are new segments potential candidates for?",
      "options": [
        "Machine translation (e.g., Google Translate, DeepL or Language Weaver).",
        "For retrieval of stored exact matches.",
        "For PerfectMatch confirmation without previous files.",
        "For direct conversion into terminology entries."
      ]
    },
    "es": {
      "prompt": "¿Para qué pueden ser candidatos los segmentos nuevos?",
      "options": [
        "Para la traducción automática con un proveedor como Google Translate, DeepL o Language Weaver.",
        "Para recuperar coincidencias exactas ya almacenadas.",
        "Para confirmar PerfectMatch sin archivos previos.",
        "Para convertirse directamente en fichas terminológicas."
      ]
    }
  },
  {
    "sourceId": "n1-270",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "When Trados Studio is interfaced with a machine translation service, which segments will receive automated translation suggestions?",
      "options": [
        "ALL new segments, i.e., those that have NO match in the TM.",
        "Only those with context matches.",
        "Only those already signed off with PerfectMatch.",
        "Only those locked in the Editor."
      ]
    },
    "es": {
      "prompt": "Con un servicio de traducción automática conectado, ¿qué segmentos reciben sugerencias automáticas en el flujo descrito?",
      "options": [
        "Los segmentos nuevos, para los que no hay coincidencia de memoria.",
        "Solo los que tienen coincidencias de contexto.",
        "Solo los que ya están validados mediante PerfectMatch.",
        "Solo los que están bloqueados en el Editor."
      ]
    }
  },
  {
    "sourceId": "n1-271",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What happens to post-edited AT segments once you confirm them?",
      "options": [
        "They are saved in the TM and can subsequently be retrieved as exact or fuzzy matches.",
        "They are saved only in the termbase as forbidden terms.",
        "They are stored only in the analysis report.",
        "They remain NMT suggestions and are not saved to the TM."
      ]
    },
    "es": {
      "prompt": "¿Qué ocurre con los segmentos de traducción automática poseditados al confirmarlos?",
      "options": [
        "Se guardan en la memoria y luego se pueden recuperar como coincidencias exactas o parciales.",
        "Se guardan únicamente en la base como términos prohibidos.",
        "Solo se almacenan en el informe de análisis.",
        "Se conservan como sugerencias de NMT sin guardar en la memoria."
      ]
    }
  },
  {
    "sourceId": "n1-272",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Which element of the analysis report is useful for gauging the extent of the translation task?",
      "options": [
        "The percentage indicator.",
        "The analysis file extension.",
        "The verification severity level.",
        "The termbase resource path."
      ]
    },
    "es": {
      "prompt": "¿Qué dato del informe ayuda a estimar la magnitud del encargo?",
      "options": [
        "El porcentaje que corresponde a cada categoría.",
        "La extensión del archivo de análisis.",
        "El nivel de gravedad de la verificación.",
        "La ruta del recurso terminológico."
      ]
    }
  },
  {
    "sourceId": "n1-273",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "How many lines show the fuzzy matches in the analysis report? Which range do they cover?",
      "options": [
        "Four lines, from the lowest (50-75%) to the highest (95-99%).",
        "Two rows, one for 100% and one for context matches.",
        "Three rows, all from 0% to 49%.",
        "Five rows, all above 95%."
      ]
    },
    "es": {
      "prompt": "¿Cuántas filas corresponden a coincidencias parciales y qué intervalo abarcan?",
      "options": [
        "Cuatro filas, desde el tramo inferior cercano al 50 % hasta el superior del 95–99 %.",
        "Dos filas, de coincidencias del 100 % y de contexto.",
        "Tres filas, de 0 % a 49 % exclusivamente.",
        "Cinco filas, todas por encima del 95 %."
      ]
    }
  },
  {
    "sourceId": "n1-275",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "In practice, how are segments with a match below 75% often treated for quoting and billing purposes?",
      "options": [
        "They are NOT counted as fuzzy matches, but combined with the new segments.",
        "They are grouped with exact matches.",
        "They are always billed as context matches.",
        "They are removed from the count entirely."
      ]
    },
    "es": {
      "prompt": "¿Cómo suelen contabilizarse para presupuestos las coincidencias inferiores al 75 %?",
      "options": [
        "Se agrupan con los segmentos nuevos.",
        "Se agrupan con las coincidencias exactas.",
        "Se facturan siempre como coincidencias de contexto.",
        "Se excluyen por completo del recuento."
      ]
    }
  },
  {
    "sourceId": "n1-276",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What do the exact matches and the context matches of the report have in common?",
      "options": [
        "They have been pre-translated by recycling matches from the TM.",
        "They are generated solely by MT.",
        "They are recorded as termbase entries.",
        "They are detected by the multiple-spaces check."
      ]
    },
    "es": {
      "prompt": "¿Qué tienen en común las coincidencias exactas y de contexto del informe?",
      "options": [
        "Se han pretraducido reutilizando coincidencias de la memoria.",
        "Se han generado únicamente con traducción automática.",
        "Se han introducido como entradas de base terminológica.",
        "Se han detectado al comprobar los espacios múltiples."
      ]
    }
  },
  {
    "sourceId": "n1-277",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What are the two kinds of repetitions?",
      "options": [
        " Repetitions within the same document. Cross-file repetitions.",
        "Within exact and context matches.",
        "Neural and terminology repetitions.",
        "Confirmed and signed-off repetitions."
      ]
    },
    "es": {
      "prompt": "¿Qué dos clases de repeticiones distingue el análisis?",
      "options": [
        "Dentro del mismo documento y entre archivos.",
        "Exactas y de contexto.",
        "Neurales y terminológicas.",
        "Confirmadas y validadas."
      ]
    }
  },
  {
    "sourceId": "n1-278",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What are cross-file repetitions?",
      "options": [
        "Segments that are found in several files of the same project.",
        "Terms found in multiple termbases in an engine.",
        "Matches repeated only within a single segment.",
        "Files stored in different folders under the same name."
      ]
    },
    "es": {
      "prompt": "¿Qué son las repeticiones entre archivos?",
      "options": [
        "Segmentos que se encuentran en varios archivos del mismo proyecto.",
        "Términos que aparecen en varias bases de un motor.",
        "Coincidencias que solo se repiten dentro de un segmento.",
        "Archivos que se guardan en distintas carpetas pero tienen el mismo nombre."
      ]
    }
  },
  {
    "sourceId": "n1-279",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "When a segment is repeated, which occurrence do you have to translate from scratch?",
      "options": [
        "Only the first one. Thereafter, your translation will be suggested automatically as an exact match.",
        "The last, because previous occurrences are ignored.",
        "Every occurrence, even after the first translation is confirmed.",
        "The one in the file with the most segments."
      ]
    },
    "es": {
      "prompt": "Cuando se repite un segmento, ¿cuál necesitas traducir desde cero?",
      "options": [
        "El primero. A continuación se sugiere la misma traducción como coincidencia exacta.",
        "El último, porque las apariciones anteriores se ignoran.",
        "Todos los casos, aunque la primera traducción se confirme.",
        "El que se encuentre en el archivo con más segmentos."
      ]
    }
  },
  {
    "sourceId": "n1-280",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Which ribbon button allows you to print the analysis report?",
      "options": [
        "The Print button.",
        "Save As.",
        "Analyze Files.",
        "Export Settings."
      ]
    },
    "es": {
      "prompt": "¿Qué botón imprime el informe de análisis?",
      "options": [
        "«Print».",
        "«Save As».",
        "«Analyze Files».",
        "«Export Settings»."
      ]
    }
  },
  {
    "sourceId": "n1-281",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Which ribbon button allows you to save the analysis report?",
      "options": [
        "The Save As button.",
        "Save Target As.",
        "Print.",
        "Import Settings."
      ]
    },
    "es": {
      "prompt": "¿Qué botón permite guardar una copia del informe de análisis?",
      "options": [
        "«Save As».",
        "«Save Target As».",
        "«Print».",
        "«Import Settings»."
      ]
    }
  },
  {
    "sourceId": "n1-282",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What is an example of an output format in which you can save the analysis report?",
      "options": [
        "MS Excel.",
        "SDLXLIFF.",
        "SDLTM.",
        "SDLPPX."
      ]
    },
    "es": {
      "prompt": "¿En qué formato puedes guardar un informe de análisis, por ejemplo?",
      "options": [
        "MS Excel.",
        "SDLXLIFF.",
        "SDLTM.",
        "SDLPPX."
      ]
    }
  },
  {
    "sourceId": "n1-283",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Why may it be useful to print or save the analysis report?",
      "options": [
        "Because your customer may require you to attach it to your invoice.",
        "To replace the TM when delivering a translation.",
        "To sign off all segments automatically.",
        "To update the terms in the termbase."
      ]
    },
    "es": {
      "prompt": "¿Para qué puede ser útil imprimir o guardar el informe de análisis?",
      "options": [
        "Para adjuntarlo a la factura si el cliente lo pide.",
        "Para sustituir la memoria al entregar una traducción.",
        "Para validar automáticamente todos los segmentos.",
        "Para actualizar las equivalencias de la base terminológica."
      ]
    }
  },
  {
    "sourceId": "n2-190",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What happens to a message when you correct the mistake?",
      "options": [
        "It disappears from the Messages window.",
        "It becomes a note.",
        "It is copied into the target file.",
        "It moves to the concordance results."
      ]
    },
    "es": {
      "prompt": "¿Qué ocurre con un mensaje de verificación al corregir el problema?",
      "options": [
        "Desaparece de la ventana «Messages».",
        "Se convierte en nota.",
        "Se copia al archivo de destino.",
        "Pasa a la tabla de concordancias."
      ]
    }
  },
  {
    "sourceId": "n2-192",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What are some examples of issues that can be fixed by clicking Change?",
      "options": [
        "Simple space discrepancies (e.g., an extra blank space at the end of the segment) and incorrect word forms.",
        "Overlong translations requiring rewriting.",
        "Meaning discrepancies found while reviewing a whole page.",
        "Missing translations that must be written from scratch."
      ]
    },
    "es": {
      "prompt": "¿Qué problemas pueden corregirse con «Change»?",
      "options": [
        "Problemas sencillos de espaciado y formas incorrectas de palabras.",
        "Traducciones demasiado largas que requieren reformular el texto.",
        "Discrepancias de sentido en la revisión de toda una página.",
        "Ausencia de una traducción que el Editor debe redactar desde cero."
      ]
    }
  },
  {
    "sourceId": "n2-193",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What does the Ignore button do?",
      "options": [
        "It skips the issue, moves to the next message and removes the message from the list.",
        "It corrects the text and confirms the segment.",
        "It clears the target segment and pre-translates it again.",
        "It converts the warning into a termbase entry."
      ]
    },
    "es": {
      "prompt": "¿Qué hace el botón «Ignore»?",
      "options": [
        "Omite la incidencia, quita el mensaje de la lista y pasa al siguiente.",
        "Corrige automáticamente el texto y confirma el segmento.",
        "Borra el segmento de destino y lo vuelve a pretraducir.",
        "Convierte el aviso en una entrada de la base terminológica."
      ]
    }
  },
  {
    "sourceId": "n2-194",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What happens to the Verification Message Details window once ALL the issues are resolved?",
      "options": [
        "It closes.",
        "It opens the alignment wizard.",
        "It generates the final file.",
        "It lists all resolved warnings as new issues."
      ]
    },
    "es": {
      "prompt": "¿Qué pasa con «Verification Message Details» cuando se resuelven todos los problemas?",
      "options": [
        "La ventana se cierra.",
        "La ventana abre el asistente de alineación.",
        "La ventana genera el archivo final.",
        "La ventana muestra todos los avisos resueltos como incidencias nuevas."
      ]
    }
  },
  {
    "sourceId": "n2-195",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What status do segments edited or changed through the Verification Message Details window have? Why?",
      "options": [
        "Draft, because segments are NOT confirmed when you edit or change them through this window.",
        "Translated, because the dialog confirms automatically.",
        "Signed Off, because it replaces human review.",
        "Translation Rejected, because every QA edit rejects the target."
      ]
    },
    "es": {
      "prompt": "¿Qué estado queda al modificar un segmento en «Verification Message Details» y por qué?",
      "options": [
        "Borrador, porque la ventana no confirma los segmentos al editarlos.",
        "Traducido, porque el cuadro confirma automáticamente.",
        "Validado, porque sustituye a la revisión humana.",
        "Rechazado, porque toda edición de QA rechaza el destino."
      ]
    }
  },
  {
    "sourceId": "n2-196",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Which keyboard shortcut selects ALL the segments in the Editor?",
      "options": [
        "Shift+Alt+A.",
        "Ctrl+O.",
        "F8.",
        "Shift+F12."
      ]
    },
    "es": {
      "prompt": "¿Con qué atajo seleccionas todos los segmentos del Editor?",
      "options": [
        "Mayús+Alt+A.",
        "Ctrl+O.",
        "F8.",
        "Mayús+F12."
      ]
    }
  },
  {
    "sourceId": "n2-197",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How can you set ALL the selected segments to the Translated status?",
      "options": [
        "By right-clicking a segment number and selecting Change Segment Status > Translated.",
        "Open Verification Message Details and choose Ignore.",
        "Click Auto-Insert Tags in each file.",
        "Select Open Project Package in Projects."
      ]
    },
    "es": {
      "prompt": "¿Cómo cambias todos los segmentos seleccionados al estado Traducido?",
      "options": [
        "Haz clic con el botón derecho en un número y elige Change Segment Status > Translated.",
        "Abre «Verification Message Details» y elige «Ignore».",
        "Pulsa «Auto-Insert Tags» en cada archivo.",
        "Elige «Open Project Package» en Proyectos."
      ]
    }
  },
  {
    "sourceId": "n2-199",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Which batch tasks update the TM after changing the segment status in this way?",
      "options": [
        "Finalize or Update Main Translation Memories.",
        "Analyze Files or Verify Files.",
        "Export for External Review or Apply PerfectMatch.",
        "Pre-translate Files or Convert to Translatable Format."
      ]
    },
    "es": {
      "prompt": "¿Qué tareas por lotes actualizan la memoria tras cambiar así el estado de los segmentos?",
      "options": [
        "«Finalize» o «Update Main Translation Memories».",
        "«Analyze Files» o «Verify Files».",
        "«Export for External Review» o «Apply PerfectMatch».",
        "«Pre-translate Files» o «Convert to Translatable Format»."
      ]
    }
  },
  {
    "sourceId": "n2-200",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What are some examples of additional verification plug-ins available in the RWS AppStore?",
      "options": [
        "ApSIC Xbench and Number Verifier.",
        "PerfectMatch and AutoSuggest.",
        "Glossary Converter and Studio Migration Utility.",
        "LookAhead and QuickPlace."
      ]
    },
    "es": {
      "prompt": "¿Qué verificadores adicionales puedes encontrar en RWS AppStore?",
      "options": [
        "ApSIC Xbench y Number Verifier.",
        "PerfectMatch y AutoSuggest.",
        "Glossary Converter y Studio Migration Utility.",
        "LookAhead y QuickPlace."
      ]
    }
  },
  {
    "sourceId": "n2-202",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What is the advantage of the Number Verifier over the Check number option of QA Checker?",
      "options": [
        "It is a dedicated plug-in for number verification with a range of granular options (e.g., permissible separators or different severity levels for added and removed numbers).",
        "A way to store confirmed numerals in the termbase.",
        "A way to repeat every numeral automatically in target.",
        "A way to align full tables before translation."
      ]
    },
    "es": {
      "prompt": "¿Qué ofrece Number Verifier frente a «Check number» de QA Checker?",
      "options": [
        "Opciones específicas, como separadores permitidos y distinta gravedad para números añadidos u omitidos.",
        "Un modo de añadir al glosario las cifras confirmadas.",
        "Una opción para repetir automáticamente las cifras en destino.",
        "Una función que alinea tablas enteras antes de traducir."
      ]
    }
  },
  {
    "sourceId": "n2-203",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What do TM maintenance tasks usually involve?",
      "options": [
        " Viewing the TM content. Searching for translation units that contain a particular term or string. Editing translation units. Deleting translation units. Finding and replacing terms or other strings of text.",
        "Manage users, assign projects and check licences.",
        "Pre-translate files, create packages and send emails.",
        "Approve forbidden terms and export verification profiles."
      ]
    },
    "es": {
      "prompt": "¿Qué operaciones suele incluir el mantenimiento de una memoria?",
      "options": [
        "Consultar, buscar, editar y eliminar unidades, así como buscar y sustituir texto.",
        "Gestionar usuarios, asignar proyectos y comprobar licencias.",
        "Pretraducir documentos, generar paquetes y enviar correos.",
        "Validar términos prohibidos y exportar perfiles de verificación."
      ]
    }
  },
  {
    "sourceId": "n2-205",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How is the TM content displayed in the Translation Memories view?",
      "options": [
        "In a side-by-side view.",
        "In a single column of approved terms.",
        "In a native preview with tracked changes.",
        "In a graph of match percentages."
      ]
    },
    "es": {
      "prompt": "¿Cómo se presenta el contenido en la vista Memorias de traducción?",
      "options": [
        "En columnas paralelas de origen y destino.",
        "En una sola columna de términos aprobados.",
        "En una vista previa del original con marcas de revisión.",
        "En un gráfico con porcentajes de similitud."
      ]
    }
  },
  {
    "sourceId": "n2-206",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Where can you change the font size of the source and target segments in the TM view?",
      "options": [
        "In File > Options > Translation Memories View, under Font size.",
        "In Project Settings > Verification > QA Checker.",
        "In File > Options > Editor > Spelling.",
        "In Translation Results > Apply Translation."
      ]
    },
    "es": {
      "prompt": "¿Dónde cambias el tamaño de letra de origen y destino para esta vista?",
      "options": [
        "En File > Options > Translation Memories View > Font size.",
        "En Project Settings > Verification > QA Checker.",
        "En File > Options > Editor > Spelling.",
        "En Translation Results > Apply Translation."
      ]
    }
  },
  {
    "sourceId": "n2-207",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What does the Tell Me function allow you to do?",
      "options": [
        "Quickly finding and bringing up a specific option or feature.",
        "Confirm every pair in an alignment.",
        "Add a term with Forbidden status.",
        "Generate a return package without selecting files."
      ]
    },
    "es": {
      "prompt": "¿Qué puedes hacer con la función «Tell Me»?",
      "options": [
        "Encontrar y abrir rápidamente una opción o función.",
        "Confirmar todos los pares de una alineación.",
        "Añadir un término con el estado Prohibido.",
        "Generar un paquete de retorno sin seleccionar archivos."
      ]
    }
  },
  {
    "sourceId": "n2-208",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What is the keyboard shortcut for Tell Me?",
      "options": [
        "Alt+Q.",
        "Ctrl+O.",
        "Shift+Alt+A.",
        "F3."
      ]
    },
    "es": {
      "prompt": "¿Cuál es el atajo de «Tell Me»?",
      "options": [
        "Alt+Q.",
        "Ctrl+O.",
        "Mayús+Alt+A.",
        "F3."
      ]
    }
  },
  {
    "sourceId": "n2-209",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What does the side-by-side view of the Translation Memories view list?",
      "options": [
        "The translation units (TUs) in the TM.",
        "All termbase entries.",
        "The project’s target files.",
        "Verification messages for each document."
      ]
    },
    "es": {
      "prompt": "¿Qué enumera la vista en paralelo de Memorias de traducción?",
      "options": [
        "Las unidades de traducción de la memoria.",
        "Las fichas de todas las bases.",
        "Los archivos de destino del proyecto.",
        "Los mensajes de verificación de cada documento."
      ]
    }
  },
  {
    "sourceId": "n2-210",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Which key allows you to jump from one TU to the next?",
      "options": [
        "The Down key.",
        "Enter.",
        "F3.",
        "Home."
      ]
    },
    "es": {
      "prompt": "¿Con qué tecla puedes pasar a la siguiente unidad de traducción?",
      "options": [
        "Flecha abajo.",
        "Intro.",
        "F3.",
        "Inicio."
      ]
    }
  },
  {
    "sourceId": "n2-211",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Which window shows when the current TU was created and last modified, and by whom?",
      "options": [
        "The System Fields window, in the lower-right corner.",
        "Translation Results, above the Editor.",
        "Term Recognition, in the terminology pane.",
        "Verification Message Details, in the Editor."
      ]
    },
    "es": {
      "prompt": "¿Qué ventana indica quién creó y modificó la unidad, y cuándo?",
      "options": [
        "«System Fields», en la esquina inferior derecha.",
        "«Translation Results», encima del Editor.",
        "«Term Recognition», en el panel de terminología.",
        "«Verification Message Details», en el Editor."
      ]
    }
  },
  {
    "sourceId": "n2-213",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "By default, how many TUs does Trados Studio display per page?",
      "options": [
        "50.",
        "10.",
        "100.",
        "1,000."
      ]
    },
    "es": {
      "prompt": "¿Cuántas unidades de traducción muestra por defecto Studio por página?",
      "options": [
        "50.",
        "10.",
        "100.",
        "1.000."
      ]
    }
  },
  {
    "sourceId": "n2-214",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How can you change the number of TUs displayed per page?",
      "options": [
        "By selecting another value for TUs per Page in the ribbon.",
        "Change Font size in Options.",
        "Adjust the minimum match value.",
        "Run Commit Changes."
      ]
    },
    "es": {
      "prompt": "¿Cómo cambias el número de unidades que se ven por página?",
      "options": [
        "Cambiando «TUs per Page» en la cinta.",
        "Cambiando «Font size» en Options.",
        "Ajustando el mínimo de coincidencia.",
        "Ejecutando «Commit Changes»."
      ]
    }
  },
  {
    "sourceId": "n2-215",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What is the minimum and maximum number of TUs that can be displayed on one page?",
      "options": [
        "Between 10 and 1,000.",
        "From 1 to 50.",
        "From 25 to 500.",
        "From 100 to 5,000."
      ]
    },
    "es": {
      "prompt": "¿Cuál es el mínimo y el máximo de unidades que puedes ver por página?",
      "options": [
        "Entre 10 y 1.000.",
        "Entre 1 y 50.",
        "Entre 25 y 500.",
        "Entre 100 y 5.000."
      ]
    }
  },
  {
    "sourceId": "n2-216",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Which ribbon buttons allow you to move between pages?",
      "options": [
        "First Page, Previous Page, Next Page and Last Page.",
        "Previous Segment, Next Segment, Confirm and Verify.",
        "Connect, Disconnect, Import and Commit Changes.",
        "Add Files, Analyze Files, Finalize and Save Target As."
      ]
    },
    "es": {
      "prompt": "¿Qué botones de la cinta permiten navegar por las páginas?",
      "options": [
        "«First Page», «Previous Page», «Next Page» y «Last Page».",
        "«Previous Segment», «Next Segment», «Confirm» y «Verify».",
        "«Connect», «Disconnect», «Import» y «Commit Changes».",
        "«Add Files», «Analyze Files», «Finalize» y «Save Target As»."
      ]
    }
  },
  {
    "sourceId": "n2-217",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How are the TUs sorted?",
      "options": [
        "Chronologically: the oldest on the first page and the most recent on the last page.",
        "From newest to oldest.",
        "Alphabetically by source text.",
        "By match percentage, from highest to lowest."
      ]
    },
    "es": {
      "prompt": "¿En qué orden aparecen las unidades en la memoria?",
      "options": [
        "Cronológicamente, desde las más antiguas hasta las más recientes.",
        "Por fecha, desde las más recientes hasta las más antiguas.",
        "Por orden alfabético del texto de origen.",
        "Por porcentaje de coincidencia, de mayor a menor."
      ]
    }
  },
  {
    "sourceId": "n2-218",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How can you view the TUs that were added most recently?",
      "options": [
        "With the Last Page button.",
        "With First Page.",
        "With Analyze Files.",
        "With Search Concordance."
      ]
    },
    "es": {
      "prompt": "¿Cómo ves las unidades añadidas más recientemente?",
      "options": [
        "Con «Last Page».",
        "Con «First Page».",
        "Con «Analyze Files».",
        "Con «Search Concordance»."
      ]
    }
  },
  {
    "sourceId": "n2-219",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How can you move directly to a specific page (e.g., page 50)?",
      "options": [
        "By typing the page number into the page field and pressing Enter.",
        "Enter the number in TUs per Page and click Save.",
        "Select the unit date in System Fields.",
        "Enter the number in the alignment metadata."
      ]
    },
    "es": {
      "prompt": "¿Cómo vas directamente a una página concreta?",
      "options": [
        "Escribe su número en el campo de página y pulsa Intro.",
        "Escribe el número en «TUs per Page» y pulsa «Save».",
        "Selecciona la fecha de la unidad en «System Fields».",
        "Introduce el número en los metadatos de alineación."
      ]
    }
  },
  {
    "sourceId": "n2-220",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How can you find out how many TUs your TM contains?",
      "options": [
        "By clicking Settings in the ribbon (general information, including the TU count).",
        "Open Term Recognition and count detected entries.",
        "Open Analyze Files and look at the word count.",
        "Open System Fields and read the translation unit identifier."
      ]
    },
    "es": {
      "prompt": "¿Cómo averiguas cuántas unidades contiene tu memoria?",
      "options": [
        "Abre «Settings» en la cinta y consulta la información general.",
        "Abre «Term Recognition» y cuenta las entradas detectadas.",
        "Abre «Analyze Files» y consulta el número de palabras.",
        "Abre «System Fields» y consulta el identificador de la unidad."
      ]
    }
  },
  {
    "sourceId": "n2-222",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What happens to the background color of a TU when you start editing it? What does it mean?",
      "options": [
        "It changes to yellow, which means that the changes are pending.",
        "The unit is pending deletion.",
        "The changes are already final.",
        "The segment came from an alignment with medium confidence."
      ]
    },
    "es": {
      "prompt": "¿Qué significa el fondo amarillo al empezar a editar una unidad?",
      "options": [
        "Que las modificaciones están pendientes de aplicarse.",
        "Que la unidad está marcada para borrado.",
        "Que los cambios ya son definitivos.",
        "Que el segmento se obtuvo de una alineación de confianza media."
      ]
    }
  },
  {
    "sourceId": "n2-224",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How can you delete a TU?",
      "options": [
        "By right-clicking it and selecting Mark TU for Deletion.",
        "Select Remove From List on the translation memory.",
        "Click Clear Formatting in Editor.",
        "Select Disconnect in Alignment."
      ]
    },
    "es": {
      "prompt": "¿Cómo eliminas una unidad de traducción?",
      "options": [
        "Haz clic con el botón derecho y selecciona «Mark TU for Deletion».",
        "Selecciona «Remove From List» sobre la memoria.",
        "Pulsa «Clear Formatting» en el Editor.",
        "Selecciona «Disconnect» en la vista Alineación."
      ]
    }
  },
  {
    "sourceId": "n2-225",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What does a red background color in a TU mean?",
      "options": [
        "That its deletion is pending.",
        "It has pending edits but will be retained.",
        "The entire TM has already been deleted.",
        "The unit is a low-quality fuzzy match."
      ]
    },
    "es": {
      "prompt": "¿Qué significa el fondo rojo de una unidad?",
      "options": [
        "Que su eliminación está pendiente.",
        "Que tiene ediciones pendientes, pero se conservará.",
        "Que ya se ha eliminado la memoria completa.",
        "Que la unidad es una coincidencia parcial de baja calidad."
      ]
    }
  },
  {
    "sourceId": "n2-226",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Which ribbon command makes edits and deletions permanent?",
      "options": [
        "Commit Changes.",
        "Mark TU for Deletion.",
        "Disconnect.",
        "Remove From List."
      ]
    },
    "es": {
      "prompt": "¿Qué comando hace definitivas las modificaciones y eliminaciones?",
      "options": [
        "«Commit Changes».",
        "«Mark TU for Deletion».",
        "«Disconnect».",
        "«Remove From List»."
      ]
    }
  },
  {
    "sourceId": "n1-285",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "In which two situations is it especially useful to open several files at the same time?",
      "options": [
        " When you need to process a large number of small files. When there are cross-file repetitions, as you can adapt the repeated segments in ALL of the documents at the same time.",
        "When you only want to edit one TM entry.",
        "When the files must be aligned with previous translations.",
        "When you want to open TMs with different language pairs."
      ]
    },
    "es": {
      "prompt": "¿Cuándo resulta especialmente útil abrir varios archivos a la vez?",
      "options": [
        "Cuando hay muchos archivos pequeños o repeticiones entre archivos que quieres ajustar conjuntamente.",
        "Cuando solo quieres editar una ficha de memoria.",
        "Cuando los archivos deben alinearse con traducciones antiguas.",
        "Cuando quieres abrir memorias de distintas combinaciones de idiomas."
      ]
    }
  },
  {
    "sourceId": "n1-286",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "How are the documents displayed when you open several files at the same time?",
      "options": [
        "They are virtually merged, so that it feels like you are working on one coherent file.",
        "They appear in separate tabs without shared navigation.",
        "They become a permanent native file.",
        "They appear in Translation Memories as bilingual units."
      ]
    },
    "es": {
      "prompt": "¿Cómo aparecen en el Editor varios documentos abiertos a la vez?",
      "options": [
        "Se unen virtualmente y se muestran como un único documento continuo.",
        "Se muestran en una pestaña independiente sin navegación compartida.",
        "Se convierten en un archivo nativo permanente.",
        "Se muestran en la vista Memorias como unidades bilingües."
      ]
    }
  },
  {
    "sourceId": "n1-287",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What are the two indications that you have opened several files at the same time?",
      "options": [
        " The navigation pane shows the names of the files. Orange-coloured marker tags show the file names and indicate where one file ends and the next one starts.",
        "Exact matches turn red and the filename disappears.",
        "The TM is locked and comments appear at the end.",
        "A report opens for each file and navigation is disabled."
      ]
    },
    "es": {
      "prompt": "¿Qué dos señales indican que has abierto varios archivos juntos?",
      "options": [
        "Sus nombres aparecen en el panel y unas etiquetas naranjas marcan los límites entre archivos.",
        "Las coincidencias exactas se vuelven rojas y el nombre del archivo desaparece.",
        "La memoria se marca con un candado y aparecen comentarios al final.",
        "Se abre un informe por archivo y se desactiva la navegación."
      ]
    }
  },
  {
    "sourceId": "n1-288",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "When several files are opened at the same time, what happens if you click a file name in the navigation pane?",
      "options": [
        "You jump to the corresponding part of the virtually merged document.",
        "A package is created with that file.",
        "The Editor closes and the analysis report opens.",
        "The target file is generated immediately."
      ]
    },
    "es": {
      "prompt": "Si abres varios archivos juntos, ¿qué ocurre al pulsar un nombre en el panel de navegación?",
      "options": [
        "Saltas a ese archivo dentro del documento unido virtualmente.",
        "Se crea un paquete con ese archivo.",
        "Se cierra el Editor y se abre el informe de análisis.",
        "Se genera el archivo de destino inmediatamente."
      ]
    }
  },
  {
    "sourceId": "n1-289",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What happens to the virtually merged document when you close it?",
      "options": [
        "It is automatically split back into the original files.",
        "Studio retains one file and removes the individual ones.",
        "The result is stored as a new translation memory.",
        "A termbase is created from all the content."
      ]
    },
    "es": {
      "prompt": "Al cerrar el documento unido virtualmente, ¿qué sucede?",
      "options": [
        "Studio vuelve a separarlo automáticamente en los archivos originales.",
        "Studio conserva un solo archivo y elimina los archivos individuales.",
        "El resultado se guarda como una memoria nueva.",
        "Se crea una base terminológica con todo el contenido."
      ]
    }
  },
  {
    "sourceId": "n1-291",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What does a wrench icon in the fuzzy match value box indicate?",
      "options": [
        "That Trados Studio has tried to adapt the fuzzy match automatically.",
        "The segment contains invalid formatting tags.",
        "The match is locked through PerfectMatch.",
        "The connection to the TM is unavailable."
      ]
    },
    "es": {
      "prompt": "¿Qué significa una llave inglesa junto al porcentaje de similitud?",
      "options": [
        "Studio ha intentado adaptar automáticamente la coincidencia parcial.",
        "El segmento tiene etiquetas de formato erróneas.",
        "La coincidencia está bloqueada mediante PerfectMatch.",
        "La conexión con la memoria no funciona."
      ]
    }
  },
  {
    "sourceId": "n1-292",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What do we call a fuzzy match that Trados Studio has adapted automatically?",
      "options": [
        "A repaired fuzzy match.",
        "A context match.",
        "A terminology match.",
        "A PerfectMatch hit."
      ]
    },
    "es": {
      "prompt": "¿Cómo se denomina una coincidencia parcial adaptada automáticamente?",
      "options": [
        "Coincidencia parcial reparada.",
        "Coincidencia de contexto.",
        "Coincidencia terminológica.",
        "Coincidencia PerfectMatch."
      ]
    }
  },
  {
    "sourceId": "n1-294",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What does Trados Studio use to adapt fuzzy matches automatically?",
      "options": [
        "Artificial intelligence.",
        "The spell checker.",
        "The Number Verifier.",
        "Track Changes."
      ]
    },
    "es": {
      "prompt": "¿Qué utiliza Studio para adaptar automáticamente coincidencias parciales?",
      "options": [
        "Inteligencia artificial.",
        "El corrector ortográfico.",
        "El verificador de números.",
        "El control de cambios."
      ]
    }
  },
  {
    "sourceId": "n1-295",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What does the quality of fuzzy match repair depend on?",
      "options": [
        "The size of the TM: the bigger the TM, the more data is available for the AI to work with.",
        "The colour of the segment status icon.",
        "Whether the final file is saved as Word or PDF.",
        "The number of paragraphs merged before saving."
      ]
    },
    "es": {
      "prompt": "¿De qué depende la calidad de la reparación de coincidencias parciales?",
      "options": [
        "Del tamaño de la memoria, porque una memoria mayor ofrece más datos.",
        "Del color del indicador de estado del segmento.",
        "De si el archivo final se guarda como Word o PDF.",
        "Del número de párrafos que se fusionan antes de guardar."
      ]
    }
  },
  {
    "sourceId": "n1-297",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "How are auto-propagated segments marked?",
      "options": [
        "As a 100% match, but with a different shade of green.",
        "As red fuzzy matches.",
        "As verification notes without a percentage.",
        "As locked segments marked PM."
      ]
    },
    "es": {
      "prompt": "¿Cómo se marcan los segmentos autopropagados?",
      "options": [
        "Como coincidencias del 100 %, pero con otro tono de verde.",
        "Como coincidencias parciales de color rojo.",
        "Como notas de verificación sin porcentaje.",
        "Como segmentos bloqueados con «PM»."
      ]
    }
  },
  {
    "sourceId": "n1-298",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Why are auto-propagated segments NOT confirmed by default?",
      "options": [
        "To alert the translator that the segment might have to be translated differently, depending on the context.",
        "TMs do not support confirming exact matches.",
        "QuickPlace must first regenerate the formatting.",
        "They can only be confirmed after exporting a package."
      ]
    },
    "es": {
      "prompt": "¿Por qué no se confirman por defecto los segmentos autopropagados?",
      "options": [
        "Para que compruebes si el nuevo contexto exige una traducción diferente.",
        "Porque la memoria no admite confirmaciones de coincidencias exactas.",
        "Porque QuickPlace debe volver a generar los formatos primero.",
        "Porque solo pueden confirmarse después de exportar un paquete."
      ]
    }
  },
  {
    "sourceId": "n1-299",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Which ribbon group allows you to insert commonly used special characters?",
      "options": [
        "The QuickInsert group.",
        "QuickPlace.",
        "Verification.",
        "Alignment Navigation."
      ]
    },
    "es": {
      "prompt": "¿Qué grupo de la cinta permite insertar caracteres especiales habituales?",
      "options": [
        "«QuickInsert».",
        "«QuickPlace».",
        "«Verification».",
        "«Alignment Navigation»."
      ]
    }
  },
  {
    "sourceId": "n1-300",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What is an alternative way of handling special characters in a segment?",
      "options": [
        "Copying the entire source segment into the target cell (Ctrl+Ins) and translating around the special characters.",
        "Run QA and accept spelling suggestions.",
        "Export the characters to a termbase and import them as a TM.",
        "Confirm the empty segment and load a return package."
      ]
    },
    "es": {
      "prompt": "¿Qué otra forma hay de conservar caracteres especiales en un segmento?",
      "options": [
        "Copia el origen al destino con Ctrl+Insert y traduce el texto que rodea los caracteres.",
        "Ejecuta QA y acepta las sugerencias del verificador ortográfico.",
        "Exporta los caracteres a una base y vuelve a importarlos como memoria.",
        "Confirma el segmento vacío y carga un paquete de retorno."
      ]
    }
  },
  {
    "sourceId": "n1-301",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Why is it a problem to leave a spelling mistake in a source segment?",
      "options": [
        "Because the mistake will be stored in the TM, so a future corrected version of the sentence will NOT be recognized as a 100% match.",
        "A typo prevents Studio from saving the target file.",
        "Typos turn concordance results into forbidden terms.",
        "A typo removes Word tracked changes."
      ]
    },
    "es": {
      "prompt": "¿Por qué conviene corregir una errata del segmento de origen?",
      "options": [
        "Si se guarda en la memoria, una versión futura corregida no obtendrá una coincidencia del 100 %.",
        "Una errata impide que Studio guarde el archivo de destino.",
        "Las erratas convierten las concordancias en términos prohibidos.",
        "Una errata borra los cambios de revisión de Word."
      ]
    }
  },
  {
    "sourceId": "n1-303",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What should you do if the Edit Source command is greyed out?",
      "options": [
        "Enabling source editing in the Project Settings.",
        "Disable Check for repeated words in QA.",
        "Rename the translation memory.",
        "Open the native document preview."
      ]
    },
    "es": {
      "prompt": "¿Qué haces si «Edit Source» está desactivado?",
      "options": [
        "Habilitas la edición del origen en «Project Settings».",
        "Desactivas «Check for repeated words» en QA.",
        "Cambias el nombre de la memoria.",
        "Abres una vista previa del documento nativo."
      ]
    }
  },
  {
    "sourceId": "n1-304",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "How is a source segment marked while it is editable?",
      "options": [
        "With a yellow outline.",
        "With a green padlock.",
        "With a wavy red underline.",
        "With a blue note icon."
      ]
    },
    "es": {
      "prompt": "¿Cómo se indica que el segmento de origen está en modo edición?",
      "options": [
        "Con un contorno amarillo.",
        "Con un candado verde.",
        "Con una línea ondulada roja.",
        "Con un icono de nota azul."
      ]
    }
  },
  {
    "sourceId": "n1-308",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Why should you double-check the position of the mouse pointer before splitting a segment?",
      "options": [
        "Because unwanted splits are difficult to undo.",
        "The verifier severity could change.",
        "The pointer automatically confirms any new unit.",
        "The project language order might change."
      ]
    },
    "es": {
      "prompt": "¿Por qué conviene comprobar dónde está el puntero antes de dividir un segmento?",
      "options": [
        "Porque es difícil deshacer una división no deseada.",
        "Porque puede cambiar el nivel de gravedad del verificador.",
        "Porque el puntero confirma automáticamente cualquier nueva unidad.",
        "Porque el orden de los idiomas del proyecto podría cambiar."
      ]
    }
  },
  {
    "sourceId": "n1-309",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "If you split segment 8, what will the new segment numbers be?",
      "options": [
        "8a and 8b.",
        "8 and 9.",
        "7a and 7b.",
        "8.1 and 8.2."
      ]
    },
    "es": {
      "prompt": "Si divides el segmento 8, ¿qué números tendrán los nuevos segmentos?",
      "options": [
        "8a y 8b.",
        "8 y 9.",
        "7a y 7b.",
        "8.1 y 8.2."
      ]
    }
  },
  {
    "sourceId": "n1-311",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Which is more common, splitting segments or merging segments?",
      "options": [
        "Merging segments.",
        "Splitting segments.",
        "Both operations are always equally common.",
        "Locking segments with PerfectMatch."
      ]
    },
    "es": {
      "prompt": "¿Qué suele ser más común, dividir segmentos o unirlos?",
      "options": [
        "Unir segmentos.",
        "Dividir segmentos.",
        "Ambas operaciones son siempre igual de frecuentes.",
        "Bloquear segmentos mediante PerfectMatch."
      ]
    }
  },
  {
    "sourceId": "n1-312",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "In which situations may merging segments be necessary?",
      "options": [
        " When your target language requires the information to be presented in a different order. For stylistic reasons.",
        "When you want to detect forbidden terminology.",
        "When you need to commit pending TM changes.",
        "When you want to export the analysis report to Excel."
      ]
    },
    "es": {
      "prompt": "¿Cuándo puede ser necesario unir segmentos?",
      "options": [
        "Cuando el idioma meta requiere otro orden de la información o por razones de estilo.",
        "Cuando quieres detectar términos prohibidos.",
        "Cuando necesitas confirmar los cambios pendientes de una memoria.",
        "Cuando vas a exportar el informe de análisis a Excel."
      ]
    }
  },
  {
    "sourceId": "n2-229",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Why is it useful to display only TUs that contain a particular string?",
      "options": [
        "To make sure, for example, that a specific term has been translated correctly and consistently.",
        "To generate the target file in its original format.",
        "To select the NMT provider without opening Project Settings.",
        "To create a return package automatically."
      ]
    },
    "es": {
      "prompt": "¿Por qué conviene filtrar las unidades por la presencia de una cadena?",
      "options": [
        "Para comprobar si un término se ha traducido correctamente y de forma coherente.",
        "Para generar el archivo de destino en su formato original.",
        "Para elegir el proveedor neuronal sin abrir Project Settings.",
        "Para crear un paquete de retorno automáticamente."
      ]
    }
  },
  {
    "sourceId": "n2-230",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How can you display only the TUs that contain a particular string in the source segments?",
      "options": [
        "By typing the string in the Source Text field and clicking Perform Search or pressing Enter.",
        "Type it in Target Text and click Commit Changes.",
        "Type it in Project and generate a report.",
        "Type it in QA Checker and choose Verify Files."
      ]
    },
    "es": {
      "prompt": "¿Cómo filtras las unidades por una cadena del segmento de origen?",
      "options": [
        "Escríbela en «Source Text» y pulsa «Perform Search» o Intro.",
        "Escríbela en «Target Text» y pulsa «Commit Changes».",
        "Escríbela en el campo Proyecto y genera un informe.",
        "Escríbela en QA Checker y elige «Verify Files»."
      ]
    }
  },
  {
    "sourceId": "n2-231",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How can you display only the TUs that contain a particular string in the target segments?",
      "options": [
        "By typing the string in the Target Text field.",
        "Type it in Source Text.",
        "Type it in TUs per Page.",
        "Type it in System Fields."
      ]
    },
    "es": {
      "prompt": "¿Cómo filtras las unidades por una cadena de destino?",
      "options": [
        "Escribe la cadena en «Target Text».",
        "Escríbela en «Source Text».",
        "Escríbela en «TUs per Page».",
        "Escríbela en «System Fields»."
      ]
    }
  },
  {
    "sourceId": "n2-233",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Which keyboard shortcut opens the Find and Replace window with the Find tab?",
      "options": [
        "Ctrl+F.",
        "Ctrl+H.",
        "Ctrl+O.",
        "F3."
      ]
    },
    "es": {
      "prompt": "¿Qué atajo abre «Find and Replace» con la pestaña Buscar?",
      "options": [
        "Ctrl+F.",
        "Ctrl+H.",
        "Ctrl+O.",
        "F3."
      ]
    }
  },
  {
    "sourceId": "n2-234",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "When you filter the TUs for a particular string, how many matching units are listed by default?",
      "options": [
        "The first 50; the rest can be accessed with Next Page.",
        "The first 10, followed by Last Page.",
        "All of them, without pagination.",
        "The first 1,000, with no way to move on."
      ]
    },
    "es": {
      "prompt": "Tras filtrar las unidades por una cadena, ¿cuántas se muestran por defecto?",
      "options": [
        "Las primeras 50. Puedes avanzar con «Next Page».",
        "Las primeras 10, seguidas de «Last Page».",
        "Todas juntas, sin paginación.",
        "Las primeras 1.000, sin opción de avanzar."
      ]
    }
  },
  {
    "sourceId": "n2-236",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Which keyboard shortcut opens the Find and Replace window with the Replace tab selected?",
      "options": [
        "Ctrl+H.",
        "Ctrl+F.",
        "Ctrl+S.",
        "F8."
      ]
    },
    "es": {
      "prompt": "¿Qué atajo abre «Find and Replace» en la pestaña Reemplazar?",
      "options": [
        "Ctrl+H.",
        "Ctrl+F.",
        "Ctrl+S.",
        "F8."
      ]
    }
  },
  {
    "sourceId": "n2-237",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "In the Find and Replace window, how do you specify whether you want to replace in the source or in the target segments?",
      "options": [
        "By selecting Source or Target.",
        "Enable Match case.",
        "Change TUs per Page.",
        "Click Last Page."
      ]
    },
    "es": {
      "prompt": "¿Cómo indicas si quieres reemplazar en los segmentos de origen o en los de destino?",
      "options": [
        "Seleccionando «Source» o «Target».",
        "Activando «Match case».",
        "Cambiando «TUs per Page».",
        "Pulsando «Last Page»."
      ]
    }
  },
  {
    "sourceId": "n2-238",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Why should you select Match case when replacing a term?",
      "options": [
        "Because instances with an initial upper-case letter would need a separate replace operation.",
        "To replace all inflected forms automatically.",
        "To search in the termbase as well.",
        "To include pages that are not currently visible."
      ]
    },
    "es": {
      "prompt": "¿Para qué se usa «Match case» al sustituir un término?",
      "options": [
        "Para tratar por separado las formas con mayúscula inicial.",
        "Para sustituir cualquier forma flexionada automáticamente.",
        "Para buscar texto también en la base terminológica.",
        "Para incluir páginas que no están visibles."
      ]
    }
  },
  {
    "sourceId": "n2-239",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What does Replace All replace?",
      "options": [
        "ALL the units on the current page.",
        "Only the active unit.",
        "All open TMs.",
        "All units on all pages."
      ]
    },
    "es": {
      "prompt": "¿Hasta dónde llega «Replace All» en este flujo de mantenimiento de memorias?",
      "options": [
        "A todas las unidades de la página actual.",
        "Solo a la unidad activa.",
        "A todas las memorias abiertas.",
        "A todas las unidades de todas las páginas."
      ]
    }
  },
  {
    "sourceId": "n2-241",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What happens after you commit the changes of a replace operation?",
      "options": [
        "You are automatically moved on to the next set of matching units.",
        "Studio closes the TM and opens the project window.",
        "The changes become Word comments.",
        "The filter clears and all open TMs are loaded."
      ]
    },
    "es": {
      "prompt": "¿Qué ocurre al aplicar los cambios definitivos de una sustitución?",
      "options": [
        "Studio te lleva al conjunto siguiente de unidades coincidentes.",
        "Studio cierra la memoria y abre la ventana del proyecto.",
        "Se convierten los cambios en comentarios de Word.",
        "El filtro se borra y se cargan todas las memorias abiertas."
      ]
    }
  },
  {
    "sourceId": "n2-242",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Why might it be better NOT to increase the number of units shown per page when replacing terms?",
      "options": [
        "Because a limited number of units per page gives you better control, as it is easier to verify the units before committing the changes.",
        "A small page increases the matching threshold.",
        "Large pages disable the spell checker.",
        "Changes are only saved when exactly ten units are shown."
      ]
    },
    "es": {
      "prompt": "¿Por qué puede convenir mostrar pocas unidades por página al reemplazar términos?",
      "options": [
        "Así es más fácil revisar cada lote antes de aplicar los cambios de forma definitiva.",
        "Porque una página con pocas unidades amplía el umbral de coincidencia.",
        "Porque las páginas grandes desactivan el corrector ortográfico.",
        "Porque los cambios solo se guardan cuando hay diez unidades."
      ]
    }
  },
  {
    "sourceId": "n2-244",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What is recommended for complex plural forms (e.g., goose/geese)?",
      "options": [
        "Selecting Match whole word and running a separate replace operation for the plural forms.",
        "Disable Match whole word and replace all substrings together.",
        "Run Apply PerfectMatch to transfer earlier forms.",
        "Move all matches to a termbase."
      ]
    },
    "es": {
      "prompt": "¿Qué se recomienda para plurales irregulares como «goose/geese»?",
      "options": [
        "Activar «Match whole word» y ejecutar una sustitución aparte para el plural.",
        "Desactivar «Match whole word» y sustituir todos los fragmentos a la vez.",
        "Ejecutar «Apply PerfectMatch» para transferir las formas previas.",
        "Mover todas las coincidencias a una base terminológica."
      ]
    }
  },
  {
    "sourceId": "n2-245",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "When searching for TUs, which checkbox allows you to distinguish between upper-case and lower-case forms?",
      "options": [
        "Case sensitive.",
        "Match whole word.",
        "Add alignment metadata.",
        "Use Settings from."
      ]
    },
    "es": {
      "prompt": "¿Qué casilla distingue entre mayúsculas y minúsculas al buscar unidades?",
      "options": [
        "«Case sensitive».",
        "«Match whole word».",
        "«Add alignment metadata».",
        "«Use Settings from»."
      ]
    }
  },
  {
    "sourceId": "n2-246",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Let us suppose that you have replaced ALL instances of a string and then search for that string. Why is the side-by-side view empty?",
      "options": [
        "Because there are no more matching units to display (it does NOT mean that the TM is empty).",
        "The replacement deleted the entire TM.",
        "The edited units were moved into the project.",
        "The search is waiting for machine translation."
      ]
    },
    "es": {
      "prompt": "Tras sustituir todas las apariciones de una cadena, ¿por qué aparece vacía la vista si vuelves a buscarla?",
      "options": [
        "Porque ninguna unidad coincide ya con la búsqueda, aunque la memoria conserva su contenido.",
        "Porque la sustitución ha eliminado toda la memoria.",
        "Porque las unidades cambiadas se han movido al proyecto.",
        "Porque la búsqueda está esperando una traducción automática."
      ]
    }
  },
  {
    "sourceId": "n2-247",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How can you redisplay ALL the units of the TM after a search?",
      "options": [
        "By deleting the string from the search field and clicking Perform Search again.",
        "Click Mark TU for Deletion before searching.",
        "Set TUs per Page to its maximum and save.",
        "Select Case sensitive and retain the original filter."
      ]
    },
    "es": {
      "prompt": "¿Cómo vuelves a mostrar todas las unidades después de buscar?",
      "options": [
        "Borras la cadena del campo y vuelves a pulsar «Perform Search».",
        "Pulsas «Mark TU for Deletion» antes de buscar.",
        "Subes «TUs per Page» al máximo y guardas.",
        "Seleccionas «Case sensitive» y mantienes el filtro original."
      ]
    }
  },
  {
    "sourceId": "n2-249",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How can these risks be minimized?",
      "options": [
        "By running separate replace operations for things like singular/plural and compound forms.",
        "Use the maximum units per page and commit without review.",
        "Always use Replace All with partial word matching.",
        "Apply the same replacement to source and target each time."
      ]
    },
    "es": {
      "prompt": "¿Cómo puedes reducir el riesgo al sustituir texto en varias unidades de memoria?",
      "options": [
        "Haciendo operaciones separadas para singular, plural y formas compuestas.",
        "Usando el número máximo de unidades por página y aplicando sin revisar.",
        "Usando siempre «Replace All» con coincidencia parcial de palabras.",
        "Aplicando la misma sustitución a origen y destino en cada operación."
      ]
    }
  },
  {
    "sourceId": "n2-250",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Which TM maintenance features are introduced in the advanced course?",
      "options": [
        "Filtering and batch edit and delete operations.",
        "Checking deadlines and creating return packages.",
        "Native preview and saving target files.",
        "Auto-propagation in Editor and spelling verification."
      ]
    },
    "es": {
      "prompt": "¿Qué funciones de mantenimiento presenta el curso avanzado?",
      "options": [
        "Filtros y operaciones de edición y borrado por lotes.",
        "Comprobación de plazos y creación de paquetes de retorno.",
        "Vista previa nativa y guardado de documentos de destino.",
        "Autopropagación en el Editor y verificación ortográfica."
      ]
    }
  },
  {
    "sourceId": "n2-253",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Which ribbon command allows you to open a file in review mode?",
      "options": [
        "Open for Review.",
        "Open for Translation.",
        "Open Alignment.",
        "Open Project Package."
      ]
    },
    "es": {
      "prompt": "¿Qué comando permite abrir un archivo en modo revisión?",
      "options": [
        "«Open for Review».",
        "«Open for Translation».",
        "«Open Alignment».",
        "«Open Project Package»."
      ]
    }
  },
  {
    "sourceId": "n2-254",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "When you double-click a file, in which mode does it open?",
      "options": [
        "In translation mode.",
        "Review mode.",
        "Alignment mode.",
        "Batch verification mode."
      ]
    },
    "es": {
      "prompt": "¿En qué modo se abre un archivo al hacer doble clic en él?",
      "options": [
        "Modo de traducción.",
        "Modo de revisión.",
        "Modo de alineación.",
        "Modo de verificación por lotes."
      ]
    }
  },
  {
    "sourceId": "n2-255",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How is the Editor layout different when a file is opened for review?",
      "options": [
        "The document is shown on top and the Translation Results window at the bottom.",
        "Translation Results appears above the document.",
        "The document opens in Alignment, with the TM in a separate window.",
        "The document is hidden and only verification warnings are shown."
      ]
    },
    "es": {
      "prompt": "¿Cómo cambia el Editor al abrir un archivo para revisión?",
      "options": [
        "El documento aparece arriba y «Translation Results» abajo.",
        "«Translation Results» aparece arriba y el documento abajo.",
        "El documento se abre en Alineación, con la memoria en otra ventana.",
        "Se oculta el documento y solo se muestran los avisos de verificación."
      ]
    }
  },
  {
    "sourceId": "n1-313",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "When selecting the segments that you want to merge, where must the mouse pointer be?",
      "options": [
        "Over the column on the left that contains the segment numbers.",
        "Over the target cell.",
        "Over the match percentage.",
        "In Translation Results."
      ]
    },
    "es": {
      "prompt": "¿Dónde sitúas el puntero al seleccionar los segmentos que quieres unir?",
      "options": [
        "En la columna izquierda de números de segmento.",
        "En la celda de destino.",
        "En el porcentaje de coincidencia.",
        "En la ventana «Translation Results»."
      ]
    }
  },
  {
    "sourceId": "n1-314",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "If you merge segments 9 and 10, what happens to segment number 10?",
      "options": [
        "It disappears.",
        "It becomes 9b.",
        "It stays and 9 disappears.",
        "Both are renumbered to 11."
      ]
    },
    "es": {
      "prompt": "Al unir los segmentos 9 y 10, ¿qué pasa con el número 10?",
      "options": [
        "Desaparece.",
        "Pasa a ser 9b.",
        "Se conserva y se elimina el 9.",
        "Los dos se renumeran como 11."
      ]
    }
  },
  {
    "sourceId": "n1-315",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Why can certain segments NOT be merged by default?",
      "options": [
        "Because they are separated by a hard return, i.e., they occur in different structural elements.",
        "They contain the same formatting tag.",
        "They have different match percentages.",
        "They were translated with different NMT providers."
      ]
    },
    "es": {
      "prompt": "¿Por qué algunos segmentos no se pueden unir por defecto?",
      "options": [
        "Porque tienen un salto de párrafo entre ellos y pertenecen a elementos estructurales distintos.",
        "Porque contienen la misma etiqueta de formato.",
        "Porque tienen porcentajes de similitud distintos.",
        "Porque se han traducido con distintos proveedores de NMT."
      ]
    }
  },
  {
    "sourceId": "n1-316",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Where can you tell that two segments belong to different paragraphs?",
      "options": [
        "In the structure information column (both segments are marked with a P).",
        "In the match percentage column.",
        "In the Term Recognition window.",
        "In the TM’s Usage field."
      ]
    },
    "es": {
      "prompt": "¿Dónde compruebas que dos segmentos pertenecen a párrafos distintos?",
      "options": [
        "En la columna de información estructural, donde aparecen las marcas P.",
        "En la columna de porcentajes de coincidencia.",
        "En el panel de reconocimientos terminológicos.",
        "En el campo «Usage» de la memoria."
      ]
    }
  },
  {
    "sourceId": "n1-317",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What are two typical causes of sentences broken up by hard returns?",
      "options": [
        " Sloppy source document editing. The conversion of a PDF document into MS Word format.",
        "Pre-translation and auto-save.",
        "TM lookup and editing termbase entries.",
        "Number verification and concordance search."
      ]
    },
    "es": {
      "prompt": "¿Qué dos situaciones suelen introducir saltos de párrafo en mitad de una frase?",
      "options": [
        "La edición descuidada del original y la conversión de PDF a Word.",
        "La pretraducción y el guardado automático.",
        "La búsqueda en memoria y la edición de fichas de términos.",
        "La verificación de números y la búsqueda de concordancia."
      ]
    }
  },
  {
    "sourceId": "n1-318",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Which project setting allows you to merge segments separated by a hard return?",
      "options": [
        "Enable merging segments across paragraphs.",
        "Allow source editing.",
        "Auto-propagate exact matches.",
        "Check for forgotten and empty translations."
      ]
    },
    "es": {
      "prompt": "¿Qué ajuste permite unir segmentos separados por un salto de párrafo?",
      "options": [
        "«Enable merging segments across paragraphs».",
        "«Allow source editing».",
        "«Auto-propagate exact matches».",
        "«Check for forgotten and empty translations»."
      ]
    }
  },
  {
    "sourceId": "n1-319",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Which option must be activated before you can select Enable merging segments across paragraphs?",
      "options": [
        "Allow source editing.",
        "Auto-Insert Tags.",
        "Retain Studio target comments in target file.",
        "Check for multiple spaces."
      ]
    },
    "es": {
      "prompt": "¿Qué opción debes activar antes de poder permitir la unión entre párrafos?",
      "options": [
        "«Allow source editing».",
        "«Auto-Insert Tags».",
        "«Retain Studio target comments in target file».",
        "«Check for multiple spaces»."
      ]
    }
  },
  {
    "sourceId": "n1-320",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "How can segmentation discrepancies affect TM leverage?",
      "options": [
        "They degrade it: if the TM stores the full sentence and your segment contains only part of it, you are likely to get a low fuzzy match or NO match at all.",
        "They turn fuzzy matches into exact matches.",
        "They activate PerfectMatch for every segment.",
        "They prevent only suggestions from the NMT engine."
      ]
    },
    "es": {
      "prompt": "¿Cómo afectan las discrepancias de segmentación al aprovechamiento de la memoria?",
      "options": [
        "Pueden reducir una coincidencia a un porcentaje muy bajo o hacer que no haya ninguna.",
        "Convierten las coincidencias parciales en exactas.",
        "Activan PerfectMatch en todos los segmentos.",
        "Impiden solo las sugerencias del motor neuronal."
      ]
    }
  },
  {
    "sourceId": "n1-321",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "When you process a PDF document in Trados Studio, what happens to it in the background?",
      "options": [
        "It is automatically converted to MS Word. This is why the preview opens in MS Word, NOT in a PDF viewer.",
        "It converts it to SDLTM and opens the preview in Translation Memories.",
        "It converts it to PowerPoint and previews it there.",
        "It keeps the PDF and previews it in a PDF viewer."
      ]
    },
    "es": {
      "prompt": "Al procesar un PDF en el flujo descrito, ¿qué hace Studio en segundo plano?",
      "options": [
        "Lo convierte a Word, por eso la vista previa se abre en Word.",
        "Lo convierte en SDLTM y abre la vista previa en Memorias.",
        "Lo convierte a PowerPoint y abre la vista previa en esa aplicación.",
        "Lo mantiene como PDF y abre el visor de PDF."
      ]
    }
  },
  {
    "sourceId": "n1-322",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "In a virtually merged document, which document is the preview generated for?",
      "options": [
        "For the document in which your mouse pointer is placed (there is NO merged preview).",
        "The first project file in every case.",
        "The last file regardless of selection.",
        "All the files as one document."
      ]
    },
    "es": {
      "prompt": "Si trabajas con archivos unidos virtualmente, ¿de cuál se genera la vista previa?",
      "options": [
        "Del archivo en el que está situado el puntero.",
        "Del primer archivo del proyecto, en todos los casos.",
        "Del último archivo, sin importar la selección.",
        "Del conjunto de archivos como un documento único."
      ]
    }
  },
  {
    "sourceId": "n1-323",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "For which kind of files is it especially important to look at the document itself?",
      "options": [
        "Files where the presentation of the material is paramount, such as PowerPoint files.",
        "In TMs where you are only changing a usage filter.",
        "In analysis reports with a single percentage.",
        "In QA profiles without translatable content."
      ]
    },
    "es": {
      "prompt": "¿Cuándo es especialmente importante mirar el documento original?",
      "options": [
        "En archivos donde la presentación es esencial, como PowerPoint.",
        "En memorias donde solo cambias un filtro de uso.",
        "En informes de análisis con un único porcentaje.",
        "En perfiles de verificación sin contenido traducible."
      ]
    }
  },
  {
    "sourceId": "n1-324",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What is the best way to use the real-time preview?",
      "options": [
        "With two screens, moving the Preview window to the second screen.",
        "Close the Editor after each confirmation.",
        "Export a new Word preview for every segment.",
        "Enable review mode and hide the source."
      ]
    },
    "es": {
      "prompt": "¿Cómo recomienda el curso usar la vista previa en tiempo real?",
      "options": [
        "Con dos pantallas, llevando la ventana «Preview» a la segunda.",
        "Cerrando el Editor tras cada confirmación.",
        "Exportando una nueva vista previa a Word en cada segmento.",
        "Activando el modo de revisión y ocultando el original."
      ]
    }
  },
  {
    "sourceId": "n1-325",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Why is a segment that only contains a number automatically pre-translated?",
      "options": [
        "Because numbers are recognized as automated translations (AT icon).",
        "All numbers are retrieved as exact TM matches.",
        "Terminology Verifier inserts every number on opening the file.",
        "PerfectMatch turns them into locked text."
      ]
    },
    "es": {
      "prompt": "¿Por qué se pretraduce automáticamente un segmento que solo contiene un número?",
      "options": [
        "Porque los números se reconocen y se procesan como traducción automática, con indicador AT.",
        "Porque todos los números se recuperan como coincidencias exactas de la memoria.",
        "Porque Terminology Verifier introduce todos los números al abrir el archivo.",
        "Porque se convierten en texto bloqueado mediante PerfectMatch."
      ]
    }
  },
  {
    "sourceId": "n1-326",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What happens to the other number-only segments when you confirm a number-only segment?",
      "options": [
        "They are automatically pre-translated.",
        "They are locked against changes.",
        "They remain untranslated until the report opens.",
        "They are moved into the glossary for approval."
      ]
    },
    "es": {
      "prompt": "Al confirmar un segmento compuesto solo por un número, ¿qué pasa con los demás segmentos que solo contienen números?",
      "options": [
        "Se pretraducen automáticamente.",
        "Se bloquean para impedir cambios.",
        "Se dejan sin traducir hasta abrir el informe.",
        "Se trasladan al glosario para su aprobación."
      ]
    }
  },
  {
    "sourceId": "n1-327",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Which segments are NOT changed by auto-propagation by default?",
      "options": [
        " Segments that have been confirmed. Segments that are located above the current segment.",
        "Draft segments below the current segment.",
        "Target segments not yet pre-translated.",
        "Repeated segments below the current segment."
      ]
    },
    "es": {
      "prompt": "¿Qué segmentos no cambia por defecto la autopropagación?",
      "options": [
        "Los ya confirmados y los que están por encima del segmento actual.",
        "Los borradores posteriores al segmento actual.",
        "Los segmentos del archivo de destino que aún no se han pretraducido.",
        "Los segmentos repetidos después del actual."
      ]
    }
  },
  {
    "sourceId": "n1-328",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Where can you change the auto-propagation settings?",
      "options": [
        "In File > Options > Editor > Auto-propagation.",
        "File > Options > Editor > Spelling.",
        "Project Settings > Verification > QA Checker.",
        "Project Settings > File Types > Common."
      ]
    },
    "es": {
      "prompt": "¿Dónde cambias las opciones de autopropagación?",
      "options": [
        "File > Options > Editor > Auto-propagation.",
        "File > Options > Editor > Spelling.",
        "Project Settings > Verification > QA Checker.",
        "Project Settings > File Types > Common."
      ]
    }
  },
  {
    "sourceId": "n1-329",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Which two check boxes ensure that ALL repeated segments are adapted regardless of their confirmation status?",
      "options": [
        "Auto-propagate exact matches to confirmed segments and Confirm segment after auto-propagating an exact match.",
        "Allow source editing and Enable merging segments across paragraphs.",
        "Track Changes and Show Markup.",
        "Check for multiple spaces and Longer by (%)."
      ]
    },
    "es": {
      "prompt": "¿Qué dos casillas permiten actualizar todas las repeticiones aunque estén confirmadas?",
      "options": [
        "«Auto-propagate exact matches to confirmed segments» y «Confirm segment after auto-propagating an exact match».",
        "«Allow source editing» y «Enable merging segments across paragraphs».",
        "«Track Changes» y «Show Markup».",
        "«Check for multiple spaces» y «Longer by (%)»."
      ]
    }
  },
  {
    "sourceId": "n1-330",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What is the default value of the Auto-propagate from dropdown list?",
      "options": [
        "Next segment in document.",
        "First segment in document.",
        "Last segment in document.",
        "All segments in project."
      ]
    },
    "es": {
      "prompt": "¿Qué valor tiene por defecto «Auto-propagate from»?",
      "options": [
        "«Next segment in document».",
        "«First segment in document».",
        "«Last segment in document».",
        "«All segments in project»."
      ]
    }
  },
  {
    "sourceId": "n1-331",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Which value of the Auto-propagate from dropdown list makes auto-propagation also adapt the segments above the current one?",
      "options": [
        "First segment in document.",
        "Next segment in document.",
        "Last segment in document.",
        "Not translated."
      ]
    },
    "es": {
      "prompt": "¿Qué valor permite autopropagar también a segmentos anteriores?",
      "options": [
        "«First segment in document».",
        "«Next segment in document».",
        "«Last segment in document».",
        "«Not translated»."
      ]
    }
  },
  {
    "sourceId": "n1-333",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What is a possible drawback of auto-propagating to ALL repeated segments?",
      "options": [
        "That a repeated segment may have to be translated differently due to a change in context.",
        "An occurrence may lose its associated TM permanently.",
        "Approved termbase entries may be duplicated.",
        "The document language pair might be reversed."
      ]
    },
    "es": {
      "prompt": "¿Qué riesgo tiene autopropagar a todos los segmentos repetidos?",
      "options": [
        "Que una aparición necesite otra traducción por el contexto.",
        "Que se eliminen las memorias del proyecto.",
        "Que se dupliquen las fichas terminológicas aprobadas.",
        "Que se invierta la combinación de idiomas del documento."
      ]
    }
  },
  {
    "sourceId": "n1-334",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Let us assume that you need the same translation for nine out of ten repeated segments, but the last occurrence needs a different one. What should you do?",
      "options": [
        "Locking that segment (Ctrl+L), so that it is unaffected by auto-propagation.",
        "Confirm it and enable auto-propagation to confirmed segments.",
        "Delete the source and confirm the empty segment.",
        "Change the target language of that segment."
      ]
    },
    "es": {
      "prompt": "Si nueve repeticiones admiten la misma traducción y una necesita otra, ¿qué haces con la excepción?",
      "options": [
        "Bloquéala con Ctrl+L para que quede fuera de la autopropagación.",
        "Confírmala y activa la autopropagación a segmentos confirmados.",
        "Borra el segmento de origen y confírmalo vacío.",
        "Cambia el idioma de destino de ese segmento."
      ]
    }
  },
  {
    "sourceId": "n1-335",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "How is a locked segment marked?",
      "options": [
        "With a padlock icon, and the segment pair is greyed out.",
        "With a wrench and a fuzzy percentage.",
        "With a magnifier and a red cross.",
        "With an orange triangle on the right."
      ]
    },
    "es": {
      "prompt": "¿Cómo se identifica un segmento bloqueado?",
      "options": [
        "Con un candado y el par atenuado en gris.",
        "Con una llave inglesa y un porcentaje parcial.",
        "Con una lupa y una cruz roja.",
        "Con un triángulo naranja a la derecha."
      ]
    }
  },
  {
    "sourceId": "n1-336",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "How can you unlock a locked segment?",
      "options": [
        "Pressing Ctrl+L again.",
        "Press Ctrl+T.",
        "Press Ctrl+Enter.",
        "Press F8."
      ]
    },
    "es": {
      "prompt": "¿Cómo desbloqueas un segmento bloqueado?",
      "options": [
        "Volviendo a pulsar Ctrl+L.",
        "Pulsando Ctrl+T.",
        "Pulsando Ctrl+Intro.",
        "Pulsando F8."
      ]
    }
  },
  {
    "sourceId": "n1-337",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What are some examples of sets of segments that the display filter can show?",
      "options": [
        "100% matches, untranslated segments and repeated segments.",
        "Printed reports, project packages and final files.",
        "Glossaries, term entries and QA profiles.",
        "Templates, termbases and NMT engines."
      ]
    },
    "es": {
      "prompt": "¿Qué ejemplos de conjuntos puede mostrar el filtro de visualización?",
      "options": [
        "Coincidencias del 100 %, segmentos sin traducir y repeticiones.",
        "Informes impresos, paquetes de proyecto y documentos finales.",
        "Glosarios, fichas de términos y perfiles de QA.",
        "Plantillas, bases terminológicas y motores neuronales."
      ]
    }
  },
  {
    "sourceId": "n1-338",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What is the default value of the display filter?",
      "options": [
        "All Segments.",
        "Not translated.",
        "With messages.",
        "Unconfirmed."
      ]
    },
    "es": {
      "prompt": "¿Qué valor tiene por defecto el filtro de visualización?",
      "options": [
        "«All Segments».",
        "«Not translated».",
        "«With messages».",
        "«Unconfirmed»."
      ]
    }
  },
  {
    "sourceId": "n1-339",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "To show only the repeated segments, which option should you select in the display filter?",
      "options": [
        "All, in the Repetitions section.",
        "All Segments in the general filter.",
        "With messages in verification results.",
        "Not translated in the status filter."
      ]
    },
    "es": {
      "prompt": "¿Qué opción muestra solo las repeticiones?",
      "options": [
        "«All» dentro de «Repetitions».",
        "«All Segments» en el filtro general.",
        "«With messages» en los resultados de verificación.",
        "«Not translated» en el filtro de estado."
      ]
    }
  },
  {
    "sourceId": "n1-340",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What is showing only the repeated segments useful for?",
      "options": [
        "Checking consistency.",
        "To change the font size.",
        "To replace the project settings.",
        "To retrieve NMT provider credentials."
      ]
    },
    "es": {
      "prompt": "¿Para qué sirve mostrar solo los segmentos repetidos?",
      "options": [
        "Para comprobar la coherencia.",
        "Para cambiar el tamaño de letra.",
        "Para sustituir la configuración del proyecto.",
        "Para obtener las credenciales del proveedor neuronal."
      ]
    }
  },
  {
    "sourceId": "n1-341",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Which display filter option can you use to double-check that you have confirmed ALL of the segments?",
      "options": [
        "Unconfirmed. If NO segments are shown, ALL of them have been confirmed.",
        "With messages. An empty result means all are confirmed.",
        "Repetitions. An empty result means all are confirmed.",
        "100% matches. An empty result means all are confirmed."
      ]
    },
    "es": {
      "prompt": "¿Qué filtro comprueba si quedan segmentos pendientes de confirmar?",
      "options": [
        "«Unconfirmed». Si el resultado está vacío, todos están confirmados.",
        "«With messages». Si está vacío, todos están confirmados.",
        "«Repetitions». Si está vacío, todos están confirmados.",
        "«100% matches». Si está vacío, todos están confirmados."
      ]
    }
  },
  {
    "sourceId": "n1-342",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Apart from the display filter, how else can you check whether ALL of the segments have been confirmed?",
      "options": [
        "Looking at the progress count in the status bar at the bottom of the application window.",
        "Check the approved term count in Term Recognition.",
        "Check that the LookAhead icon is active.",
        "Count the TMs shown in Projects."
      ]
    },
    "es": {
      "prompt": "Además del filtro, ¿cómo compruebas que todos los segmentos están confirmados?",
      "options": [
        "Consultando el progreso en la barra de estado inferior.",
        "Consultando el número de términos aprobados en Term Recognition.",
        "Comprobando que el icono de LookAhead está activo.",
        "Contando las memorias que se muestran en la vista Proyectos."
      ]
    }
  },
  {
    "sourceId": "n1-344",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What happens to a file that you add to an existing project?",
      "options": [
        "It is automatically processed in the background (converted to SDL XLIFF, analysed, etc.), like the original project files.",
        "It is attached without conversion and always requires a separate project.",
        "It is saved as a new TM and added to the project.",
        "It is automatically replaced with a confirmed target file."
      ]
    },
    "es": {
      "prompt": "¿Qué le sucede a un archivo que añades a un proyecto existente?",
      "options": [
        "Studio lo procesa en segundo plano igual que los demás archivos, convirtiéndolo a SDLXLIFF y analizándolo.",
        "Se adjunta sin convertir y siempre requiere un proyecto independiente.",
        "Se guarda como una memoria nueva que se añade al proyecto.",
        "Se sustituye automáticamente por un archivo de destino ya confirmado."
      ]
    }
  },
  {
    "sourceId": "n2-256",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Why is the Translation Results window placed at the bottom in the review layout?",
      "options": [
        "Because it is considered less important for review than for translation.",
        "It can only show results at the bottom.",
        "This prevents TM updates on confirmation.",
        "It becomes the quality report pane."
      ]
    },
    "es": {
      "prompt": "¿Por qué queda «Translation Results» abajo en la disposición de revisión?",
      "options": [
        "Porque sus propuestas interesan menos al revisar que al traducir.",
        "Porque la ventana solo puede mostrar resultados en la parte inferior.",
        "Porque así se impide que la memoria se actualice al confirmar.",
        "Porque se convierte en el panel de informes de calidad."
      ]
    }
  },
  {
    "sourceId": "n2-259",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "On which ribbon tab can you enable or disable Track Changes?",
      "options": [
        "On the Review tab.",
        "In Home.",
        "In View.",
        "In Tell Me."
      ]
    },
    "es": {
      "prompt": "¿En qué pestaña activas o desactivas el control de cambios?",
      "options": [
        "En «Review».",
        "En «Home».",
        "En «View».",
        "En «Tell Me»."
      ]
    }
  },
  {
    "sourceId": "n2-261",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "In review mode, which icon marks a confirmed segment?",
      "options": [
        "A magnifying glass with a check mark.",
        "A magnifier with a red cross.",
        "A blue pencil.",
        "An orange triangle."
      ]
    },
    "es": {
      "prompt": "En el modo revisión, ¿qué icono señala un segmento confirmado?",
      "options": [
        "Una lupa con una marca de verificación.",
        "Una lupa con una cruz roja.",
        "Un lápiz azul.",
        "Un triángulo naranja."
      ]
    }
  },
  {
    "sourceId": "n2-262",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Which status does a segment confirmed in review mode have?",
      "options": [
        "Translation Approved.",
        "Translation Rejected.",
        "Draft.",
        "Not Translated."
      ]
    },
    "es": {
      "prompt": "¿Qué estado tiene un segmento confirmado en modo revisión?",
      "options": [
        "«Translation Approved».",
        "«Translation Rejected».",
        "«Draft».",
        "«Not Translated»."
      ]
    }
  },
  {
    "sourceId": "n2-263",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How are deleted and added words shown when Track Changes is active?",
      "options": [
        "Deleted words are crossed out and added words are underlined.",
        "Deleted words are underlined and additions struck out.",
        "Both appear with a lock.",
        "Deletions appear as tags and additions appear in the TM."
      ]
    },
    "es": {
      "prompt": "Con el control de cambios activo, ¿cómo se muestran las palabras añadidas y eliminadas?",
      "options": [
        "Las eliminadas aparecen tachadas y las añadidas, subrayadas.",
        "Las eliminadas aparecen subrayadas y las añadidas, tachadas.",
        "Ambas aparecen bloqueadas con un candado.",
        "Las eliminadas aparecen como etiquetas y las añadidas en la memoria."
      ]
    }
  },
  {
    "sourceId": "n2-264",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What information does the tooltip of a tracked change show?",
      "options": [
        "The name of the user who made the change and the date of the change.",
        "The TM match and its percentage.",
        "The spelling settings of the segment.",
        "The location of the target file."
      ]
    },
    "es": {
      "prompt": "¿Qué indica la información emergente de un cambio registrado?",
      "options": [
        "El nombre de quien lo hizo y la fecha del cambio.",
        "La coincidencia de memoria y su porcentaje.",
        "La configuración ortográfica del segmento.",
        "La ubicación del archivo de destino."
      ]
    }
  },
  {
    "sourceId": "n2-265",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Which status does a segment get as soon as you start editing it in review mode?",
      "options": [
        "Translation Rejected (magnifying glass with a red cross).",
        "Translation Approved, with a magnifier and a tick.",
        "Signed Off, with a lock.",
        "Draft, with a blue pencil."
      ]
    },
    "es": {
      "prompt": "¿Qué estado recibe un segmento al empezar a editarlo en revisión?",
      "options": [
        "«Translation Rejected», con una lupa y una cruz roja.",
        "«Translation Approved», con una lupa y una marca.",
        "«Signed Off», con un candado.",
        "«Draft», con un lápiz azul."
      ]
    }
  },
  {
    "sourceId": "n2-268",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Why might you want to hide the change markup?",
      "options": [
        "Because documents with a lot of changes can be difficult to read.",
        "Hiding them commits every change to the TM.",
        "Markup prevents exporting Word files.",
        "It requires accepting all NMT suggestions."
      ]
    },
    "es": {
      "prompt": "¿Por qué puede convenir ocultar las marcas de cambios?",
      "options": [
        "Porque muchos cambios pueden dificultar la lectura del documento.",
        "Porque ocultarlas aplica todos los cambios a la memoria.",
        "Porque las marcas impiden exportar los archivos de Word.",
        "Porque requiere aceptar todas las sugerencias de NMT."
      ]
    }
  },
  {
    "sourceId": "n2-269",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "In which situations are comments useful?",
      "options": [
        " When you want to explain why you made a change. When you want to leave a note for others (e.g., the translator, customer or project manager).",
        "When you need to confirm the segment in both languages.",
        "When you want an exact match from two TMs.",
        "When you want to insert a source formatting tag."
      ]
    },
    "es": {
      "prompt": "¿Cuándo conviene añadir comentarios?",
      "options": [
        "Cuando quieres explicar una modificación o dejar una nota a otra persona del proyecto.",
        "Cuando necesitas confirmar el segmento en las dos lenguas.",
        "Cuando buscas una coincidencia exacta en dos memorias.",
        "Cuando quieres insertar una etiqueta de formato del original."
      ]
    }
  },
  {
    "sourceId": "n2-270",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What is the keyboard shortcut for Add Comment?",
      "options": [
        "Ctrl+Shift+N.",
        "Ctrl+Shift+P.",
        "Ctrl+F.",
        "Ctrl+Alt+Enter."
      ]
    },
    "es": {
      "prompt": "¿Qué atajo añade un comentario?",
      "options": [
        "Ctrl+Mayús+N.",
        "Ctrl+Mayús+P.",
        "Ctrl+F.",
        "Ctrl+Alt+Intro."
      ]
    }
  },
  {
    "sourceId": "n2-271",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What does the tooltip of a commented string show?",
      "options": [
        "The comment text and the name of the person who added the comment.",
        "The source and its TM match percentage.",
        "The due date and project ID.",
        "QA severity and the total segment count."
      ]
    },
    "es": {
      "prompt": "¿Qué muestra la información emergente de un fragmento con comentario?",
      "options": [
        "El texto del comentario y el nombre de quien lo añadió.",
        "El original y el porcentaje de coincidencia de memoria.",
        "La fecha de entrega y el identificador de proyecto.",
        "La gravedad de QA y el número total de segmentos."
      ]
    }
  },
  {
    "sourceId": "n2-272",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Which severity levels can comments have?",
      "options": [
        " For your information. Warning. Error.",
        "Draft, Translated and Signed Off.",
        "Exact, Fuzzy and Context.",
        "New, Repeated and Locked."
      ]
    },
    "es": {
      "prompt": "¿Qué niveles de gravedad pueden tener los comentarios?",
      "options": [
        "Información, advertencia y error.",
        "Borrador, traducido y validado.",
        "Exacta, parcial y de contexto.",
        "Nuevo, repetido y bloqueado."
      ]
    }
  },
  {
    "sourceId": "n2-273",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How are the different comment severity levels distinguished in the Editor?",
      "options": [
        "By different background colors of the commented strings.",
        "With different match percentages.",
        "With different icons in the file name.",
        "With the colours of alignment lines."
      ]
    },
    "es": {
      "prompt": "¿Cómo distingue el Editor los niveles de gravedad de un comentario?",
      "options": [
        "Con distintos colores de fondo detrás del texto comentado.",
        "Con porcentajes de similitud distintos.",
        "Con iconos diferentes en el nombre del archivo.",
        "Con colores de las líneas de alineación."
      ]
    }
  },
  {
    "sourceId": "n2-274",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What happens when you apply a comment with the severity level Error to a confirmed segment?",
      "options": [
        "The segment is marked as NOT confirmed.",
        "It is signed off automatically.",
        "The target text is deleted immediately.",
        "It is locked as PerfectMatch."
      ]
    },
    "es": {
      "prompt": "¿Qué sucede al añadir un comentario de gravedad «Error» a un segmento confirmado?",
      "options": [
        "El segmento queda marcado como sin confirmar.",
        "El segmento se valida automáticamente.",
        "El texto de destino se elimina de inmediato.",
        "El segmento se bloquea como PerfectMatch."
      ]
    }
  },
  {
    "sourceId": "n2-276",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "If you do NOT select a particular change or string when adding a comment, what does the comment apply to?",
      "options": [
        "To the whole segment.",
        "The entire document.",
        "Only the previous formatting tag.",
        "The next unconfirmed segment."
      ]
    },
    "es": {
      "prompt": "¿A qué se aplica un comentario si no seleccionas una cadena ni un cambio?",
      "options": [
        "Al segmento completo.",
        "A todo el documento.",
        "Solo a la etiqueta de formato anterior.",
        "Al siguiente segmento sin confirmar."
      ]
    }
  },
  {
    "sourceId": "n2-277",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How can you isolate segments that contain comments or tracked changes?",
      "options": [
        "With the display filter.",
        "With Analyze Files.",
        "With Clear Formatting.",
        "With the termbase entry search."
      ]
    },
    "es": {
      "prompt": "¿Cómo aíslas segmentos con comentarios o cambios registrados?",
      "options": [
        "Con el filtro de visualización.",
        "Con «Analyze Files».",
        "Con «Clear Formatting».",
        "Con el buscador de fichas terminológicas."
      ]
    }
  },
  {
    "sourceId": "n2-278",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Which keyboard shortcut creates a preview of the target file?",
      "options": [
        "Ctrl+Shift+P.",
        "Ctrl+Shift+N.",
        "Ctrl+H.",
        "Shift+F12."
      ]
    },
    "es": {
      "prompt": "¿Qué atajo genera una vista previa del archivo de destino?",
      "options": [
        "Ctrl+Mayús+P.",
        "Ctrl+Mayús+N.",
        "Ctrl+H.",
        "Mayús+F12."
      ]
    }
  },
  {
    "sourceId": "n2-281",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Which setting makes Trados Studio transfer the comments to the target Word document?",
      "options": [
        "Retain Studio target comments in target file, in Project Settings > File Types > Microsoft Word 2007 - 2019 > Common.",
        "Track Changes, in the alignment wizard filters.",
        "Show Markup, in Translation Results.",
        "Keep comments, in the project TM settings."
      ]
    },
    "es": {
      "prompt": "¿Qué opción conserva los comentarios de Studio en el Word final?",
      "options": [
        "«Retain Studio target comments in target file», en los ajustes comunes del tipo de archivo Word 2007–2019.",
        "«Track Changes», en los filtros del asistente de alineación.",
        "«Show Markup», en la ventana «Translation Results».",
        "«Keep comments» en los ajustes de memoria del proyecto."
      ]
    }
  },
  {
    "sourceId": "n2-282",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "For which file formats can target comments be retained in the target file?",
      "options": [
        "For MS Office files: MS Word, MS Excel and MS PowerPoint.",
        "In XML, JSON and SDLTM files.",
        "In SDLXLIFF, SDLALIGN and SDLPPX files.",
        "In PDF, FrameMaker and InDesign files."
      ]
    },
    "es": {
      "prompt": "¿En qué formatos se pueden conservar los comentarios de destino?",
      "options": [
        "En archivos de Word, Excel y PowerPoint.",
        "En archivos XML, JSON y SDLTM.",
        "En archivos SDLXLIFF, SDLALIGN y SDLPPX.",
        "En archivos PDF, FrameMaker e InDesign."
      ]
    }
  },
  {
    "sourceId": "n2-283",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "For which file format are tracked changes retained in the target file?",
      "options": [
        "ONLY for MS Word files.",
        "Only in MS Excel files.",
        "In Word, Excel and PowerPoint.",
        "Only in XML and InDesign files."
      ]
    },
    "es": {
      "prompt": "¿En qué formato de destino se conservan los cambios registrados?",
      "options": [
        "Solo en archivos de MS Word.",
        "Solo en archivos de MS Excel.",
        "En Word, Excel y PowerPoint.",
        "Solo en archivos XML e InDesign."
      ]
    }
  },
  {
    "sourceId": "n2-285",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Which ribbon command allows you to finish the review of a document?",
      "options": [
        "Complete Review.",
        "Open for Review.",
        "Verify.",
        "Finalize."
      ]
    },
    "es": {
      "prompt": "¿Qué botón finaliza la revisión de un documento?",
      "options": [
        "«Complete Review».",
        "«Open for Review».",
        "«Verify».",
        "«Finalize»."
      ]
    }
  },
  {
    "sourceId": "n2-286",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What happens when you complete the review?",
      "options": [
        "The document is saved and closed.",
        "The document opens automatically in Alignment.",
        "Only the notes are saved and the document stays open.",
        "Studio deletes the bilingual file after making a PDF."
      ]
    },
    "es": {
      "prompt": "¿Qué ocurre al terminar la revisión con «Complete Review»?",
      "options": [
        "El documento se guarda y se cierra.",
        "El documento se abre automáticamente en Alineación.",
        "Solo se guardan las notas y el documento sigue abierto.",
        "Studio elimina el archivo bilingüe tras generar un PDF."
      ]
    }
  },
  {
    "sourceId": "n2-287",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What happens to unchanged segments that you did NOT explicitly confirm when you complete the review?",
      "options": [
        "They are automatically set to Translation Approved.",
        "They become Translation Rejected.",
        "They become Not Translated.",
        "They are locked as PerfectMatch."
      ]
    },
    "es": {
      "prompt": "Al terminar la revisión, ¿qué ocurre con los segmentos que no confirmaste explícitamente ni modificaste?",
      "options": [
        "Pasan automáticamente a «Translation Approved».",
        "Pasan a «Translation Rejected».",
        "Pasan a «Not Translated».",
        "Se bloquean como PerfectMatch."
      ]
    }
  },
  {
    "sourceId": "n2-288",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What happens to the segments that you changed and left unconfirmed?",
      "options": [
        "They retain their Translation Rejected status.",
        "They become Translation Approved.",
        "They are marked Signed Off.",
        "They are removed from the review file."
      ]
    },
    "es": {
      "prompt": "¿Qué pasa con los segmentos que cambiaste y dejaste sin confirmar?",
      "options": [
        "Conservan el estado «Translation Rejected».",
        "Pasan a «Translation Approved».",
        "Se marcan como «Signed Off».",
        "Se borran del archivo de revisión."
      ]
    }
  },
  {
    "sourceId": "n2-290",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Into what kind of document can you export a file for a reviewer who does NOT have Trados Studio?",
      "options": [
        "Into a bilingual MS Word document.",
        "To an SDLTM translation memory.",
        "To an SDLQASETTINGS profile.",
        "To an SDLALIGN alignment."
      ]
    },
    "es": {
      "prompt": "¿A qué tipo de documento exportas un archivo para un revisor sin Trados Studio?",
      "options": [
        "A un Word bilingüe.",
        "A una memoria SDLTM.",
        "A un perfil SDLQASETTINGS.",
        "A una alineación SDLALIGN."
      ]
    }
  },
  {
    "sourceId": "n2-291",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Which batch task exports a file for review outside Trados Studio?",
      "options": [
        "Export for Bilingual Review.",
        "Update From Bilingual Review.",
        "Analyze Files.",
        "Generate Target Translations."
      ]
    },
    "es": {
      "prompt": "¿Qué tarea por lotes exporta un archivo para revisión externa?",
      "options": [
        "«Export for Bilingual Review».",
        "«Update From Bilingual Review».",
        "«Analyze Files».",
        "«Generate Target Translations»."
      ]
    }
  },
  {
    "sourceId": "n2-292",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Where is the export file stored?",
      "options": [
        "In a sub-folder corresponding to the target language (e.g., de-DE).",
        "In the user profile’s Termbases folder.",
        "In the Studio templates folder.",
        "In the source-language folder in every case."
      ]
    },
    "es": {
      "prompt": "¿Dónde se guarda el archivo para revisión externa?",
      "options": [
        "En una subcarpeta del idioma de destino, por ejemplo, de-DE.",
        "En la carpeta Termbases del perfil de usuario.",
        "En la carpeta de plantillas de Studio.",
        "En la carpeta del idioma de origen en todos los casos."
      ]
    }
  },
  {
    "sourceId": "n2-293",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What kind of view does the export file offer?",
      "options": [
        "A side-by-side view similar to the Editor view in Trados Studio.",
        "In a graph of TM percentages.",
        "In an alignment layout without target text.",
        "In a term list without the original sentences."
      ]
    },
    "es": {
      "prompt": "¿Cómo se presenta el archivo para revisión externa?",
      "options": [
        "En columnas paralelas, de forma similar al Editor de Studio.",
        "En un gráfico con porcentajes de memoria.",
        "En una vista de alineación sin texto de destino.",
        "En una lista de términos sin las oraciones originales."
      ]
    }
  },
  {
    "sourceId": "n2-297",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Which kind of changes can the reviewer make in the export document?",
      "options": [
        "ONLY changes to the plain text (NO paragraph marks, new sentences or other structural changes).",
        "Changes to table structure and segmentation.",
        "Changes to segment IDs and the language pair.",
        "Changes to formatting tags and paragraph delimiters."
      ]
    },
    "es": {
      "prompt": "¿Qué cambios puede realizar el revisor en el documento exportado?",
      "options": [
        "Cambios de texto simple sin introducir saltos de párrafo, frases nuevas ni otras modificaciones estructurales.",
        "Cambios en la estructura de la tabla y en la segmentación.",
        "Cambios en los ID de segmento y en la combinación de idiomas.",
        "Cambios en las etiquetas de formato y los delimitadores de párrafo."
      ]
    }
  },
  {
    "sourceId": "n2-299",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Which batch task imports the changes from the review document into the bilingual Trados Studio file?",
      "options": [
        "Update From Bilingual Review.",
        "Export for Bilingual Review.",
        "Update Main Translation Memories.",
        "Verify Files."
      ]
    },
    "es": {
      "prompt": "¿Qué tarea incorpora al bilingüe de Studio los cambios hechos en el Word de revisión?",
      "options": [
        "«Update From Bilingual Review».",
        "«Export for Bilingual Review».",
        "«Update Main Translation Memories».",
        "«Verify Files»."
      ]
    }
  },
  {
    "sourceId": "n1-345",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "After adding a file to a project, what will you find in the Reports view?",
      "options": [
        "A new Analyze Files report, which applies only to the file that you have just added.",
        "A report that automatically merges all project files.",
        "A verification report for the previous file.",
        "An update report for the main TM."
      ]
    },
    "es": {
      "prompt": "¿Qué aparece en Informes tras añadir un archivo al proyecto?",
      "options": [
        "Un informe «Analyze Files» correspondiente solo al archivo nuevo.",
        "Un informe que fusiona automáticamente todos los archivos.",
        "Un informe de verificación del archivo anterior.",
        "Un informe de actualización de la memoria principal."
      ]
    }
  },
  {
    "sourceId": "n1-347",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What is one of the advantages of a project when creating the target files?",
      "options": [
        "You can create the target documents for ALL of the project files in one action.",
        "It generates only the currently open file.",
        "It removes every SDLXLIFF when delivering target files.",
        "It always saves target files in Word format."
      ]
    },
    "es": {
      "prompt": "¿Qué ventaja ofrece el proyecto al generar archivos de destino?",
      "options": [
        "Permite generar todos los archivos de destino en una sola operación.",
        "Genera solo el archivo que está abierto.",
        "Elimina todos los SDLXLIFF al entregar los destinos.",
        "Guarda siempre los destinos en formato Word."
      ]
    }
  },
  {
    "sourceId": "n1-348",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Which batch task generates the target files for ALL of the selected files?",
      "options": [
        "Finalize.",
        "Analyze Files.",
        "Verify Files.",
        "Pre-translate Files."
      ]
    },
    "es": {
      "prompt": "¿Qué tarea por lotes genera los destinos para todos los archivos seleccionados?",
      "options": [
        "«Finalize».",
        "«Analyze Files».",
        "«Verify Files».",
        "«Pre-translate Files»."
      ]
    }
  },
  {
    "sourceId": "n1-349",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What are the two things that the Finalize task does?",
      "options": [
        " It updates the TM. It generates the target documents in the required format.",
        "It creates a project and opens the files for review.",
        "It checks spelling and exports the termbase.",
        "It aligns the documents and generates a match report."
      ]
    },
    "es": {
      "prompt": "¿Qué dos operaciones realiza «Finalize»?",
      "options": [
        "Actualiza la memoria y genera los documentos de destino en su formato.",
        "Crea un proyecto y abre los archivos en revisión.",
        "Comprueba la ortografía y exporta la base terminológica.",
        "Alinea los documentos y genera un informe de coincidencias."
      ]
    }
  },
  {
    "sourceId": "n1-350",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "How can you find the location of the target files?",
      "options": [
        "Right-clicking one of the files and selecting Explore containing folder.",
        "Click Analyze Files and look at the word total.",
        "Choose Open Alignment in Alignment.",
        "Enable Term Recognition and select the language."
      ]
    },
    "es": {
      "prompt": "¿Cómo localizas los archivos de destino?",
      "options": [
        "Haz clic con el botón derecho en un archivo y elige «Explore containing folder».",
        "Pulsa «Analyze Files» y busca el total de palabras.",
        "Selecciona «Open Alignment» en la vista Alineación.",
        "Activa «Term Recognition» y selecciona el idioma."
      ]
    }
  },
  {
    "sourceId": "n1-351",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Where are the target files stored?",
      "options": [
        "Alongside the translated SDL XLIFF files, in a sub-folder named for the target language inside the main project folder.",
        "Beside the installer in a licence subfolder.",
        "In the TM folder alongside the SDLTM.",
        "In the templates folder beside the project settings."
      ]
    },
    "es": {
      "prompt": "¿Dónde se guardan los archivos de destino?",
      "options": [
        "Junto a los SDLXLIFF traducidos, en una subcarpeta con el nombre del idioma de destino dentro del proyecto.",
        "Junto al instalador, en la subcarpeta de licencias.",
        "En la carpeta de memorias, junto al archivo SDLTM.",
        "En la carpeta de plantillas, junto a la configuración del proyecto."
      ]
    }
  },
  {
    "sourceId": "n1-353",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "After finalizing a project, what is its status in the Projects view?",
      "options": [
        "In Progress.",
        "Completed.",
        "Translation Approved.",
        "Draft."
      ]
    },
    "es": {
      "prompt": "Tras ejecutar «Finalize», ¿qué estado tiene el proyecto en la vista Proyectos?",
      "options": [
        "«In Progress».",
        "«Completed».",
        "«Translation Approved».",
        "«Draft»."
      ]
    }
  },
  {
    "sourceId": "n1-355",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What is the advantage of marking projects as complete?",
      "options": [
        "If you have a long list of projects, you can see which ones are completed and which ones are still in progress.",
        "To reconfirm every segment.",
        "To send packages to the client.",
        "To delete work files automatically."
      ]
    },
    "es": {
      "prompt": "¿Para qué sirve marcar proyectos como completados?",
      "options": [
        "Para distinguir los terminados de los pendientes en una lista larga.",
        "Para confirmar de nuevo todos los segmentos.",
        "Para enviar los paquetes al cliente.",
        "Para borrar los archivos de trabajo automáticamente."
      ]
    }
  },
  {
    "sourceId": "n1-356",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What is removing a project from the list useful for?",
      "options": [
        "Keeping the list tidy.",
        "To delete the project TM.",
        "To remove the source files from disk.",
        "To update the associated termbase."
      ]
    },
    "es": {
      "prompt": "¿Qué utilidad tiene quitar un proyecto de la lista?",
      "options": [
        "Mantener ordenada la lista.",
        "Eliminar la memoria del proyecto.",
        "Borrar los archivos de origen del disco.",
        "Actualizar la base terminológica asociada."
      ]
    }
  },
  {
    "sourceId": "n1-358",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What is the extension of the project file?",
      "options": [
        ".sdlproj.",
        ".sdlppx",
        ".sdlxliff",
        ".sdltm"
      ]
    },
    "es": {
      "prompt": "¿Qué extensión tiene el archivo de proyecto?",
      "options": [
        ".sdlproj.",
        ".sdlppx",
        ".sdlxliff",
        ".sdltm"
      ]
    }
  },
  {
    "sourceId": "n1-359",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "How can you re-add a removed project to the project list?",
      "options": [
        "Double-clicking the project file (.sdlproj) in the corresponding project sub-folder.",
        "By opening the first .sdlxliff as a TM.",
        "By double-clicking the analysis report.",
        "By importing the associated glossary in Editor."
      ]
    },
    "es": {
      "prompt": "¿Cómo recuperas en la lista un proyecto que habías quitado?",
      "options": [
        "Haciendo doble clic en el archivo .sdlproj de la subcarpeta correspondiente.",
        "Abriendo el primer .sdlxliff como una memoria.",
        "Haciendo doble clic en el informe de análisis.",
        "Importando el glosario asociado en el Editor."
      ]
    }
  },
  {
    "sourceId": "n1-361",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What are termbases akin to?",
      "options": [
        "Electronic dictionaries and glossaries that are used to store individual words or strings of words.",
        "Packages for distributing documents.",
        "Reports counting the words in a file.",
        "Previews that reproduce the original layout."
      ]
    },
    "es": {
      "prompt": "¿A qué se parecen las bases terminológicas?",
      "options": [
        "A glosarios y diccionarios electrónicos que almacenan palabras o secuencias de palabras.",
        "A paquetes que sirven para distribuir documentos.",
        "A informes que cuentan todas las palabras de un archivo.",
        "A vistas previas que reproducen la maquetación original."
      ]
    }
  },
  {
    "sourceId": "n1-362",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Which strings of words might be convenient to store in glossaries?",
      "options": [
        "Organization- or company-specific terminology.",
        "Every confirmed sentence in a project.",
        "Every verification message resolved by the translator.",
        "The paths of target documents."
      ]
    },
    "es": {
      "prompt": "¿Qué términos puede resultar útil recoger en un glosario?",
      "options": [
        "Terminología propia de empresas u organizaciones.",
        "Todas las oraciones confirmadas de un proyecto.",
        "Todos los mensajes de verificación que resuelve el traductor.",
        "Las rutas de los documentos de destino."
      ]
    }
  },
  {
    "sourceId": "n1-363",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Think about the main difference between TMs and termbases. What does it have to do with?",
      "options": [
        "The entities they store.",
        "The colour of the progress bar.",
        "The language of the Editor view.",
        "The number of files in the package."
      ]
    },
    "es": {
      "prompt": "¿Con qué tiene que ver la diferencia principal entre una memoria y una base terminológica?",
      "options": [
        "Con el tipo de unidades que almacenan.",
        "Con el color de la barra de progreso.",
        "Con el idioma en que se abre la vista Editor.",
        "Con el número de archivos del paquete."
      ]
    }
  },
  {
    "sourceId": "n1-364",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What kinds of entities are stored in TMs and termbases?",
      "options": [
        " TMs store entire sentences (or rather, segments); while termbases store words or strings of words, typically those that occur inside segments.",
        "TMs store terms, while termbases store entire bilingual files.",
        "TMs store packages, while termbases store QA reports.",
        "Both only store formatting tags."
      ]
    },
    "es": {
      "prompt": "¿Qué almacenan respectivamente las memorias y las bases terminológicas?",
      "options": [
        "Las memorias guardan segmentos; las bases terminológicas, palabras o secuencias de palabras.",
        "Las memorias guardan términos; las bases terminológicas, archivos bilingües completos.",
        "Las memorias guardan paquetes; las bases terminológicas, informes de calidad.",
        "Ambas guardan únicamente etiquetas de formato."
      ]
    }
  },
  {
    "sourceId": "n1-366",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What is a difference between termbases and TMs in terms of the number of languages?",
      "options": [
        " TMs are usually bilingual; in particular, they are limited to two languages in one direction (e.g. English > German); termbases can contain terms in multiple languages.",
        "TMs are always multilingual and termbases only monolingual.",
        "Both support just two languages in one direction.",
        "Termbases support only three languages and TMs are unlimited."
      ]
    },
    "es": {
      "prompt": "¿En qué se diferencian memorias y bases en el número de idiomas?",
      "options": [
        "Una memoria suele ser bilingüe y direccional. Una base terminológica puede reunir varios idiomas.",
        "Las memorias siempre son multilingües y las bases solo monolingües.",
        "Ambas admiten únicamente dos idiomas en una dirección.",
        "Las bases solo pueden contener tres idiomas y las memorias son ilimitadas."
      ]
    }
  },
  {
    "sourceId": "n1-367",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Why should you use a termbase when you already have a standard dictionary?",
      "options": [
        "Because dictionaries do NOT store things like company-specific terms that may occur in translation.",
        "It aligns source and translated documents.",
        "It edits the layout of the native file in Editor.",
        "It sends review packages without signing in."
      ]
    },
    "es": {
      "prompt": "¿Qué aporta una base terminológica frente a un diccionario general?",
      "options": [
        "Permite guardar terminología específica de una empresa que el diccionario general puede omitir.",
        "Permite alinear documentos originales y traducidos.",
        "Permite editar el diseño del archivo nativo en la vista Editor.",
        "Permite enviar paquetes a revisores sin iniciar sesión."
      ]
    }
  },
  {
    "sourceId": "n1-368",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What is an example of a company-specific term?",
      "options": [
        "‘Control Panel’, as used by Microsoft.",
        "Freelance, as a Studio edition.",
        "100% match, as a TM result.",
        "Word count, as an analysis result."
      ]
    },
    "es": {
      "prompt": "¿Qué ejemplo de término propio de una empresa da el curso?",
      "options": [
        "«Control Panel», según el uso de Microsoft.",
        "«Freelance», como edición de Studio.",
        "«100% match», como resultado de la memoria.",
        "«Word count», como resultado del análisis."
      ]
    }
  },
  {
    "sourceId": "n1-369",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Why should you use a termbase when you already have a glossary?",
      "options": [
        "Because glossaries require compilation, checking and searching, often manually.",
        "A glossary generates machine translations without consulting the translator.",
        "Termbases store full segments and glossaries store native files.",
        "A termbase can create return packages."
      ]
    },
    "es": {
      "prompt": "¿Por qué conviene usar una base terminológica si ya tienes un glosario?",
      "options": [
        "Porque un glosario suele requerir compilación, comprobación y búsqueda manuales.",
        "Porque un glosario genera traducciones automáticas sin consultar al traductor.",
        "Porque la base terminológica guarda segmentos completos y el glosario, archivos nativos.",
        "Porque una base terminológica permite crear paquetes de retorno."
      ]
    }
  },
  {
    "sourceId": "n2-300",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How do you map the project file to the review file in the Batch Processing window?",
      "options": [
        "By right-clicking the project file and selecting Add Specific Review Document.",
        "Click Analyze Files and select the review report.",
        "Open the TM and select Add New Term.",
        "Click Open Alignment and open the target file."
      ]
    },
    "es": {
      "prompt": "En «Batch Processing», ¿cómo vinculas el archivo del proyecto con el de revisión?",
      "options": [
        "Haz clic con el botón derecho en el archivo del proyecto y selecciona «Add Specific Review Document».",
        "Pulsa «Analyze Files» y selecciona el informe de revisión.",
        "Abre la memoria y selecciona «Add New Term».",
        "Pulsa «Open Alignment» y abre el archivo de destino."
      ]
    }
  },
  {
    "sourceId": "n2-301",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Why is it a good idea to copy the path of the folder that contains the review file?",
      "options": [
        "To find the file more easily when you import it (by pasting the path into the File name field).",
        "To apply the path to all translated segments.",
        "To store a new entry in the TM.",
        "To add it to the terminology profile and verify addresses."
      ]
    },
    "es": {
      "prompt": "¿Por qué conviene copiar la ruta de la carpeta que contiene el archivo de revisión?",
      "options": [
        "Para pegarla en «File name» y localizar el archivo al importarlo.",
        "Para aplicar la ruta a todos los segmentos traducidos.",
        "Para almacenar una entrada nueva en la memoria.",
        "Para añadirla al perfil de terminología y verificar direcciones."
      ]
    }
  },
  {
    "sourceId": "n2-303",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What is the format of the external review document, regardless of the original document format?",
      "options": [
        "Always a bilingual Word file.",
        "SDLTM.",
        "SDLALIGN.",
        "SDLPPX."
      ]
    },
    "es": {
      "prompt": "¿Qué formato tiene siempre el documento para revisión externa?",
      "options": [
        "Word bilingüe.",
        "SDLTM.",
        "SDLALIGN.",
        "SDLPPX."
      ]
    }
  },
  {
    "sourceId": "n2-304",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What should you do with the changes once ALL the review cycles have been completed?",
      "options": [
        "Resolve them by accepting or rejecting them.",
        "Turn all changes into termbase entries.",
        "Disable the TMs before confirming the text.",
        "Create a new source file with the comments."
      ]
    },
    "es": {
      "prompt": "¿Qué debes hacer con los cambios una vez terminadas las rondas de revisión?",
      "options": [
        "Resolverlos aceptándolos o rechazándolos.",
        "Convertirlos todos en entradas terminológicas.",
        "Deshabilitar las memorias antes de confirmar el texto.",
        "Crear otro archivo de origen con los comentarios."
      ]
    }
  },
  {
    "sourceId": "n2-305",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How can you accept ALL the changes in one go?",
      "options": [
        "By clicking Accept > Accept All Changes in Document on the Review tab.",
        "In Review > Show Markup > No Markup.",
        "In Home > Save Target As.",
        "In File > Options > Editor > Spelling."
      ]
    },
    "es": {
      "prompt": "¿Cómo aceptas todos los cambios de una vez?",
      "options": [
        "En Review > Accept > Accept All Changes in Document.",
        "En Review > Show Markup > No Markup.",
        "En Home > Save Target As.",
        "En File > Options > Editor > Spelling."
      ]
    }
  },
  {
    "sourceId": "n2-306",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Where can you see ALL the comments in the current document?",
      "options": [
        "In the Comments tab below the document.",
        "In Translation Results, on the concordance tab.",
        "In Reports, below file analysis.",
        "In System Fields, next to each TM unit."
      ]
    },
    "es": {
      "prompt": "¿Dónde puedes ver todos los comentarios del documento actual?",
      "options": [
        "En la pestaña «Comments», debajo del documento.",
        "En «Translation Results», en la pestaña de concordancia.",
        "En Informes, debajo del análisis de archivos.",
        "En «System Fields», al lado de cada unidad de la memoria."
      ]
    }
  },
  {
    "sourceId": "n2-307",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What information does the Comments tab include?",
      "options": [
        "The comment text, severity level, comment date/time and the name of the user who added the comment.",
        "Percentage, penalty and origin of each match.",
        "Date, path and due date of each package.",
        "Confidence, score and type of each aligned pair."
      ]
    },
    "es": {
      "prompt": "¿Qué datos contiene «Comments»?",
      "options": [
        "El texto, gravedad, fecha y hora y autor de cada comentario.",
        "El porcentaje, penalización y origen de cada coincidencia.",
        "La fecha, ruta y plazo de cada paquete.",
        "La confianza, puntuación y tipo de cada par alineado."
      ]
    }
  },
  {
    "sourceId": "n2-308",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How can you delete ALL the comments in one go?",
      "options": [
        "By clicking Delete All Target Comments in Active Document.",
        "Accept All Changes in Document.",
        "Clear Formatting.",
        "Mark TU for Deletion."
      ]
    },
    "es": {
      "prompt": "¿Cómo eliminas de una vez todos los comentarios de destino del documento activo?",
      "options": [
        "Con «Delete All Target Comments in Active Document».",
        "Con «Accept All Changes in Document».",
        "Con «Clear Formatting».",
        "Con «Mark TU for Deletion»."
      ]
    }
  },
  {
    "sourceId": "n2-311",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How can you set ALL the segments to Translation Approved?",
      "options": [
        "By selecting ALL segments (Alt+Shift+A), right-clicking a segment number and selecting Change Segment Status > Translation Approved.",
        "Apply Accept All Changes in Document without selecting segments.",
        "Run Quick Import to confirm every pair.",
        "Run Pre-translate Files with Review mode enabled."
      ]
    },
    "es": {
      "prompt": "¿Cómo cambias todos los segmentos a «Translation Approved»?",
      "options": [
        "Selecciónalos con Alt+Mayús+A y usa Change Segment Status > Translation Approved en el menú contextual.",
        "Aplica «Accept All Changes in Document» sin seleccionar segmentos.",
        "Ejecuta «Quick Import» para confirmar todos los pares.",
        "Aplica «Pre-translate Files» con el modo de revisión activo."
      ]
    }
  },
  {
    "sourceId": "n2-312",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Which batch task creates the final target version and updates the TM with the reviewed content?",
      "options": [
        "Finalize.",
        "Analyze Files.",
        "Export for Bilingual Review.",
        "Apply PerfectMatch."
      ]
    },
    "es": {
      "prompt": "¿Qué tarea por lotes genera el archivo final y guarda el contenido revisado en la memoria?",
      "options": [
        "«Finalize».",
        "«Analyze Files».",
        "«Export for Bilingual Review».",
        "«Apply PerfectMatch»."
      ]
    }
  },
  {
    "sourceId": "n2-315",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What are the advantages of Cloud-based resources?",
      "options": [
        " They can be shared easily and in real time with other users. They are backed up regularly, which minimizes the risk of data loss.",
        "They are stored only on local disk and work with offline packages.",
        "They replace all QA profiles with one check.",
        "They convert TMs into termbases that never need updating."
      ]
    },
    "es": {
      "prompt": "¿Qué ventajas tienen los recursos en la nube?",
      "options": [
        "Se comparten en tiempo real y se realizan copias de seguridad regularmente.",
        "Se guardan solo en el disco local y funcionan con paquetes sin conexión.",
        "Reemplazan todos los perfiles de QA por una comprobación única.",
        "Convierten las memorias en bases terminológicas que no necesitan actualizarse."
      ]
    }
  },
  {
    "sourceId": "n2-317",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How can other users access shared Cloud termbases?",
      "options": [
        "Via their web browser or from Trados Studio.",
        "Only through an .sdltm attached to the project.",
        "Only from the Alignment view in Trados Studio.",
        "Through a QA profile downloaded from RWS AppStore."
      ]
    },
    "es": {
      "prompt": "¿Cómo acceden otros usuarios a una base terminológica en la nube compartida?",
      "options": [
        "Desde su navegador web o desde Trados Studio.",
        "Solo por medio de un archivo .sdltm adjunto al proyecto.",
        "Solo desde la vista Alineación de Studio.",
        "Mediante un perfil de verificación descargado de RWS AppStore."
      ]
    }
  },
  {
    "sourceId": "n2-318",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What do you need to use cloud capabilities from within Trados Studio?",
      "options": [
        "To log into your account with your username and password.",
        "Create a local TM with the language pair reversed.",
        "Import a QA profile into a Word project.",
        "Install Glossary Converter and set its target folder."
      ]
    },
    "es": {
      "prompt": "¿Qué necesitas para usar funciones en la nube desde Studio?",
      "options": [
        "Iniciar sesión en tu cuenta con el nombre de usuario y la contraseña.",
        "Crear una memoria local con la combinación de idiomas invertida.",
        "Importar un perfil de QA en un proyecto de Word.",
        "Instalar Glossary Converter e indicarle la carpeta destino."
      ]
    }
  },
  {
    "sourceId": "n2-319",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What does your username usually correspond to?",
      "options": [
        "Your email address.",
        "The project file name.",
        "The TM User ID.",
        "The source language code."
      ]
    },
    "es": {
      "prompt": "¿A qué corresponde normalmente tu nombre de usuario?",
      "options": [
        "A tu dirección de correo electrónico.",
        "Al nombre del archivo de proyecto.",
        "Al identificador de usuario de la memoria.",
        "Al código del idioma de origen."
      ]
    }
  },
  {
    "sourceId": "n2-320",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How can you open Trados in your web browser from the login popup window?",
      "options": [
        "By clicking the Trados package or My Account.",
        "Click Open for Review.",
        "Click Search Concordance.",
        "Click Analyze Files."
      ]
    },
    "es": {
      "prompt": "Desde la ventana de inicio de sesión, ¿cómo abres Trados en el navegador?",
      "options": [
        "Pulsando el paquete de Trados o «My Account».",
        "Pulsando «Open for Review».",
        "Pulsando «Search Concordance».",
        "Pulsando «Analyze Files»."
      ]
    }
  },
  {
    "sourceId": "n2-321",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What does the Trados Team edition allow?",
      "options": [
        "Project managers, translators and reviewers working together seamlessly and accessing common language resources in real time from different locations.",
        "It keeps translators' resources isolated and unshareable.",
        "It requires reviewers to work only in Word and email packages back.",
        "It confirms translations automatically without human review."
      ]
    },
    "es": {
      "prompt": "¿Qué facilita Trados Team?",
      "options": [
        "Que responsables, traductores y revisores colaboren y accedan en tiempo real a los mismos recursos desde distintos lugares.",
        "Que cada traductor mantenga recursos aislados sin posibilidad de compartirlos.",
        "Que los revisores trabajen solo con Word y devuelvan paquetes por correo.",
        "Que las traducciones se confirmen automáticamente sin revisión humana."
      ]
    }
  },
  {
    "sourceId": "n2-322",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "In the Trados web interface, where can you create a new Cloud TM?",
      "options": [
        "In the Resources tab, under Translation Memories > Translation Memories (New Translation Memory button).",
        "In Projects > Analysis Reports, with Analyze Files.",
        "In Notifications > My Account, with Create User.",
        "In Settings > Verification, with New QA Profile."
      ]
    },
    "es": {
      "prompt": "¿Dónde puedes crear una memoria en la interfaz web de Trados?",
      "options": [
        "En Resources > Translation Memories > Translation Memories, con «New Translation Memory».",
        "En Projects > Analysis Reports, con «Analyze Files».",
        "En Notifications > My Account, con «Create User».",
        "En Settings > Verification, con «New QA Profile»."
      ]
    }
  },
  {
    "sourceId": "n2-323",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What is a quick way to select the TM languages?",
      "options": [
        "Entering the locale (e.g., en-us or fr-fr).",
        "Enter the minimum match percentage.",
        "Copy a target file name.",
        "Select each unit's status in System Fields."
      ]
    },
    "es": {
      "prompt": "¿Cómo eliges rápidamente los idiomas de una memoria en la interfaz web?",
      "options": [
        "Introduciendo los códigos de configuración regional, como en-us o fr-fr.",
        "Introduciendo el porcentaje mínimo de coincidencia.",
        "Copiando el nombre de un archivo de destino.",
        "Seleccionando el estado de cada unidad en «System Fields»."
      ]
    }
  },
  {
    "sourceId": "n2-324",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What is a Location in the Cloud?",
      "options": [
        "The Cloud equivalent of a folder on your hard disk.",
        "A pair of translation units.",
        "A batch verification stage.",
        "A segment confirmation status."
      ]
    },
    "es": {
      "prompt": "¿Qué es una ubicación («Location») en la nube?",
      "options": [
        "El equivalente de una carpeta del disco.",
        "Un par de unidades de traducción.",
        "Una fase de verificación por lotes.",
        "Un estado de confirmación de segmento."
      ]
    }
  },
  {
    "sourceId": "n2-325",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What might you create different locations for?",
      "options": [
        "To store TMs, projects, etc. for specific clients, for example.",
        "To batch-confirm translated segments.",
        "To change the Editor font size.",
        "To replace the TM with neural suggestions."
      ]
    },
    "es": {
      "prompt": "¿Para qué puedes crear distintas ubicaciones?",
      "options": [
        "Para organizar memorias y proyectos de clientes concretos, por ejemplo.",
        "Para confirmar por lotes los segmentos traducidos.",
        "Para cambiar el tamaño de letra del Editor.",
        "Para sustituir la memoria por coincidencias neuronales."
      ]
    }
  },
  {
    "sourceId": "n1-365a",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Which example represents a translation unit stored in a TM?",
      "options": [
        "The English sentence ‘The configuration can be done through the Control Panel’ paired with its German translation.",
        "A multilingual entry for the term ‘Control Panel’.",
        "The project name and the customer name.",
        "A warning that the source and target end in different punctuation."
      ]
    },
    "es": {
      "prompt": "¿Qué ejemplo representa una unidad de traducción guardada en la memoria?",
      "options": [
        "La oración inglesa «The configuration can be done through the Control Panel» emparejada con su traducción al alemán.",
        "Una ficha multilingüe del término «Control Panel».",
        "El nombre del proyecto y el del cliente.",
        "Un aviso de que la puntuación final del original y la traducción es distinta."
      ]
    }
  },
  {
    "sourceId": "n1-365b",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Which example represents an entry in a termbase?",
      "options": [
        "‘Control Panel’, ‘Systemsteuerung’, ‘Panneau de configuration’ and ‘Panel de control’ grouped in one entry.",
        "Two complete sentences in a TM, one in English and the other in German.",
        "A report showing the percentage of context matches in a file.",
        "A pair of segments linked in an alignment, with a confidence score."
      ]
    },
    "es": {
      "prompt": "¿Qué ejemplo representa una entrada de una base terminológica?",
      "options": [
        "«Control Panel», «Systemsteuerung», «Panneau de configuration» y «Panel de control» agrupados en una ficha.",
        "Dos oraciones completas, una en inglés y la otra en alemán, guardadas en una memoria.",
        "Un informe con el porcentaje de coincidencias de contexto de un archivo.",
        "Un par de segmentos alineados con su puntuación de confianza."
      ]
    }
  },
  {
    "sourceId": "n1-371",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Why should you use a termbase when you already have a TM?",
      "options": [
        "Because it is much more convenient when looking up terminology, as the terms will be automatically suggested as you type.",
        "It always retrieves a full sentence through concordance.",
        "It confirms every segment containing a term automatically.",
        "It replaces the spell checker."
      ]
    },
    "es": {
      "prompt": "Si ya tienes una memoria, ¿qué ventaja tiene consultar los términos en una base terminológica?",
      "options": [
        "La base permite que se sugieran términos automáticamente mientras escribes.",
        "La base recupera siempre la oración completa en concordancia.",
        "La base confirma automáticamente cualquier segmento con términos.",
        "La base sustituye al corrector de ortografía."
      ]
    }
  },
  {
    "sourceId": "n1-372",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "When is it especially convenient to have a termbase alongside the TM?",
      "options": [
        "When the sentences (that the TM might retrieve as concordance results) are very long.",
        "When all segments have PerfectMatch.",
        "When saving the SDLXLIFF as Word.",
        "When creating a return package without translations."
      ]
    },
    "es": {
      "prompt": "¿Cuándo resulta especialmente útil combinar una base terminológica con la memoria?",
      "options": [
        "Cuando las frases que recuperaría la concordancia son muy largas.",
        "Cuando todos los segmentos tienen PerfectMatch.",
        "Cuando necesitas guardar el SDLXLIFF como Word.",
        "Cuando quieres crear un paquete de retorno sin traducciones."
      ]
    }
  },
  {
    "sourceId": "n1-374",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "How do the linguistic units and descriptions in a TM and a termbase differ?",
      "options": [
        "A TM stores source–target segment pairs, while a termbase stores terms with descriptive information.",
        "The TM stores term definitions and the termbase stores full bilingual sentences.",
        "The TM stores tags and the termbase only stores file names.",
        "Both store the same terminology entries."
      ]
    },
    "es": {
      "prompt": "En cuanto al contenido lingüístico, ¿qué distingue una base de una memoria?",
      "options": [
        "La memoria guarda pares de segmentos y la base reúne términos con información descriptiva.",
        "La memoria guarda definiciones de términos y la base guarda oraciones bilingües completas.",
        "La memoria guarda etiquetas y la base solo nombres de archivos.",
        "Ambas guardan las mismas fichas terminológicas."
      ]
    }
  },
  {
    "sourceId": "n1-375",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What are some examples of additional information that can be stored by termbases?",
      "options": [
        "Definitions, notes and grammatical gender.",
        "Package paths, analysis percentages and due dates.",
        "Licence codes, install dates and activation statuses.",
        "Alignment scores, match thresholds and confirmation statuses."
      ]
    },
    "es": {
      "prompt": "¿Qué información adicional admite una base terminológica?",
      "options": [
        "Definiciones, notas y género gramatical.",
        "Rutas de paquetes, porcentajes de análisis y plazos de entrega.",
        "Códigos de licencia, fechas de instalación y estados de activación.",
        "Puntuaciones de alineación, umbrales de similitud y estados de confirmación."
      ]
    }
  },
  {
    "sourceId": "n1-376",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What are some of the advantages of using a termbase alongside a TM?",
      "options": [
        "a) Terms will be automatically suggested while you type. It eliminates the trouble of having to search for them (or even remember they are there). b) Term suggestions are easily inserted into the target cell. It saves time when inserting long expressions. c) You do NOT have to manually type the same terms repeatedly throughout the document. It avoids spelling mistakes. d) It prevents you from alternating between different variants for the same term, which might confuse the reader. Greater consistency. Greater quality.",
        "It generates every target file without verification.",
        "It confirms fuzzy matches and sets their percentages.",
        "It converts repeated segments into forbidden terms."
      ]
    },
    "es": {
      "prompt": "¿Qué ventajas ofrece una base terminológica junto con una memoria?",
      "options": [
        "Sugiere términos que puedes insertar directamente, lo que ahorra tiempo y mejora la coherencia.",
        "Genera todos los destinos sin verificar la traducción.",
        "Confirma coincidencias parciales y elige sus porcentajes.",
        "Convierte segmentos repetidos en términos prohibidos."
      ]
    }
  },
  {
    "sourceId": "n1-378",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What kind of element helps you set up your termbase?",
      "options": [
        "A wizard.",
        "A native preview.",
        "An analysis task.",
        "An alignment report."
      ]
    },
    "es": {
      "prompt": "¿Qué tipo de elemento te ayuda a configurar una base terminológica?",
      "options": [
        "Un asistente.",
        "Una vista previa nativa.",
        "Una tarea de análisis.",
        "Un informe de alineación."
      ]
    }
  },
  {
    "sourceId": "n1-379",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What is the simplest and quickest way to create a termbase?",
      "options": [
        "Using a predefined termbase template.",
        "Import a return package first.",
        "Run Finalize on the project.",
        "Convert the bilingual file to a TM."
      ]
    },
    "es": {
      "prompt": "¿Qué método permite crear una base terminológica de forma sencilla y rápida?",
      "options": [
        "Usar una plantilla de base terminológica predefinida.",
        "Importar primero un paquete de retorno.",
        "Ejecutar «Finalize» en el proyecto.",
        "Convertir el archivo bilingüe en una memoria."
      ]
    }
  },
  {
    "sourceId": "n1-380",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "When creating a termbase, what is the ‘friendly name’ field?",
      "options": [
        "The name by which the termbase will appear when you use it in Trados.",
        "To specify its import format.",
        "To set the current project's language pair.",
        "To choose the name of the main TM."
      ]
    },
    "es": {
      "prompt": "¿Para qué sirve el campo «friendly name» al crear una base terminológica?",
      "options": [
        "Para definir el nombre con el que aparecerá en Trados.",
        "Para especificar su formato de importación.",
        "Para fijar la combinación de idiomas del proyecto activo.",
        "Para elegir el nombre de la memoria principal."
      ]
    }
  },
  {
    "sourceId": "n1-381",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Which languages are selected by default in the predefined template used in the example?",
      "options": [
        "English and German.",
        "English and French.",
        "Spanish and German.",
        "French and English."
      ]
    },
    "es": {
      "prompt": "Al usar la plantilla predefinida del ejemplo, ¿qué idiomas aparecen por defecto?",
      "options": [
        "Inglés y alemán.",
        "Inglés y francés.",
        "Español y alemán.",
        "Francés e inglés."
      ]
    }
  },
  {
    "sourceId": "n1-384",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What do we call the fields that store additional information in a termbase?",
      "options": [
        "Descriptive fields.",
        "Concordance filters.",
        "System fields.",
        "Match thresholds."
      ]
    },
    "es": {
      "prompt": "¿Cómo se llaman los campos que guardan información adicional en la base?",
      "options": [
        "Campos descriptivos.",
        "Filtros de concordancia.",
        "Campos del sistema.",
        "Umbrales de coincidencia."
      ]
    }
  },
  {
    "sourceId": "n1-385",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "When creating a termbase, what can you set up by yourself if you wish to?",
      "options": [
        "The languages, the descriptive fields and the entry structure.",
        "Pre-translation order, tags and licence.",
        "The maximum match count and minimum threshold.",
        "Target format, due date and reviewer."
      ]
    },
    "es": {
      "prompt": "¿Qué puedes configurar al crear una base terminológica?",
      "options": [
        "Idiomas, campos descriptivos y estructura de la entrada.",
        "El orden de pretraducción, las etiquetas y la licencia.",
        "El número máximo de coincidencias y el umbral mínimo.",
        "El formato de destino, la fecha de entrega y el revisor."
      ]
    }
  },
  {
    "sourceId": "n1-386",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "In which 'metro station' of the project creation wizard can you select or create a termbase?",
      "options": [
        "Termbases.",
        "Translation Resources.",
        "PerfectMatch.",
        "Batch Tasks."
      ]
    },
    "es": {
      "prompt": "¿En qué paso del asistente de proyectos puedes seleccionar o crear una base terminológica?",
      "options": [
        "«Termbases».",
        "«Translation Resources».",
        "«PerfectMatch».",
        "«Batch Tasks»."
      ]
    }
  },
  {
    "sourceId": "n1-387",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Which command creates a new termbase?",
      "options": [
        "Create > New File-based Termbase.",
        "Create > New File-based Translation Memory.",
        "Use > Cloud-based resources.",
        "Import > Advanced Import."
      ]
    },
    "es": {
      "prompt": "¿Qué comando crea una base terminológica local nueva?",
      "options": [
        "Create > New File-based Termbase.",
        "Create > New File-based Translation Memory.",
        "Use > Cloud-based resources.",
        "Import > Advanced Import."
      ]
    }
  },
  {
    "sourceId": "n1-388",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Which predefined termbase template is used in the Level 1 training?",
      "options": [
        "Bilingual termbase.",
        "New project template.",
        "Multilingual XML.",
        "File-based translation memory."
      ]
    },
    "es": {
      "prompt": "¿Qué plantilla terminológica se usa en los ejercicios de nivel 1?",
      "options": [
        "«Bilingual termbase».",
        "«New project template».",
        "«Multilingual XML».",
        "«File-based translation memory»."
      ]
    }
  },
  {
    "sourceId": "n1-393",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What is AutoSuggest?",
      "options": [
        "The technique of typing the first letter of a match so that you can insert it in the target segment.",
        "Confirm all repeated segments at once.",
        "Search every TM sentence for a string.",
        "Copy the source structure to target."
      ]
    },
    "es": {
      "prompt": "¿En qué consiste AutoSuggest?",
      "options": [
        "En teclear el inicio de una sugerencia para poder insertarla en el destino.",
        "En confirmar todos los segmentos repetidos al mismo tiempo.",
        "En buscar todas las oraciones con una cadena en la memoria.",
        "En copiar la estructura del original al destino."
      ]
    }
  },
  {
    "sourceId": "n1-394",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Which ribbon button adds a source/target term pair to the termbase?",
      "options": [
        "Quick Add New Term.",
        "Add Files.",
        "Apply Translation.",
        "Import into Translation Memory."
      ]
    },
    "es": {
      "prompt": "¿Qué botón añade rápidamente un par de términos de origen y destino?",
      "options": [
        "«Quick Add New Term».",
        "«Add Files».",
        "«Apply Translation».",
        "«Import into Translation Memory»."
      ]
    }
  },
  {
    "sourceId": "n1-395",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What is the keyboard shortcut for Quick Add New Term?",
      "options": [
        "Ctrl+Shift+F2.",
        "Ctrl+Shift+F.",
        "Ctrl+Shift+N.",
        "Ctrl+T."
      ]
    },
    "es": {
      "prompt": "¿Cuál es el atajo de «Quick Add New Term»?",
      "options": [
        "Ctrl+Mayús+F2.",
        "Ctrl+Mayús+F.",
        "Ctrl+Mayús+N.",
        "Ctrl+T."
      ]
    }
  },
  {
    "sourceId": "n1-396",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Before clicking Quick Add New Term, what should you select?",
      "options": [
        "The source term and its target equivalent.",
        "The source file and its return package.",
        "The two TM languages and their settings.",
        "The review comment and its severity."
      ]
    },
    "es": {
      "prompt": "¿Qué debes seleccionar antes de pulsar «Quick Add New Term»?",
      "options": [
        "El término de origen y su equivalente en destino.",
        "El archivo de origen y su paquete de retorno.",
        "Los dos idiomas de la memoria y su configuración.",
        "El comentario de revisión y su gravedad."
      ]
    }
  },
  {
    "sourceId": "n1-397",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Which window displays the source term, the target term and the name of the termbase?",
      "options": [
        "The Term Recognition window.",
        "Translation Results.",
        "System Fields.",
        "Alignment Navigation."
      ]
    },
    "es": {
      "prompt": "¿Qué ventana muestra el término de origen, el de destino y el nombre de la base?",
      "options": [
        "«Term Recognition».",
        "«Translation Results».",
        "«System Fields».",
        "«Alignment Navigation»."
      ]
    }
  },
  {
    "sourceId": "n1-398",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "How is a term found in the termbase indicated in the source segment?",
      "options": [
        "With a red line.",
        "A blue placeable underline.",
        "A confirmation tick.",
        "A green alignment line."
      ]
    },
    "es": {
      "prompt": "¿Cómo se marca en el original un término reconocido en la base?",
      "options": [
        "Con una línea roja.",
        "Con un subrayado azul de elemento insertable.",
        "Con una marca de confirmación.",
        "Con una línea verde de alineación."
      ]
    }
  },
  {
    "sourceId": "n1-399",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "(Example.) You take a picture with your smartphone camera. How would the cloud storage work in this case?",
      "options": [
        "i) The image file is uploaded automatically to a Cloud storage location (provided that you have an Internet connection), as well as residing on your phone. ii) From this moment on, the photo can be retrieved from any device that is connected to your Cloud storage (e.g. your PC, tablet or TV set). iii) If you lose your phone, you WILL lose the hardware itself, BUT NOT the data, as it WILL continue to be safely stored in the cloud.",
        "It moves immediately to the TM and is erased from the phone.",
        "It is only accessible from the Studio termbase.",
        "Losing the device deletes its cloud copy."
      ]
    },
    "es": {
      "prompt": "Si el móvil sincroniza una foto con la nube, ¿qué ocurre con el archivo?",
      "options": [
        "Se conserva en el móvil y se carga en línea. Puedes recuperarlo desde otro dispositivo incluso si pierdes el móvil.",
        "Se mueve de inmediato a la memoria de traducción y se borra del móvil.",
        "Solo está disponible desde la base terminológica de Studio.",
        "La pérdida del dispositivo borra cualquier copia en la nube."
      ]
    }
  },
  {
    "sourceId": "n1-402",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What is the name of the Trados Studio Edition that is in the Cloud?",
      "options": [
        "Team Edition.",
        "Freelance Edition.",
        "Local Professional Edition.",
        "The 30-day trial."
      ]
    },
    "es": {
      "prompt": "Según la denominación del material, ¿qué edición se orienta al trabajo colaborativo en la nube?",
      "options": [
        "Team Edition.",
        "Freelance Edition.",
        "Professional Edition local.",
        "La versión de prueba de 30 días."
      ]
    }
  },
  {
    "sourceId": "n1-403",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Among other professionals, who is the Team Edition useful to?",
      "options": [
        "Project managers, translators and reviewers.",
        "Licence administrators only.",
        "Only linguists who do not collaborate on projects.",
        "Only PDF conversion specialists."
      ]
    },
    "es": {
      "prompt": "¿A qué perfiles resulta útil Trados Team?",
      "options": [
        "Responsables de proyecto, traductores y revisores.",
        "Solo administradores de licencias.",
        "Solo lingüistas que no colaboran en proyectos.",
        "Solo especialistas en convertir archivos PDF."
      ]
    }
  },
  {
    "sourceId": "n1-404",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Among other uses, what is the Team Edition useful for?",
      "options": [
        " Working seamlessly as a team. Accessing common language resources in real time from different locations.",
        "To keep each memory isolated on one computer.",
        "To replace review with local automated filters.",
        "To generate only monolingual glossaries offline."
      ]
    },
    "es": {
      "prompt": "¿Para qué resulta útil Trados Team?",
      "options": [
        "Para colaborar en equipo y compartir recursos lingüísticos en tiempo real desde distintas ubicaciones.",
        "Para mantener cada memoria aislada en un único equipo.",
        "Para sustituir la revisión con prefiltros automáticos locales.",
        "Para generar únicamente glosarios monolingües sin conexión."
      ]
    }
  },
  {
    "sourceId": "n1-405",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Apart from Trados Studio itself, where can you access cloud features from? Does this include a tablet?",
      "options": [
        "From a Web browser. YES.",
        "Only in the native Word application.",
        "Only in the Files view on a Windows computer.",
        "Only in a local glossary conversion application."
      ]
    },
    "es": {
      "prompt": "Además de Studio, ¿desde dónde puedes acceder a las funciones en la nube?",
      "options": [
        "Desde un navegador web, también en una tableta.",
        "Solo desde la aplicación nativa de Word.",
        "Solo desde la vista Archivos de un equipo Windows.",
        "Solo desde un programa local de conversión de glosarios."
      ]
    }
  },
  {
    "sourceId": "n1-406",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Is Trados Cloud device-dependent or device-independent?",
      "options": [
        "Device-independent: you can access it from different compatible devices.",
        "they only work on the computer that created the project.",
        "only the machine that stores the local TM can be used.",
        "only the project manager’s computer can access them."
      ]
    },
    "es": {
      "prompt": "¿Es Trados en la nube dependiente o independiente del dispositivo?",
      "options": [
        "Independiente: puedes acceder desde diferentes dispositivos compatibles.",
        "solo funcionan en el equipo donde se creó el proyecto.",
        "solo se puede usar el ordenador que aloja la memoria local.",
        "solo es posible acceder desde el equipo del responsable del proyecto."
      ]
    }
  },
  {
    "sourceId": "n1-408",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "When logging in from within Trados, what is typically your username?",
      "options": [
        "Your email address.",
        "The Windows licence number.",
        "The name of the local translation memory.",
        "The source language code."
      ]
    },
    "es": {
      "prompt": "Al iniciar sesión desde Trados, ¿qué suele usarse como nombre de usuario?",
      "options": [
        "La dirección de correo electrónico.",
        "El número de licencia de Windows.",
        "El nombre de la memoria local.",
        "El código del idioma de origen."
      ]
    }
  },
  {
    "sourceId": "n2-326",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What is the default location?",
      "options": [
        "Root.",
        "Project Templates.",
        "Termbases.",
        "Target Files."
      ]
    },
    "es": {
      "prompt": "¿Cuál es la ubicación predeterminada en la nube?",
      "options": [
        "«Root».",
        "«Project Templates».",
        "«Termbases».",
        "«Target Files»."
      ]
    }
  },
  {
    "sourceId": "n2-327",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What additional settings can be configured for a Cloud TM?",
      "options": [
        "Copyright information and a description, for example.",
        "The passwords of its users.",
        "The status of every target file.",
        "The due dates of every project."
      ]
    },
    "es": {
      "prompt": "¿Qué datos adicionales puedes configurar en una memoria en la nube?",
      "options": [
        "La descripción y los derechos de autor, por ejemplo.",
        "Las contraseñas de los usuarios que la consultan.",
        "El estado de cada archivo de destino.",
        "Las fechas de entrega de cada proyecto."
      ]
    }
  },
  {
    "sourceId": "n2-328",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What is the difference between a master TM and a reference TM?",
      "options": [
        "The master TM stores new translations, whereas the reference TM is used ONLY for lookup.",
        "Both are always updated in the same way.",
        "The master TM is only searched and the reference TM stores new translations.",
        "The master TM holds terms and the reference TM stores reports."
      ]
    },
    "es": {
      "prompt": "¿Qué distingue una memoria principal de una de referencia?",
      "options": [
        "La principal guarda traducciones nuevas y la de referencia solo se consulta.",
        "Ambas se actualizan siempre de la misma manera.",
        "La principal solo se consulta y la de referencia guarda nuevas traducciones.",
        "La principal contiene términos y la de referencia almacena informes."
      ]
    }
  },
  {
    "sourceId": "n2-330",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How do you know that the import has finished?",
      "options": [
        "A message pops up in the upper-right corner of the browser window.",
        "Studio Editor opens automatically.",
        "A return package is generated in the local folder.",
        "The original TM is removed from the list."
      ]
    },
    "es": {
      "prompt": "¿Cómo sabes que ha terminado la importación?",
      "options": [
        "Aparece un mensaje en la esquina superior derecha del navegador.",
        "Se abre automáticamente el Editor de Studio.",
        "Se genera un paquete de retorno en la carpeta local.",
        "Se elimina la memoria original de la lista."
      ]
    }
  },
  {
    "sourceId": "n2-331",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Where can you check the number of units of a Cloud TM?",
      "options": [
        "Next to the TM name.",
        "In the latest project's target file.",
        "Beside the NMT provider icon.",
        "In Word List."
      ]
    },
    "es": {
      "prompt": "¿Dónde consultas cuántas unidades tiene una memoria en la nube?",
      "options": [
        "Junto a su nombre.",
        "En el archivo de destino del último proyecto.",
        "Junto al icono del proveedor de NMT.",
        "En «Word List»."
      ]
    }
  },
  {
    "sourceId": "n2-333",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What do you assign to the TMs when migrating them to the cloud?",
      "options": [
        "The required location, field template and language processing rules.",
        "Reviewer, due date and target format.",
        "QA profile, glossary and preview window.",
        "Confirmation status, segment filter and word list."
      ]
    },
    "es": {
      "prompt": "¿Qué seleccionas al migrar una memoria a la nube?",
      "options": [
        "Ubicación, plantilla de campos y reglas de procesamiento de idiomas.",
        "Revisor, fecha de entrega y formato de destino.",
        "Perfil de QA, glosario y ventana de vista previa.",
        "Estado de confirmación, filtro de segmentos y lista de palabras."
      ]
    }
  },
  {
    "sourceId": "n2-334",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Which button of the web interface shows the content of the TM?",
      "options": [
        "TM Maintenance.",
        "New Termbase.",
        "Create cloud project.",
        "Translate as single document."
      ]
    },
    "es": {
      "prompt": "¿Qué botón de la interfaz web abre el contenido de la memoria?",
      "options": [
        "«TM Maintenance».",
        "«New Termbase».",
        "«Create cloud project».",
        "«Translate as single document»."
      ]
    }
  },
  {
    "sourceId": "n2-335",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Which basic TM maintenance tasks can you do in the web interface?",
      "options": [
        "Editing and deleting translation units (and filtering units).",
        "Generate target files and make return packages.",
        "Insert tags in documents and confirm review.",
        "Change the spell checker and review document layout."
      ]
    },
    "es": {
      "prompt": "¿Qué tareas básicas de mantenimiento admite la interfaz web?",
      "options": [
        "Editar, eliminar y filtrar unidades de traducción.",
        "Generar archivos de destino y crear paquetes de retorno.",
        "Insertar etiquetas en documentos y confirmar la revisión.",
        "Cambiar el corrector ortográfico y revisar la maquetación."
      ]
    }
  },
  {
    "sourceId": "n2-336",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How do you save the changes made to a TU in the web interface?",
      "options": [
        "By clicking Confirm changes.",
        "Click Show Filters.",
        "Click Delete.",
        "Click TM Maintenance."
      ]
    },
    "es": {
      "prompt": "¿Cómo guardas los cambios hechos en una unidad en la interfaz web?",
      "options": [
        "Pulsando «Confirm changes».",
        "Pulsando «Show Filters».",
        "Pulsando «Delete».",
        "Pulsando «TM Maintenance»."
      ]
    }
  },
  {
    "sourceId": "n2-337",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How long does the unconfirmed icon remain next to an edited TU?",
      "options": [
        "Until you click Confirm Changes.",
        "Until Filters is switched Off.",
        "Until a Studio project opens.",
        "Until the browser tab closes."
      ]
    },
    "es": {
      "prompt": "¿Hasta cuándo aparece el icono sin confirmar en una unidad editada?",
      "options": [
        "Hasta que pulsas «Confirm Changes».",
        "Hasta que cambias al filtro «Off».",
        "Hasta que abres un proyecto de Studio.",
        "Hasta que cierras la pestaña del navegador."
      ]
    }
  },
  {
    "sourceId": "n2-338",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What happens when you click Delete in the web interface?",
      "options": [
        "The selected unit is removed instantaneously.",
        "The unit is flagged red and waits for Commit Changes.",
        "The unit is written to a termbase.",
        "The entire TM is archived for review."
      ]
    },
    "es": {
      "prompt": "¿Qué ocurre al pulsar «Delete» en la interfaz web de mantenimiento?",
      "options": [
        "Se elimina de inmediato la unidad seleccionada.",
        "La unidad se marca en rojo y espera a «Commit Changes».",
        "La unidad se escribe en la base terminológica.",
        "Se archiva toda la memoria para revisión."
      ]
    }
  },
  {
    "sourceId": "n2-339",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How can you display only the units that contain a particular term?",
      "options": [
        "By clicking Show Filters, setting the Filters switch to On, entering the string in the Source Text field and clicking Apply.",
        "Open System Fields, sort by date and select Confirm Changes.",
        "Open Termbases, add the term and run Import.",
        "Open the local project, choose Verify Files and apply With messages."
      ]
    },
    "es": {
      "prompt": "¿Cómo muestras solo unidades que contienen un término determinado en el origen?",
      "options": [
        "Abre «Show Filters», activa «Filters», escribe el texto en «Source Text» y pulsa «Apply».",
        "Abre «System Fields», ordena por fecha y pulsa «Confirm Changes».",
        "Abre «Termbases», añade el término y ejecuta «Import».",
        "Abre el proyecto local, elige «Verify Files» y aplica «With messages»."
      ]
    }
  },
  {
    "sourceId": "n2-340",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How can you display ALL units again after filtering?",
      "options": [
        "By setting the Filters switch to Off.",
        "Switch Filters On.",
        "Click Delete on the result.",
        "Click Confirm Changes on every unit."
      ]
    },
    "es": {
      "prompt": "¿Cómo vuelves a mostrar todas las unidades después de filtrar en la web?",
      "options": [
        "Poniendo «Filters» en «Off».",
        "Poniendo «Filters» en «On».",
        "Pulsando «Delete» sobre el resultado.",
        "Pulsando «Confirm Changes» en cada unidad."
      ]
    }
  },
  {
    "sourceId": "n2-342",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What is a translation engine used for?",
      "options": [
        "To make Cloud TMs (and other resources) accessible from Trados Studio.",
        "To save alignment results as Word files.",
        "To import QA profiles into the web editor.",
        "To check the tags of every project file."
      ]
    },
    "es": {
      "prompt": "¿Para qué sirve un motor de traducción en la nube?",
      "options": [
        "Para que las memorias y otros recursos en la nube estén disponibles desde Studio.",
        "Para guardar en formato Word el resultado de una alineación.",
        "Para importar perfiles de verificación en el Editor web.",
        "Para comprobar las etiquetas de todos los archivos del proyecto."
      ]
    }
  },
  {
    "sourceId": "n2-344",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "In the translation engine, which box determines which TM gets updated as you translate?",
      "options": [
        "The UPDATE box.",
        "Lookup.",
        "Case sensitive.",
        "Show Filters."
      ]
    },
    "es": {
      "prompt": "¿Qué casilla determina qué memoria se actualiza al traducir?",
      "options": [
        "«Update».",
        "«Lookup».",
        "«Case sensitive».",
        "«Show Filters»."
      ]
    }
  },
  {
    "sourceId": "n2-345",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What is a reference TM used for in a translation engine?",
      "options": [
        "ONLY for lookup: to offer matches and for concordance searches, but NOT to store new translations.",
        "To store every new translation without performing lookups.",
        "To store only review comments.",
        "To replace TM matches with neural suggestions."
      ]
    },
    "es": {
      "prompt": "¿Para qué se usa una memoria de referencia dentro de un motor?",
      "options": [
        "Para consultar coincidencias y concordancias sin guardar nuevas traducciones.",
        "Para almacenar todas las traducciones nuevas, sin consultas.",
        "Para guardar únicamente comentarios de revisión.",
        "Para reemplazar las coincidencias de memoria con sugerencias neuronales."
      ]
    }
  },
  {
    "sourceId": "n2-346",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Why might you add an NMT provider to a translation engine?",
      "options": [
        "To provide a machine translation suggestion if NO TM match is found.",
        "To turn the TM into a termbase.",
        "To generate a return package in the browser.",
        "To correct source tags automatically."
      ]
    },
    "es": {
      "prompt": "¿Por qué añadir un proveedor de NMT a un motor de traducción?",
      "options": [
        "Para obtener una sugerencia automática si no hay coincidencia de memoria.",
        "Para transformar la memoria en una base terminológica.",
        "Para generar un paquete de retorno desde el navegador.",
        "Para corregir de forma automática las etiquetas del original."
      ]
    }
  },
  {
    "sourceId": "n2-347",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What can you decide about the TMs inside a translation engine?",
      "options": [
        "Their sequence and which ones should be updated and which ones used only for lookup.",
        "The severity of all spelling checks.",
        "The order of languages in the translated SDLXLIFF.",
        "The number of package recipients and their due dates."
      ]
    },
    "es": {
      "prompt": "¿Qué puedes decidir sobre las memorias de un motor?",
      "options": [
        "Su orden y cuáles se actualizan o quedan solo para consulta.",
        "La gravedad de todas las comprobaciones ortográficas.",
        "El orden de los idiomas del archivo SDLXLIFF ya traducido.",
        "El número de destinatarios de los paquetes y sus plazos."
      ]
    }
  },
  {
    "sourceId": "n2-348",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "In which format is the sample glossary that is imported into the Cloud termbase?",
      "options": [
        "In MS Excel format.",
        "SDLTM.",
        "SDLALIGN.",
        "SDLPPX."
      ]
    },
    "es": {
      "prompt": "¿En qué formato está el glosario de ejemplo que se importa a la base web?",
      "options": [
        "MS Excel.",
        "SDLTM.",
        "SDLALIGN.",
        "SDLPPX."
      ]
    }
  },
  {
    "sourceId": "n2-349",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What should you do with the glossary columns before importing?",
      "options": [
        "Keep the English column and the target language column and delete the others.",
        "Keep only English and remove the target language.",
        "Keep all columns but remove the headers.",
        "Remove the languages and keep only review comments."
      ]
    },
    "es": {
      "prompt": "¿Qué haces con las columnas del glosario antes de importarlo en el ejemplo?",
      "options": [
        "Conservas la de inglés y la del idioma de destino y eliminas las demás.",
        "Conservas solo la de inglés y eliminas el idioma de destino.",
        "Conservas todas las columnas pero eliminas las cabeceras.",
        "Eliminas los idiomas y conservas solo los comentarios de revisión."
      ]
    }
  },
  {
    "sourceId": "n2-350",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Where can you create a new Cloud termbase in the web interface?",
      "options": [
        "In Terminology > Termbases (New Termbase).",
        "In Resources > Translation Memories, with New Translation Memory.",
        "In Projects, with New Project.",
        "In Review, with Export for Bilingual Review."
      ]
    },
    "es": {
      "prompt": "¿Dónde creas una nueva base en la nube desde la web?",
      "options": [
        "En Terminology > Termbases, con «New Termbase».",
        "En Resources > Translation Memories, con «New Translation Memory».",
        "En Projects, con «New Project».",
        "En Review, con «Export for Bilingual Review»."
      ]
    }
  },
  {
    "sourceId": "n2-352",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Which option is selected by default when creating a Cloud termbase?",
      "options": [
        "Create a new termbase from scratch.",
        "Import a translation memory.",
        "Migrate a local project to the cloud.",
        "Create a termbase automatically from a package."
      ]
    },
    "es": {
      "prompt": "¿Qué opción aparece seleccionada al crear una base en la nube?",
      "options": [
        "Crear una base desde cero.",
        "Importar una memoria de traducción.",
        "Migrar un proyecto local a la nube.",
        "Crear automáticamente una base a partir de un paquete."
      ]
    }
  },
  {
    "sourceId": "n2-353",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "When importing a glossary, why do column headers have to be mapped to termbase language names?",
      "options": [
        "Because the column headers could contain different language names (e.g., Eng., Anglais, Inglés).",
        "Languages are converted to review statuses.",
        "Headers determine QA severity.",
        "Columns are imported as native file tags."
      ]
    },
    "es": {
      "prompt": "¿Por qué debes vincular las cabeceras del glosario con los idiomas de la base?",
      "options": [
        "Porque pueden usar nombres o abreviaturas distintas para el mismo idioma.",
        "Porque los idiomas se convierten en estados de revisión.",
        "Porque las cabeceras determinan la gravedad de QA.",
        "Porque las columnas se importan como etiquetas del archivo nativo."
      ]
    }
  },
  {
    "sourceId": "n2-354",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How can you view the content of a Cloud termbase?",
      "options": [
        "By double-clicking the termbase name.",
        "Click Finalize in the project.",
        "Open System Fields in a TM.",
        "Run Analyze Files in Studio."
      ]
    },
    "es": {
      "prompt": "¿Cómo consultas el contenido de una base en la nube?",
      "options": [
        "Haciendo doble clic en el nombre de la base.",
        "Pulsando «Finalize» en el proyecto.",
        "Abriendo «System Fields» en una memoria.",
        "Ejecutando «Analyze Files» en Studio."
      ]
    }
  },
  {
    "sourceId": "n2-356",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Why is a local project created in this chapter rather than a cloud-based one?",
      "options": [
        "To create a project within Studio through which you can access cloud-based TMs and other resources.",
        "To make cloud resources automatically copy to SDLTM.",
        "To access cloud resources without signing in.",
        "To generate a separate web project that Studio cannot open."
      ]
    },
    "es": {
      "prompt": "¿Por qué se crea un proyecto local en el ejercicio sobre recursos en la nube?",
      "options": [
        "Para acceder desde Studio a memorias en la nube y otros recursos a través de un proyecto local.",
        "Para que los recursos en la nube se copien a SDLTM automáticamente.",
        "Para trabajar sin iniciar sesión antes de acceder a los recursos en la nube.",
        "Para generar un proyecto web independiente que no se pueda abrir en Studio."
      ]
    }
  },
  {
    "sourceId": "n2-358",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How can you add the translation engine to a Studio project?",
      "options": [
        "On the Translation Resources page, with Use > Cloud-based resources…, selecting Translation Engines in the dropdown list.",
        "In Termbases > Use > File-based Termbase, selecting the TM.",
        "In Project Files > Add Files, selecting the provider installer.",
        "In Verification > QA Checker, importing an NMT profile."
      ]
    },
    "es": {
      "prompt": "¿Cómo añades un motor de traducción al proyecto en Studio?",
      "options": [
        "En Translation Resources > Use > Cloud-based resources, seleccionando «Translation Engines».",
        "En Termbases > Use > File-based Termbase, seleccionando la memoria.",
        "En Project Files > Add Files, eligiendo el instalador del proveedor.",
        "En Verification > QA Checker, importando un perfil de NMT."
      ]
    }
  },
  {
    "sourceId": "n2-360",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How can you add a Cloud termbase to a Studio project?",
      "options": [
        "On the Termbases page, with Use > Cloud-based terminology.",
        "In Translation Resources > Use > File-based Translation Memory.",
        "In Review > Track Changes > Show Markup.",
        "In Project Files > Add Files > Reference."
      ]
    },
    "es": {
      "prompt": "¿Cómo añades una base terminológica en la nube a un proyecto de Studio?",
      "options": [
        "En Termbases > Use > Cloud-based terminology.",
        "En Translation Resources > Use > File-based Translation Memory.",
        "En Review > Track Changes > Show Markup.",
        "En Project Files > Add Files > Reference."
      ]
    }
  },
  {
    "sourceId": "n2-362",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What are the advantages of translating with Cloud resources?",
      "options": [
        " They can be used simultaneously by multiple users in different geographic locations. They are stored safely in the Cloud and remain there even if your device gets lost.",
        "They replace access control and disable backups.",
        "They can only be used on the computer that created them.",
        "They remove the need to confirm translated segments."
      ]
    },
    "es": {
      "prompt": "¿Qué ventajas ofrece traducir con recursos en la nube?",
      "options": [
        "Pueden usarlos varias personas simultáneamente y siguen disponibles si se pierde el dispositivo.",
        "Sustituyen el control de acceso y desactivan las copias de seguridad.",
        "Se usan únicamente en el equipo que los creó.",
        "Eliminan la necesidad de confirmar los segmentos traducidos."
      ]
    }
  },
  {
    "sourceId": "n2-364",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What is the difference between Quick Add New Term and Add New Term?",
      "options": [
        "Quick Add New Term adds the entry in the background (without a confirmation message), whereas Add New Term allows you to check and edit the entry before adding it.",
        "The first stores in a TM and the second creates a package.",
        "The first always opens the editor and the second saves without it.",
        "The first only works with cloud TMs and the second with SDLXLIFF."
      ]
    },
    "es": {
      "prompt": "¿Qué distingue «Quick Add New Term» de «Add New Term»?",
      "options": [
        "La primera añade en segundo plano. La segunda permite revisar y editar la entrada antes de añadirla.",
        "La primera guarda en la memoria. La segunda genera un paquete.",
        "La primera siempre abre el editor y la segunda guarda sin mostrarlo.",
        "La primera solo funciona con memorias en la nube y la segunda con SDLXLIFF."
      ]
    }
  },
  {
    "sourceId": "n2-365",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Where are concordance hits shown?",
      "options": [
        "In the Concordance window above the document.",
        "In Term Recognition, below the entries.",
        "In Reports, below the analysis data.",
        "In the QA Checker window, next to the score."
      ]
    },
    "es": {
      "prompt": "¿Dónde aparecen los resultados de concordancia en el ejercicio?",
      "options": [
        "En la ventana «Concordance», encima del documento.",
        "En «Term Recognition», debajo de las fichas.",
        "En Informes, debajo de los datos de análisis.",
        "En la ventana de QA Checker, junto a la puntuación."
      ]
    }
  },
  {
    "sourceId": "n2-366",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "When will the master TM of the translation engine be updated?",
      "options": [
        "When you finalize the project.",
        "When the project is created before confirming any segments.",
        "When the reference TM is opened.",
        "When the native preview is saved."
      ]
    },
    "es": {
      "prompt": "¿Cuándo se actualiza la memoria principal del motor en el flujo descrito?",
      "options": [
        "Al finalizar el proyecto.",
        "Al crear el proyecto sin confirmar segmentos.",
        "Al abrir la memoria de referencia.",
        "Al guardar la vista previa nativa."
      ]
    }
  },
  {
    "sourceId": "n2-368",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What can you enter in the cloud project wizard?",
      "options": [
        "The project name, due date, location, template, etc.",
        "Only the account name and password.",
        "Only the QA profile and spell checker.",
        "Concordance history and the number of approved terms."
      ]
    },
    "es": {
      "prompt": "¿Qué datos puedes introducir en el asistente de proyectos en la nube?",
      "options": [
        "El nombre del proyecto, el plazo, la ubicación y la plantilla.",
        "Solo el nombre y la contraseña de la cuenta.",
        "Solo el perfil de QA y el corrector ortográfico.",
        "El historial de concordancia y el número de términos aprobados."
      ]
    }
  },
  {
    "sourceId": "n1-390",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "You are translating “The spaceship was leaving the space dock” in Trados. The term spaceship occurs in later segments. What should you do?",
      "options": [
        "Adding the term to the termbase.",
        "Convert spaceship to a formatting tag.",
        "Exclude every segment containing it from analysis.",
        "Create a project template for that one word."
      ]
    },
    "es": {
      "prompt": "En un proyecto de Trados aparece «The spaceship was leaving the space dock». Si «spaceship» se repite más adelante, ¿qué conviene hacer?",
      "options": [
        "Añadir el término a la base terminológica.",
        "Convertir «spaceship» en una etiqueta de formato.",
        "Excluir del análisis todos los segmentos con ese término.",
        "Crear una plantilla de proyecto para esa única palabra."
      ]
    }
  },
  {
    "sourceId": "n1-409",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "When logging in from within Trados, how can you get an initial password?",
      "options": [
        "You will receive it by email.",
        "In the analysis report.",
        "In the project TM.",
        "In the return package."
      ]
    },
    "es": {
      "prompt": "¿Cómo recibes la contraseña inicial en el flujo de acceso descrito?",
      "options": [
        "Por correo electrónico.",
        "En el informe de análisis.",
        "En la memoria del proyecto.",
        "En el paquete de retorno."
      ]
    }
  },
  {
    "sourceId": "n1-410",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What are some of the advantages of a Cloud TM?",
      "options": [
        " It can be used simultaneously by multiple users in different geographic locations and in real-time. It is safely stored in the Cloud, meaning that it will remain there even if your end user device gets lost.",
        "It only permits one user, preventing other translators from making edits.",
        "It saves every term from each segment to the termbase automatically.",
        "It upgrades the application edition and signs off translations on opening."
      ]
    },
    "es": {
      "prompt": "¿Qué ventajas ofrece una memoria en la nube?",
      "options": [
        "Puede compartirse en tiempo real desde distintas ubicaciones y sigue disponible aunque pierdas el dispositivo.",
        "Solo admite un usuario, lo que impide que otros traductores la modifiquen.",
        "Guarda automáticamente en la base todos los términos que incluye cada segmento.",
        "Actualiza la edición del programa y valida las traducciones al abrirlas."
      ]
    }
  },
  {
    "sourceId": "n1-411",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "In the Cloud, what is the Location equivalent to?",
      "options": [
        "A folder on your hard disk.",
        "A translation unit.",
        "A formatting tag.",
        "A QA profile."
      ]
    },
    "es": {
      "prompt": "¿A qué equivale una «Location» en la nube?",
      "options": [
        "A una carpeta del disco.",
        "A una unidad de traducción.",
        "A una etiqueta de formato.",
        "A un perfil de verificación."
      ]
    }
  },
  {
    "sourceId": "n1-413",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What are some things that a location may store?",
      "options": [
        "TMs and projects.",
        "Only sign-in credentials.",
        "Only external review profiles.",
        "Only disk analysis logs."
      ]
    },
    "es": {
      "prompt": "¿Qué puedes guardar en una ubicación de la nube?",
      "options": [
        "Memorias de traducción y proyectos.",
        "Solo credenciales de acceso.",
        "Solo perfiles de revisión externa.",
        "Solo registros de análisis de disco."
      ]
    }
  },
  {
    "sourceId": "n1-414",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What are some additional settings that can be configured for a Cloud TM?",
      "options": [
        "Copyright information and a description.",
        "Segment confirmation order.",
        "Target font size in Editor.",
        "Spelling warning severity."
      ]
    },
    "es": {
      "prompt": "¿Qué datos adicionales puedes definir al crear una memoria en la nube?",
      "options": [
        "Una descripción e información sobre derechos de autor.",
        "El orden de confirmación de los segmentos.",
        "El tamaño de letra de destino en el Editor.",
        "El nivel de gravedad de los avisos ortográficos."
      ]
    }
  },
  {
    "sourceId": "n1-415",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "When you upload a TM to the cloud, how can you reassure yourself that it has been done successfully?",
      "options": [
        "Clicking the TM Maintenance button to show the content of the TM in a side-by-side view.",
        "Open Show Markup to view review comments.",
        "Select Save Target As to regenerate the report.",
        "Open Alignment Navigation to confirm the links."
      ]
    },
    "es": {
      "prompt": "¿Cómo puedes comprobar que se ha cargado una memoria en la nube?",
      "options": [
        "Abriendo «TM Maintenance» para consultar los pares de segmentos en paralelo.",
        "Abriendo «Show Markup» para ver los comentarios de revisión.",
        "Seleccionando «Save Target As» para regenerar el informe.",
        "Abriendo «Alignment Navigation» para confirmar las líneas."
      ]
    }
  },
  {
    "sourceId": "n1-416",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "After logging in, what does the popup window show?",
      "options": [
        "Your user name and the Trados package that your account has access to.",
        "The most recently confirmed units and their scores.",
        "Untranslated files and the minimum match threshold.",
        "The source language and forbidden term count."
      ]
    },
    "es": {
      "prompt": "¿Qué muestra la ventana emergente tras iniciar sesión en Studio?",
      "options": [
        "Tu nombre de usuario y el paquete de Trados al que tienes acceso.",
        "Las últimas unidades confirmadas y su puntuación.",
        "Los archivos sin traducir y el umbral mínimo.",
        "El idioma de origen y el número de términos prohibidos."
      ]
    }
  },
  {
    "sourceId": "n1-417",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Where do you create a Cloud TM?",
      "options": [
        "In the Trados web interface (Resources > Linguistic Resources > Translation Memories).",
        "In Studio, on the Editor's Review tab.",
        "In Term Recognition, with Quick Add New Term.",
        "In Reports, with Analyze Files."
      ]
    },
    "es": {
      "prompt": "¿Dónde creas una memoria en la nube?",
      "options": [
        "En la interfaz web de Trados, dentro de Recursos lingüísticos > Memorias de traducción.",
        "En Studio, en la pestaña «Review» del Editor.",
        "En Term Recognition, con «Quick Add New Term».",
        "En Informes, con «Analyze Files»."
      ]
    }
  },
  {
    "sourceId": "n1-418",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Which location is used in the Level 1 training for ALL resources?",
      "options": [
        "The default Root location.",
        "Project Templates.",
        "Target Files.",
        "Term Recognition."
      ]
    },
    "es": {
      "prompt": "¿Qué ubicación usa el curso de nivel 1 para sus recursos?",
      "options": [
        "«Root», la ubicación predeterminada.",
        "«Project Templates».",
        "«Target Files».",
        "«Term Recognition»."
      ]
    }
  },
  {
    "sourceId": "n1-419",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "After importing a TM file, how can you check how much content has been imported?",
      "options": [
        "Looking at the number of units.",
        "Check the target file size.",
        "Count the QA Checker warnings.",
        "Count downloaded return packages."
      ]
    },
    "es": {
      "prompt": "Tras importar una memoria, ¿cómo compruebas cuánto contenido se ha incorporado?",
      "options": [
        "Consultando el recuento de unidades.",
        "Consultando el tamaño del archivo de destino.",
        "Contando los avisos de QA Checker.",
        "Contando los paquetes de retorno descargados."
      ]
    }
  },
  {
    "sourceId": "n1-420",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "We know that a translation engine can be seen as a box. What are 3 elements that this box may contain?",
      "options": [
        "TM(s), termbase(s) and an automated translation provider.",
        "Source projects, email templates and review profiles.",
        "Tags, spell checkers and target files.",
        "Analysis reports, return packages and previews."
      ]
    },
    "es": {
      "prompt": "¿Qué tres tipos de recurso puede reunir un motor de traducción?",
      "options": [
        "Memorias, bases terminológicas y un proveedor de traducción automática.",
        "Proyectos de origen, plantillas de correo y perfiles de revisión.",
        "Etiquetas, correctores ortográficos y archivos de destino.",
        "Informes de análisis, paquetes de retorno y vistas previas."
      ]
    }
  },
  {
    "sourceId": "n1-421",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Before you can use a Cloud TM, where do you have to place it?",
      "options": [
        "Inside a translation engine.",
        "In a verification report.",
        "In a bilingual Word template.",
        "In a QA Checker profile."
      ]
    },
    "es": {
      "prompt": "¿Dónde debe estar una memoria en la nube para usarla en Studio en el flujo descrito?",
      "options": [
        "Dentro de un motor de traducción.",
        "En un informe de verificación.",
        "En una plantilla de Word bilingüe.",
        "En un perfil de QA Checker."
      ]
    }
  },
  {
    "sourceId": "n1-423",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What are some of the parameters that Language processing rules define?",
      "options": [
        "Segmentation rules, date, time and number formats.",
        "Due dates, reviewers and package recipients.",
        "Licences, passwords and network permissions.",
        "QA percentages, warning colours and project names."
      ]
    },
    "es": {
      "prompt": "¿Qué definen las reglas de procesamiento de idiomas?",
      "options": [
        "Reglas de segmentación y formatos de fechas, horas y números.",
        "Plazos de entrega, revisores y destinatarios de paquetes.",
        "Licencias, contraseñas y permisos de red.",
        "Porcentajes de QA, colores de avisos y nombres de proyectos."
      ]
    }
  },
  {
    "sourceId": "n1-425",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Where can Cloud projects be created from?",
      "options": [
        "The web browser and Trados Studio.",
        "Only from Alignment.",
        "Only from the local MultiTerm installation.",
        "Only by importing a return package."
      ]
    },
    "es": {
      "prompt": "¿Desde dónde puedes crear proyectos en la nube?",
      "options": [
        "Desde el navegador web y desde Trados Studio.",
        "Solo desde la vista Alineación.",
        "Solo desde la instalación local de MultiTerm.",
        "Solo mediante la importación de un paquete de retorno."
      ]
    }
  },
  {
    "sourceId": "n1-427",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Compared with the wizard for local projects, how many steps does the wizard for Cloud projects have?",
      "options": [
        "Considerably fewer.",
        "It has the same steps in reverse order.",
        "It has more steps, because every QA profile must be set up first.",
        "It has exactly twice as many steps."
      ]
    },
    "es": {
      "prompt": "¿Cómo se compara el asistente de proyectos en la nube con el de proyectos locales?",
      "options": [
        "Tiene considerablemente menos pasos.",
        "Tiene los mismos pasos en el orden inverso.",
        "Tiene más pasos porque exige configurar primero todos los perfiles QA.",
        "Tiene exactamente el doble de pasos."
      ]
    }
  },
  {
    "sourceId": "n1-428",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Which window informs you that the upload of the project files is in progress?",
      "options": [
        "The Notifications window.",
        "Concordance.",
        "System Fields.",
        "Verification Message Details."
      ]
    },
    "es": {
      "prompt": "¿Qué ventana informa de que se están cargando los archivos del proyecto?",
      "options": [
        "«Notifications».",
        "«Concordance».",
        "«System Fields».",
        "«Verification Message Details»."
      ]
    }
  },
  {
    "sourceId": "n1-430",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What do file type configurations allow you to do?",
      "options": [
        "Customize how specific files are processed.",
        "Change the language pair of a loaded TM.",
        "Count repeated entries in a termbase.",
        "Give a reviewer access to the cloud."
      ]
    },
    "es": {
      "prompt": "¿Qué permiten las configuraciones de tipos de archivo?",
      "options": [
        "Personalizar cómo se procesan archivos de un tipo determinado.",
        "Cambiar la combinación de idiomas de una memoria cargada.",
        "Contar las entradas repetidas de una base terminológica.",
        "Autorizar a un revisor a entrar en la nube."
      ]
    }
  },
  {
    "sourceId": "n1-431",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Let us assume you want to specify that your project must NOT translate speaker notes in PowerPoint files. What should you use to do this?",
      "options": [
        "A File type configuration.",
        "A segment match filter in Editor.",
        "A lookup-only reference TM.",
        "A word replacement profile."
      ]
    },
    "es": {
      "prompt": "¿Qué usarías para excluir de la traducción las notas del orador de PowerPoint?",
      "options": [
        "Una configuración del tipo de archivo.",
        "Un filtro de coincidencias del Editor.",
        "Una memoria de referencia de solo consulta.",
        "Un perfil de sustitución de términos."
      ]
    }
  },
  {
    "sourceId": "n1-432",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "When you translate a Cloud project file through Trados Studio and a Cloud TM, every time you confirm a segment, which TM will be updated?",
      "options": [
        "The Cloud TM.",
        "A local SDLTM created for each segment.",
        "The reference TM even if updates are disabled.",
        "The original template TM even if it is outside the engine."
      ]
    },
    "es": {
      "prompt": "Si traduces en Studio un proyecto con memoria en la nube, ¿qué memoria se actualiza al confirmar?",
      "options": [
        "La memoria en la nube.",
        "Una memoria SDLTM local creada para cada segmento.",
        "La memoria de referencia aunque esté desactivada para actualización.",
        "La memoria de la plantilla original, aunque no esté en el motor."
      ]
    }
  },
  {
    "sourceId": "n2-370",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What are you prompted to select when saving a local project to the cloud?",
      "options": [
        "The location, template, translation engine, workflow, etc.",
        "Only the analysis file extension.",
        "A new password for each project file.",
        "The number of review messages and their authors."
      ]
    },
    "es": {
      "prompt": "¿Qué seleccionas al guardar un proyecto local en la nube?",
      "options": [
        "Ubicación, plantilla, motor, flujo de trabajo y otros datos del proyecto.",
        "Solo la extensión del archivo de análisis.",
        "Una contraseña nueva para cada archivo.",
        "El número de mensajes de revisión y sus autores."
      ]
    }
  },
  {
    "sourceId": "n2-371",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "When a local project is saved to the cloud, which resources are added to the project?",
      "options": [
        "The resources defined in the translation engine, instead of any local TMs or termbases.",
        "Only the local TMs from the project.",
        "Only the QA profile and spelling dictionary.",
        "All local resources as read-only references."
      ]
    },
    "es": {
      "prompt": "¿Qué recursos quedan asociados al guardar en la nube un proyecto local en el flujo descrito?",
      "options": [
        "Los definidos en el motor, en lugar de las memorias y bases locales.",
        "Solo las memorias locales del proyecto.",
        "Solo el perfil de verificación y el diccionario ortográfico.",
        "Todos los recursos locales como referencias de solo lectura."
      ]
    }
  },
  {
    "sourceId": "n2-372",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Why is it recommended to disable Auto-propagation in this chapter?",
      "options": [
        "To better understand the effect of the changes to the settings of the TM lookup behavior.",
        "To prevent context matches from appearing in Analysis Statistics.",
        "To prevent the NMT provider from loading into the project.",
        "To track changes in the source."
      ]
    },
    "es": {
      "prompt": "¿Por qué se recomienda desactivar la autopropagación en el ejercicio sobre búsqueda en memoria?",
      "options": [
        "Para apreciar mejor los efectos de los cambios en los ajustes de búsqueda.",
        "Para evitar que las coincidencias de contexto aparezcan en Analysis Statistics.",
        "Para impedir que el proveedor de NMT se cargue en el proyecto.",
        "Para aplicar control de cambios al original."
      ]
    }
  },
  {
    "sourceId": "n2-374",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Where can you disable Auto-propagation?",
      "options": [
        "In File > Options > Editor > Auto-propagation (checkbox Enable Auto-propagation).",
        "File > Options > Editor > Automation, clearing Enable LookAhead.",
        "Project Settings > Verification > QA Checker.",
        "Project Settings > File Types > Common."
      ]
    },
    "es": {
      "prompt": "¿Dónde se desactiva la autopropagación?",
      "options": [
        "File > Options > Editor > Auto-propagation, desmarcando «Enable Auto-propagation».",
        "File > Options > Editor > Automation, desmarcando «Enable LookAhead».",
        "Project Settings > Verification > QA Checker.",
        "Project Settings > File Types > Common."
      ]
    }
  },
  {
    "sourceId": "n2-375",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Where can you disable LookAhead?",
      "options": [
        "In File > Options > Editor > Automation (checkbox Enable LookAhead).",
        "File > Options > Editor > Auto-propagation, clearing Enable Auto-propagation.",
        "Project Settings > Translation Resources > Termbases.",
        "File > Options > Editor > Spelling."
      ]
    },
    "es": {
      "prompt": "¿Dónde se desactiva LookAhead?",
      "options": [
        "File > Options > Editor > Automation, desmarcando «Enable LookAhead».",
        "File > Options > Editor > Auto-propagation, desmarcando «Enable Auto-propagation».",
        "Project Settings > Translation Resources > Termbases.",
        "File > Options > Editor > Spelling."
      ]
    }
  },
  {
    "sourceId": "n2-377",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What is the default minimum fuzzy match value?",
      "options": [
        "70%.",
        "50%.",
        "85%.",
        "100%."
      ]
    },
    "es": {
      "prompt": "¿Cuál es el umbral mínimo predeterminado para las coincidencias parciales?",
      "options": [
        "70 %.",
        "50 %.",
        "85 %.",
        "100 %."
      ]
    }
  },
  {
    "sourceId": "n2-378",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Why might the minimum fuzzy match threshold prevent you from getting fuzzy matches for short segments?",
      "options": [
        "Because even minor changes can affect a substantial portion of short segments.",
        "The Editor does not confirm segments with fewer than ten words.",
        "Short sentences are searched only in the termbase.",
        "Short segments are locked on opening the file."
      ]
    },
    "es": {
      "prompt": "¿Por qué el umbral puede impedir obtener coincidencias en segmentos cortos?",
      "options": [
        "Porque un cambio pequeño puede representar una parte considerable del segmento.",
        "Porque el Editor no confirma segmentos de menos de diez palabras.",
        "Porque toda frase corta se busca solo en la base terminológica.",
        "Porque los segmentos cortos se bloquean al abrir el archivo."
      ]
    }
  },
  {
    "sourceId": "n2-379",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Where can you change the minimum fuzzy match value?",
      "options": [
        "In Project Settings > Translation Memory and Automated Translation > Search (Minimum match value).",
        "In Project Settings > Verification > QA Checker, under Longer by (%).",
        "In File > Options > Editor > Spelling, under Hunspell.",
        "In Project Settings > File Types, under Common."
      ]
    },
    "es": {
      "prompt": "¿Dónde cambias el umbral de coincidencia parcial?",
      "options": [
        "En Project Settings > Translation Memory and Automated Translation > Search, en «Minimum match value».",
        "En Project Settings > Verification > QA Checker, en «Longer by (%)».",
        "En File > Options > Editor > Spelling, en «Hunspell».",
        "En Project Settings > File Types, en «Common»."
      ]
    }
  },
  {
    "sourceId": "n2-381",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Which option makes Trados Studio show fuzzy matches even if an exact match is found?",
      "options": [
        "Search for fuzzy matches even if exact match found.",
        "Look up segments in MT even if a TM match has been found.",
        "Auto-propagate exact matches to confirmed segments.",
        "Lock context matches."
      ]
    },
    "es": {
      "prompt": "¿Qué opción permite mostrar coincidencias parciales aunque haya una exacta?",
      "options": [
        "«Search for fuzzy matches even if exact match found».",
        "«Look up segments in MT even if a TM match has been found».",
        "«Auto-propagate exact matches to confirmed segments».",
        "«Lock context matches»."
      ]
    }
  },
  {
    "sourceId": "n2-382",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Why might it be useful to see fuzzy matches in addition to an exact match?",
      "options": [
        "To validate the translation of specific terms (or because you might prefer the fuzzy match).",
        "To automatically activate Number Verifier.",
        "To turn the exact match into a termbase entry.",
        "To exclude the exact match from the analysis report."
      ]
    },
    "es": {
      "prompt": "¿Por qué puede interesarte una coincidencia parcial aunque tengas una exacta?",
      "options": [
        "Para contrastar un término o porque la propuesta parcial puede convenirte más.",
        "Para activar automáticamente el verificador de números.",
        "Para que la coincidencia exacta se convierta en una entrada de base terminológica.",
        "Para excluir la coincidencia exacta del informe de análisis."
      ]
    }
  },
  {
    "sourceId": "n2-383",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How is a Context Match indicated in the Translation Results window?",
      "options": [
        "With CM.",
        "With AT.",
        "With PM.",
        "With QA."
      ]
    },
    "es": {
      "prompt": "¿Cómo se indica una coincidencia de contexto en «Translation Results»?",
      "options": [
        "Con «CM».",
        "Con «AT».",
        "Con «PM».",
        "Con «QA»."
      ]
    }
  },
  {
    "sourceId": "n2-384",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Let us suppose that the Translation Results window shows an exact match and a fuzzy match, and you prefer the fuzzy match. How can you insert it?",
      "options": [
        "By pressing Ctrl+2.",
        "Ctrl+1.",
        "F3.",
        "Ctrl+Enter."
      ]
    },
    "es": {
      "prompt": "Si «Translation Results» muestra primero una coincidencia exacta y después una parcial, ¿cómo insertas la segunda?",
      "options": [
        "Con Ctrl+2.",
        "Con Ctrl+1.",
        "Con F3.",
        "Con Ctrl+Intro."
      ]
    }
  },
  {
    "sourceId": "n2-385",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Let us assume that two segments are identical except for the character formatting. Which match will you get for the second one?",
      "options": [
        "A 99% match.",
        "A 100% match without a penalty.",
        "A 50% match.",
        "No match."
      ]
    },
    "es": {
      "prompt": "Si dos segmentos solo se distinguen en el formato de caracteres, ¿qué coincidencia recibe el segundo en el ejemplo?",
      "options": [
        "Una coincidencia del 99 %.",
        "Una coincidencia del 100 % sin penalización.",
        "Una coincidencia del 50 %.",
        "Ninguna coincidencia."
      ]
    }
  },
  {
    "sourceId": "n2-386",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Why do you get a 99% match for a segment that only differs in character formatting?",
      "options": [
        "Because a formatting penalty of 1% is applied.",
        "Formatting requires NMT instead of TM lookup.",
        "Short segments are always limited to 99%.",
        "Studio deducts one point per recognised number."
      ]
    },
    "es": {
      "prompt": "¿Por qué se obtiene un 99 % cuando solo cambia el formato de caracteres?",
      "options": [
        "Porque se aplica una penalización de formato del 1 %.",
        "Porque el formato obliga a ejecutar NMT en vez de buscar en memoria.",
        "Porque las coincidencias en segmentos cortos se limitan siempre al 99 %.",
        "Porque Studio descuenta un punto por cada número reconocido."
      ]
    }
  },
  {
    "sourceId": "n2-387",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "When might you want to disable the formatting penalty?",
      "options": [
        "When character formatting is NOT important for the kind of text (e.g., an item list).",
        "When signed-off segments must be locked.",
        "When tags need to be checked with QA Checker.",
        "When the TM has been converted into a termbase."
      ]
    },
    "es": {
      "prompt": "¿Cuándo podrías desactivar la penalización de formato?",
      "options": [
        "Cuando el formato de caracteres no importa para el texto, como en una lista.",
        "Cuando quieras bloquear los segmentos validados.",
        "Cuando necesites comprobar etiquetas con QA Checker.",
        "Cuando la memoria se haya convertido en una base terminológica."
      ]
    }
  },
  {
    "sourceId": "n2-388",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "When you search for penal in Tell Me, why should you select the result below Project Settings and NOT the one with the gear wheel icon?",
      "options": [
        "Because the gear wheel result takes you to the general settings under File > Options, whereas you want to change the settings for the current project only.",
        "To change all projects at once. The gear affects only the current project.",
        "To edit a cloud TM. The gear opens the spelling dictionary.",
        "To disable review. The gear shows the QA warnings."
      ]
    },
    "es": {
      "prompt": "Al buscar «penal» con Tell Me, ¿por qué eliges el resultado bajo «Project Settings» en vez del icono de engranaje?",
      "options": [
        "Para cambiar únicamente el proyecto actual. El engranaje abre las opciones generales.",
        "Para cambiar todos los proyectos a la vez. El engranaje solo modifica el actual.",
        "Para editar una memoria en la nube. El engranaje abre el diccionario ortográfico.",
        "Para desactivar la revisión. El engranaje notifica los avisos de QA."
      ]
    }
  },
  {
    "sourceId": "n2-389",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Which two formatting penalties are there?",
      "options": [
        " Missing formatting penalty. Different formatting penalty.",
        "Different segmentation and unconfirmed alignment.",
        "Incorrect number format and omitted terms.",
        "Context matches and neural suggestions."
      ]
    },
    "es": {
      "prompt": "¿Qué dos penalizaciones de formato hay?",
      "options": [
        "Por formato ausente y por formato diferente.",
        "Por segmentación distinta y por alineación sin confirmar.",
        "Por formato incorrecto de números y por términos no usados.",
        "Por coincidencias de contexto y por sugerencias neuronales."
      ]
    }
  },
  {
    "sourceId": "n2-390",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How do you disable the formatting penalties?",
      "options": [
        "By setting both values to 0 on the Penalties page.",
        "Set the minimum match value to 100.",
        "Clear Check for multiple spaces.",
        "Remove the termbase and save the template."
      ]
    },
    "es": {
      "prompt": "¿Cómo desactivas las dos penalizaciones de formato?",
      "options": [
        "Ajustando ambos valores a 0 en «Penalties».",
        "Ajustando el mínimo de coincidencia a 100.",
        "Desmarcando «Check for multiple spaces».",
        "Eliminando la base terminológica y guardando la plantilla."
      ]
    }
  },
  {
    "sourceId": "n2-391",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "After disabling the formatting penalties, which shortcut applies the exact match to the target in the example?",
      "options": [
        "By pressing Ctrl+T.",
        "Ctrl+Shift+P, for preview.",
        "F8, Verify.",
        "Ctrl+H, for replacement."
      ]
    },
    "es": {
      "prompt": "Tras desactivar las penalizaciones, ¿qué atajo inserta la coincidencia exacta en el ejemplo?",
      "options": [
        "Ctrl+T, «Apply Translation».",
        "Ctrl+Mayús+P, para la vista previa.",
        "F8, «Verify».",
        "Ctrl+H, para sustituir texto."
      ]
    }
  },
  {
    "sourceId": "n2-392",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How does Trados Studio treat segments with number-only differences?",
      "options": [
        "As identical: it gives you a 100% match and automatically replaces and localizes the number.",
        "It ignores the TM and substitutes NMT.",
        "It keeps the number from the TM unchanged.",
        "It always penalises the segment as a match below 50%."
      ]
    },
    "es": {
      "prompt": "¿Cómo trata Studio por defecto los segmentos que solo se diferencian en un número?",
      "options": [
        "Ofrece una coincidencia del 100 % y sustituye y adapta el número automáticamente.",
        "Ignora la memoria y sustituye la coincidencia por NMT.",
        "Conserva el número de la memoria sin modificarlo.",
        "Penaliza siempre el segmento como coincidencia inferior al 50 %."
      ]
    }
  },
  {
    "sourceId": "n2-393",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What risk arises when a number is automatically replaced in a TM match?",
      "options": [
        "Because some languages need different word forms depending on the number (e.g., singular and plural, or Russian).",
        "The whole project TM could be deleted.",
        "The source language could change into the target language.",
        "All NMT suggestions could become exact matches."
      ]
    },
    "es": {
      "prompt": "¿Qué riesgo tiene sustituir automáticamente un número en una coincidencia de memoria?",
      "options": [
        "Que la forma de otras palabras deba cambiar según el número, como en singular y plural.",
        "Que se elimine toda la memoria del proyecto.",
        "Que el idioma original cambie al idioma de destino.",
        "Que todas las sugerencias de NMT pasen a ser exactas."
      ]
    }
  },
  {
    "sourceId": "n2-394",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Which penalty avoids getting a confirmed 100% match whenever a number has been replaced and auto-localized?",
      "options": [
        "The Auto-localization penalty.",
        "Missing formatting penalty.",
        "Alignment penalty.",
        "Different formatting penalty."
      ]
    },
    "es": {
      "prompt": "¿Qué penalización evita confirmar como coincidencia del 100 % un segmento cuyo número se adaptó automáticamente?",
      "options": [
        "«Auto-localization penalty».",
        "«Missing formatting penalty».",
        "«Alignment penalty».",
        "«Different formatting penalty»."
      ]
    }
  },
  {
    "sourceId": "n2-395",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How is the auto-localization penalty signaled in the Translation Results window?",
      "options": [
        "With a blue underline icon.",
        "With a green padlock.",
        "With a magnifier and a red cross.",
        "With an orange file boundary tag."
      ]
    },
    "es": {
      "prompt": "¿Cómo se indica en «Translation Results» la penalización por localización automática?",
      "options": [
        "Mediante un icono de subrayado azul.",
        "Mediante un candado verde.",
        "Mediante una lupa con una cruz roja.",
        "Mediante una etiqueta naranja de cambio de archivo."
      ]
    }
  },
  {
    "sourceId": "n2-396",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "When translating a segment with a number and the auto-localization penalty, why should you type a digit (e.g., 1) and NOT a word (e.g., ein, un)?",
      "options": [
        "So that the number can be recognized and auto-localized in the following segment.",
        "So the translation can be signed off through PerfectMatch.",
        "To prevent the unit being stored in the TM.",
        "So QA Checker deletes the duplicate segment."
      ]
    },
    "es": {
      "prompt": "¿Por qué conviene escribir el número como cifra y no con letras cuando trabajas con esta penalización?",
      "options": [
        "Para que se reconozca y pueda adaptarse automáticamente en el segmento siguiente.",
        "Para que la traducción quede firmada mediante PerfectMatch.",
        "Para impedir que se almacene la unidad en la memoria.",
        "Para que QA Checker elimine el segmento duplicado."
      ]
    }
  },
  {
    "sourceId": "n1-370",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Can you look up terminology in a TM?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "Run a concordance search to retrieve and read the complete sentence."
    },
    "es": {
      "prompt": "¿Puedes consultar terminología en una memoria de traducción?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Usa la búsqueda de concordancia para recuperar y leer la oración completa."
    }
  },
  {
    "sourceId": "n1-382",
    "level": 1,
    "correct": 1,
    "en": {
      "prompt": "If your project happens to be from English to German, do you have to do anything with regard to the language settings?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "Leave the language setting unchanged and proceed."
    },
    "es": {
      "prompt": "Si el proyecto va del inglés al alemán, ¿tienes que cambiar los idiomas de la plantilla bilingüe del ejemplo?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Conserva los idiomas de la plantilla y continúa."
    }
  },
  {
    "sourceId": "n1-383",
    "level": 1,
    "correct": 1,
    "en": {
      "prompt": "If you choose a target language other than German from the Languages list and forget to remove German, will that be harmful?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "You will not be required to enter any German terms."
    },
    "es": {
      "prompt": "Si seleccionas un idioma de destino distinto del alemán en la lista «Languages» y olvidas quitar el alemán, ¿causa algún problema?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Puedes continuar sin introducir términos en alemán."
    }
  },
  {
    "sourceId": "n1-400",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Does Trados include cloud capabilities?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "Cloud capabilities are included with a Trados purchase in the supported versions described by the course."
    },
    "es": {
      "prompt": "¿Incluye Trados funciones en la nube?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Según el curso, las versiones compatibles incluyen funciones en la nube con la compra de Trados."
    }
  },
  {
    "sourceId": "n1-433",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What happens when you double-click the file of a Cloud project in the Files view?",
      "options": [
        "The pre-processed SDL XLIFF file is downloaded to your PC.",
        "The final Word document opens in the browser.",
        "Studio exports the return package.",
        "The TM downloads as a verification profile."
      ]
    },
    "es": {
      "prompt": "¿Qué sucede al hacer doble clic en un archivo de un proyecto en la nube en la vista Archivos?",
      "options": [
        "Studio descarga en tu equipo el SDLXLIFF ya preparado.",
        "Se abre el Word final en el navegador.",
        "Studio exporta el paquete de retorno.",
        "La memoria se descarga como un perfil de verificación."
      ]
    }
  },
  {
    "sourceId": "n1-434",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Once the download is complete, which button opens the file?",
      "options": [
        "Open file in Editor.",
        "Complete Task.",
        "Open Alignment.",
        "Save Target As."
      ]
    },
    "es": {
      "prompt": "Tras la descarga, ¿qué botón abre el archivo?",
      "options": [
        "«Open file in Editor».",
        "«Complete Task».",
        "«Open Alignment».",
        "«Save Target As»."
      ]
    }
  },
  {
    "sourceId": "n1-435",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Which button uploads your translation to the Cloud?",
      "options": [
        "Complete Task.",
        "Open file in Editor.",
        "Analyze Files.",
        "Quick Import."
      ]
    },
    "es": {
      "prompt": "¿Qué botón envía la traducción a la nube?",
      "options": [
        "«Complete Task».",
        "«Open file in Editor».",
        "«Analyze Files».",
        "«Quick Import»."
      ]
    }
  },
  {
    "sourceId": "n1-438",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "When creating a project, what are some of the stages of the file processing?",
      "options": [
        "Pre-translation and analysis.",
        "Accepting changes and exporting comments.",
        "Target delivery and invoicing.",
        "TM maintenance and plug-in installation."
      ]
    },
    "es": {
      "prompt": "¿Qué etapas puede incluir la preparación de archivos al crear un proyecto?",
      "options": [
        "La pretraducción y el análisis.",
        "La aceptación de cambios y la exportación de comentarios.",
        "La entrega del destino y la facturación.",
        "El mantenimiento de memorias y la instalación de complementos."
      ]
    }
  },
  {
    "sourceId": "n1-439",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "When creating a Cloud project, where does the file processing happen?",
      "options": [
        "In the Cloud.",
        "In the local memory folder.",
        "In the Studio installation directory.",
        "In the source file's native application."
      ]
    },
    "es": {
      "prompt": "Al crear un proyecto en la nube, ¿dónde se preparan los archivos?",
      "options": [
        "En la nube.",
        "En la carpeta local de memorias.",
        "En el directorio de instalación de Studio.",
        "En la aplicación nativa del archivo de origen."
      ]
    }
  },
  {
    "sourceId": "n1-440",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Where can Cloud projects be translated from?",
      "options": [
        "Directly in the web browser (through Online Editor) or in Trados Studio.",
        "Only from Files without opening the Editor.",
        "Only through bilingual Word review.",
        "Only from the Studio Alignment view."
      ]
    },
    "es": {
      "prompt": "¿Desde dónde puedes traducir un proyecto en la nube?",
      "options": [
        "Desde el Editor en línea en el navegador o desde Trados Studio.",
        "Solo desde la vista Archivos sin abrir el Editor.",
        "Solo mediante la revisión bilingüe de Word.",
        "Solo desde la vista Alineación de Studio."
      ]
    }
  },
  {
    "sourceId": "n1-441",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "If you translate a Cloud project through Trados Studio, what happens to the project files?",
      "options": [
        "First, they are downloaded to your PC; after the translation, the files will be uploaded back to the Cloud.",
        "Only the memories are downloaded, not the files.",
        "They are converted into local termbases.",
        "Only QA reports are uploaded to the cloud."
      ]
    },
    "es": {
      "prompt": "¿Qué ocurre con los archivos al traducir en Studio un proyecto en la nube?",
      "options": [
        "Se descargan al equipo para traducirlos y después vuelven a cargarse en la nube.",
        "Solo se descargan las memorias, no los archivos.",
        "Se convierten en bases terminológicas locales.",
        "Se guardan en la nube únicamente los informes de calidad."
      ]
    }
  },
  {
    "sourceId": "n1-444",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Let’s suppose you are using an NMT provider alongside a TM. When will Trados provide a machine translation suggestion?",
      "options": [
        "When NO TM match (exact or fuzzy) has been found.",
        "Only when a context match exists.",
        "Only when the segment is confirmed and locked.",
        "Whenever the concordance window opens."
      ]
    },
    "es": {
      "prompt": "Si usas NMT y una memoria, ¿cuándo aparece una propuesta automática en el flujo predeterminado?",
      "options": [
        "Cuando la memoria no ofrece una coincidencia exacta ni parcial.",
        "Solo cuando existe una coincidencia de contexto.",
        "Solo cuando el segmento se confirma y se bloquea.",
        "Siempre que se abra la ventana de concordancia."
      ]
    }
  },
  {
    "sourceId": "n1-446",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What are some of the advantages of NMT?",
      "options": [
        "a) It accelerates the translation of ‘NO matches’. b) It helps to populate TMs more quickly.",
        "It verifies punctuation and fixes every terminology issue automatically.",
        "It generates target files and sends packages without review.",
        "It converts fuzzy matches to PerfectMatch without previous files."
      ]
    },
    "es": {
      "prompt": "¿Qué ventajas ofrece la NMT en este flujo?",
      "options": [
        "Acelera la traducción de segmentos nuevos y ayuda a llenar la memoria al confirmar las propuestas revisadas.",
        "Verifica la puntuación y corrige automáticamente todo problema terminológico.",
        "Genera archivos finales y envía paquetes sin revisión.",
        "Convierte coincidencias parciales en PerfectMatch sin archivos previos."
      ]
    }
  },
  {
    "sourceId": "n1-447",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "When you are creating a translation project through the project creation wizard, where shall you add the NMT provider (i.e. in which “metro stop”)?",
      "options": [
        "In the Translation resources page.",
        "Termbases.",
        "PerfectMatch.",
        "Batch Tasks."
      ]
    },
    "es": {
      "prompt": "¿En qué paso del asistente de proyectos añades el proveedor de NMT?",
      "options": [
        "«Translation Resources».",
        "«Termbases».",
        "«PerfectMatch».",
        "«Batch Tasks»."
      ]
    }
  },
  {
    "sourceId": "n1-448",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "In the Translation Resources page, which option adds the NMT provider?",
      "options": [
        "Use > Cloud-based resources.",
        "Use > File-based Termbase.",
        "Create > New File-based Translation Memory.",
        "Verification > QA Checker."
      ]
    },
    "es": {
      "prompt": "En «Translation Resources», ¿qué ruta permite añadir un proveedor de NMT?",
      "options": [
        "Use > Cloud-based resources.",
        "Use > File-based Termbase.",
        "Create > New File-based Translation Memory.",
        "Verification > QA Checker."
      ]
    }
  },
  {
    "sourceId": "n1-451",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "When translating a project with the support of an NMT provider, how are NMT suggestions marked?",
      "options": [
        "With an NMT icon.",
        "With a PerfectMatch icon.",
        "With a warning triangle.",
        "With a grey padlock."
      ]
    },
    "es": {
      "prompt": "¿Cómo señala Studio una propuesta de traducción automática neuronal?",
      "options": [
        "Con un icono de NMT.",
        "Con un icono de PerfectMatch.",
        "Con un triángulo de advertencia.",
        "Con un candado gris."
      ]
    }
  },
  {
    "sourceId": "n1-452",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What is the initial segment status for an NMT suggestion?",
      "options": [
        "Draft.",
        "Signed Off.",
        "Translation Approved.",
        "Translation Rejected."
      ]
    },
    "es": {
      "prompt": "¿Cuál es el estado inicial de un segmento con una sugerencia de NMT?",
      "options": [
        "Borrador («Draft»).",
        "Validado («Signed Off»).",
        "Aprobado («Translation Approved»).",
        "Rechazado («Translation Rejected»)."
      ]
    }
  },
  {
    "sourceId": "n1-453",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What information does the tooltip of the NMT icon show?",
      "options": [
        "More information, such as the exact name of the machine translation provider.",
        "The author of a tracked change.",
        "The user who created the TU and its usage count.",
        "The client address and project deadline."
      ]
    },
    "es": {
      "prompt": "¿Qué dato puedes ver al situar el puntero sobre el icono de NMT?",
      "options": [
        "El nombre exacto del proveedor de traducción automática, entre otros datos.",
        "El nombre del autor de un cambio registrado.",
        "El usuario que creó la unidad de memoria y su contador de uso.",
        "La dirección del cliente y el plazo del proyecto."
      ]
    }
  },
  {
    "sourceId": "n1-454",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Technically speaking, what is the score for machine translation suggestions?",
      "options": [
        "0%.",
        "70%.",
        "95%.",
        "100%."
      ]
    },
    "es": {
      "prompt": "¿Qué porcentaje técnico se asigna a una sugerencia de traducción automática?",
      "options": [
        "0 %.",
        "70 %.",
        "95 %.",
        "100 %."
      ]
    }
  },
  {
    "sourceId": "n1-455",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Let us assume you are translating a project with the support of an NMT provider. You find a segment that requires NO editing. What should you do? What will happen afterwards?",
      "options": [
        "Just confirm it. This will send the NMT translation to the TM.",
        "Lock it and Studio turns it into an approved term.",
        "Reject it so the provider can review it and create another TM.",
        "Open Concordance and Studio discards the NMT suggestion."
      ]
    },
    "es": {
      "prompt": "Si una propuesta de NMT no requiere edición, ¿qué haces y qué pasa después?",
      "options": [
        "La confirmas y Studio guarda la traducción en la memoria.",
        "La bloqueas y Studio la convierte en un término aprobado.",
        "La rechazas para que el proveedor la revise y cree otra memoria.",
        "Abres Concordancia y Studio descarta la propuesta de NMT."
      ]
    }
  },
  {
    "sourceId": "n1-456",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What do translations generated by modern NMT systems sound like (with respect to older MT systems)?",
      "options": [
        "Much more polished and fluent, often sounding like human translations.",
        "More rigid because it always copies word for word.",
        "Less natural because it only searches local glossaries.",
        "Equally stilted because it only uses manual rules."
      ]
    },
    "es": {
      "prompt": "¿Cómo suele sonar la NMT moderna en comparación con sistemas antiguos?",
      "options": [
        "Más fluida y natural, a menudo parecida a una traducción humana.",
        "Más rígida porque copia siempre palabra por palabra.",
        "Menos natural porque solo consulta glosarios locales.",
        "Igual de entrecortada porque utiliza exclusivamente reglas manuales."
      ]
    }
  },
  {
    "sourceId": "n1-457",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What did translations generated by old MT systems (i.e. those from 10–20 years ago) sound like?",
      "options": [
        "Too clumsy; readers could immediately identify them as machine translation results.",
        "More fluent than human translations in every type of text.",
        "Indistinguishable from modern NMT output.",
        "Identical to a signed-off TM draft."
      ]
    },
    "es": {
      "prompt": "¿Cómo solían sonar las traducciones de los sistemas más antiguos descritos en el curso?",
      "options": [
        "Torpes y fáciles de identificar como traducciones automáticas.",
        "Más fluidas que las humanas en cualquier tipo de texto.",
        "Indistinguibles de las neuronales modernas.",
        "Idénticas a un borrador de memoria ya validado."
      ]
    }
  },
  {
    "sourceId": "n1-459",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Let us consider the aforementioned old MT systems from 10–20 years ago. What were they based on?",
      "options": [
        "They were either rule-based or statistics-based.",
        "PerfectMatch and human review.",
        "Termbase entries and alignment metadata.",
        "Deep neural networks and large language models."
      ]
    },
    "es": {
      "prompt": "¿En qué se basaban los sistemas antiguos de traducción automática descritos?",
      "options": [
        "En reglas o en métodos estadísticos.",
        "En coincidencias PerfectMatch y revisión humana.",
        "En fichas terminológicas y metadatos de alineación.",
        "En redes neuronales profundas y grandes modelos lingüísticos."
      ]
    }
  },
  {
    "sourceId": "n1-460",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "When using modern NMT systems, what is something that you usually have to adapt?",
      "options": [
        "Terminology.",
        "TM names.",
        "Return package formats.",
        "Numbering every project file."
      ]
    },
    "es": {
      "prompt": "¿Qué suele requerir adaptación al poseditar NMT moderna?",
      "options": [
        "La terminología.",
        "Los nombres de las memorias.",
        "El formato de los paquetes de retorno.",
        "La numeración de todos los archivos del proyecto."
      ]
    }
  },
  {
    "sourceId": "n1-461",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "When using modern NMT systems, what is something that you can generally leave intact?",
      "options": [
        "The suggested sentence structure.",
        "Forbidden forms in the termbase.",
        "Incorrect terminology.",
        "Errors in interpretation of the source."
      ]
    },
    "es": {
      "prompt": "¿Qué puedes conservar habitualmente de una propuesta neuronal si ya funciona?",
      "options": [
        "La estructura de la oración sugerida.",
        "Las formas prohibidas de la base terminológica.",
        "La traducción de terminología incorrecta.",
        "Los errores de interpretación del original."
      ]
    }
  },
  {
    "sourceId": "n1-462",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "What is faster: a human-from-scratch translation or an NMT-aided translation?",
      "options": [
        "An NMT-aided translation.",
        "Translate from scratch and retype every reusable segment.",
        "Align source files with each other before translating.",
        "Rewrite every machine translation proposal entirely."
      ]
    },
    "es": {
      "prompt": "En el contexto del curso, ¿qué método puede ahorrar más tiempo?",
      "options": [
        "Traducir con ayuda de NMT y revisar las propuestas.",
        "Traducir desde cero y repetir todo segmento reutilizable.",
        "Alinear los archivos de origen entre sí antes de traducir.",
        "Volver a redactar íntegramente cada propuesta automática."
      ]
    }
  },
  {
    "sourceId": "n1-463",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "When editing the NMT translations, what should you do if you want to benefit fully from the time-saving potential of NMT?",
      "options": [
        "Intervene ONLY IF required.",
        "Rewrite every sentence, even when it works.",
        "Remove all translation resources first.",
        "Retype every exact match manually."
      ]
    },
    "es": {
      "prompt": "¿Cómo aprovechas el posible ahorro de tiempo al poseditar?",
      "options": [
        "Interviniendo solo cuando hace falta corregir o adaptar la propuesta.",
        "Reescribiendo todas las oraciones aunque sean válidas.",
        "Eliminando primero todos los recursos de traducción.",
        "Repitiendo manualmente cada coincidencia exacta."
      ]
    }
  },
  {
    "sourceId": "n1-464",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "When editing the NMT translations, what should you do if you feel the urge to re-formulate the entire sentence just because you think it sounds better if you formulate it in a different way? Why?",
      "options": [
        "Resist the urge. Because this would be equivalent to re-translating the entire document, which would NOT save any time at all.",
        "Rewrite it entirely to remove every trace of NMT.",
        "Discard the segment and permanently disable the engine.",
        "Lock the suggestion against any later corrections."
      ]
    },
    "es": {
      "prompt": "Si la propuesta es correcta pero prefieres otra redacción por gusto, ¿qué recomienda el curso?",
      "options": [
        "Evitar reformularla sin necesidad, porque reescribir todo anula el ahorro de tiempo.",
        "Reescribirla íntegramente para eliminar cualquier rastro de NMT.",
        "Descartar el segmento y desactivar permanentemente el motor.",
        "Bloquear la propuesta y evitar posibles correcciones futuras."
      ]
    }
  },
  {
    "sourceId": "n1-465",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "When editing the NMT translations, which are the ONLY things you should generally edit?",
      "options": [
        "Incorrect stuff and things that do NOT comply with your terminology.",
        "Every stylistic choice, even when correct.",
        "Only the font size displayed in Editor.",
        "The internal names of project resources."
      ]
    },
    "es": {
      "prompt": "¿Qué conviene corregir al poseditar las propuestas neuronales en el flujo descrito?",
      "options": [
        "Los errores y el incumplimiento de la terminología requerida.",
        "Todas las elecciones de estilo aunque sean correctas.",
        "Únicamente el tamaño de letra que muestra el Editor.",
        "Los nombres internos de los recursos del proyecto."
      ]
    }
  },
  {
    "sourceId": "n1-466",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "If you use keyboard shortcuts and avoid mouse operations wherever possible, how much more productive could you get?",
      "options": [
        "Up to 30% more productive.",
        "Up to 5%.",
        "Up to 10%.",
        "Up to 70%."
      ]
    },
    "es": {
      "prompt": "Según la estimación del material, ¿cuánto podría aumentar la productividad si usas más atajos y menos el ratón?",
      "options": [
        "Hasta un 30 %.",
        "Hasta un 5 %.",
        "Hasta un 10 %.",
        "Hasta un 70 %."
      ]
    }
  },
  {
    "sourceId": "n2-397",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Let us suppose that two segments differ only in the number and you change and confirm the second one. What happens to the previous translation in the TM?",
      "options": [
        "It is overwritten, because Trados Studio considers both segments identical.",
        "It remains as a read-only reference match.",
        "It moves to the forbidden terms list.",
        "It is signed off and protected by PerfectMatch."
      ]
    },
    "es": {
      "prompt": "Dos segmentos solo difieren en el número. Si cambias y confirmas el segundo, ¿qué ocurre con la traducción anterior de la memoria?",
      "options": [
        "Se sustituye, porque Studio considera ambos segmentos idénticos.",
        "Se conserva como coincidencia de referencia de solo lectura.",
        "Se desplaza a la lista de términos prohibidos.",
        "Se valida y se protege mediante PerfectMatch."
      ]
    }
  },
  {
    "sourceId": "n2-398",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How can you store both translations (e.g., singular and plural) in the TM?",
      "options": [
        "With Confirm > Add as New Translation, and then confirming the segment.",
        "Select Confirm directly with the default settings.",
        "Choose Clear Formatting and confirm the source.",
        "Select Copy Source to Target and run Finalize."
      ]
    },
    "es": {
      "prompt": "¿Cómo puedes guardar dos traducciones alternativas de una frase, por ejemplo, singular y plural?",
      "options": [
        "Selecciona Confirm > Add as New Translation y después confirma el segmento.",
        "Selecciona «Confirm» directamente con la configuración predeterminada.",
        "Selecciona «Clear Formatting» y confirma el original.",
        "Selecciona «Copy Source to Target» y ejecuta «Finalize»."
      ]
    }
  },
  {
    "sourceId": "n2-400",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How does Trados Studio treat acronyms by default?",
      "options": [
        "In the same way as numbers: they are placed in the target segment automatically.",
        "It always replaces them with an NMT suggestion.",
        "It copies them as locked placeholder tags.",
        "It excludes them from every TM lookup."
      ]
    },
    "es": {
      "prompt": "¿Cómo procesa Studio las siglas por defecto?",
      "options": [
        "Las inserta automáticamente en destino, como hace con los números.",
        "Las reemplaza por una propuesta neuronal siempre.",
        "Las copia como etiquetas de marcador de posición bloqueadas.",
        "Las excluye de cualquier búsqueda en la memoria."
      ]
    }
  },
  {
    "sourceId": "n2-401",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Why can the automatic replacement of acronyms lead to problems?",
      "options": [
        " The translation may need to change depending on the acronym (e.g., die EU, but der IMF). The acronym may NOT be taken unmodified from the source language (e.g., ECB is EZB in German and BCE in French).",
        "Confirmed acronyms require disabling the termbase.",
        "The TM stores only the acronym and discards the rest of the segment.",
        "Metadata is deleted when the acronym appears in target."
      ]
    },
    "es": {
      "prompt": "¿Qué problema puede causar la sustitución automática de siglas?",
      "options": [
        "La sigla puede cambiar en destino y exigir ajustes de concordancia, como el artículo que la acompaña.",
        "Las siglas ya confirmadas obligan a desactivar la base terminológica.",
        "La memoria guarda solo la sigla y descarta el resto del segmento.",
        "Se eliminan los metadatos cuando la sigla aparece en destino."
      ]
    }
  },
  {
    "sourceId": "n2-402",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Which penalty prevents segments that differ only in their acronyms from being confirmed automatically?",
      "options": [
        "The Text replacement penalty.",
        "Alignment penalty.",
        "Missing formatting penalty.",
        "Different formatting penalty."
      ]
    },
    "es": {
      "prompt": "¿Qué penalización evita confirmar automáticamente segmentos que solo difieren en las siglas?",
      "options": [
        "«Text replacement penalty».",
        "«Alignment penalty».",
        "«Missing formatting penalty».",
        "«Different formatting penalty»."
      ]
    }
  },
  {
    "sourceId": "n2-403",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What is the keyboard shortcut for adding a target segment to the TM as a new translation?",
      "options": [
        "Ctrl+Shift+U.",
        "Ctrl+Shift+P.",
        "Ctrl+T.",
        "F8."
      ]
    },
    "es": {
      "prompt": "¿Con qué atajo añades un destino a la memoria como traducción nueva?",
      "options": [
        "Ctrl+Mayús+U.",
        "Ctrl+Mayús+P.",
        "Ctrl+T.",
        "F8."
      ]
    }
  },
  {
    "sourceId": "n2-405",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Apart from the pre-defined penalties, what else can you define to penalize TUs?",
      "options": [
        "Your own filters (e.g., to penalize TUs created before a specific date or by a specific user).",
        "Custom lists of packages by target language.",
        "Word templates for checking layout.",
        "Batch tasks that remove QA warnings."
      ]
    },
    "es": {
      "prompt": "Además de las penalizaciones predefinidas, ¿qué puedes configurar para penalizar unidades?",
      "options": [
        "Filtros personalizados, por ejemplo, por fecha de creación o usuario.",
        "Listas de paquetes, según el idioma de destino.",
        "Plantillas de Word para comprobar la maquetación.",
        "Tareas por lotes que eliminan los avisos de QA."
      ]
    }
  },
  {
    "sourceId": "n2-406",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What is the usage count of a TU?",
      "options": [
        "The number of times the TU has been retrieved from the TM and inserted into a document.",
        "How many times the SDLXLIFF was saved.",
        "How many matches use the source language.",
        "How many termbase entries the segment contains."
      ]
    },
    "es": {
      "prompt": "¿Qué mide el contador de uso de una unidad?",
      "options": [
        "Cuántas veces se ha recuperado de la memoria e insertado en un documento.",
        "Cuántas veces se ha guardado el archivo SDLXLIFF.",
        "Cuántas coincidencias hay con el idioma de origen.",
        "Cuántos términos de la base contiene el segmento."
      ]
    }
  },
  {
    "sourceId": "n2-407",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Where can you see the date and user of a TU shown in the Translation Results window?",
      "options": [
        "In the yellow line at the bottom of the window.",
        "In the match percentage at the top.",
        "In Term Recognition, alongside terminology entries.",
        "In the package recipient list."
      ]
    },
    "es": {
      "prompt": "¿Dónde ves la fecha y el usuario de una unidad mostrada en «Translation Results»?",
      "options": [
        "En la línea amarilla de la parte inferior de la ventana.",
        "En el icono del porcentaje de la parte superior.",
        "En «Term Recognition», junto a las fichas terminológicas.",
        "En la lista de destinatarios del paquete."
      ]
    }
  },
  {
    "sourceId": "n2-408",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How can you see more information such as the usage count of a TU?",
      "options": [
        "By moving the mouse pointer over the yellow line at the bottom of the Translation Results window.",
        "Open Reports and choose Analyze Files.",
        "Double-click the bilingual file in the target folder.",
        "Open the spell checker in the ribbon."
      ]
    },
    "es": {
      "prompt": "¿Cómo consultas más datos de una unidad, como su contador de uso?",
      "options": [
        "Sitúa el puntero sobre la línea amarilla al pie de «Translation Results».",
        "Abre la vista de informes y elige «Analyze Files».",
        "Haz doble clic en el archivo bilingüe en la carpeta de destino.",
        "Abre el corrector ortográfico en la cinta."
      ]
    }
  },
  {
    "sourceId": "n2-409",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What is the usage count of a TU that you have only just translated?",
      "options": [
        "Zero.",
        "One.",
        "Two.",
        "One hundred."
      ]
    },
    "es": {
      "prompt": "¿Cuál es el contador de uso de una unidad que acabas de traducir?",
      "options": [
        "Cero.",
        "Uno.",
        "Dos.",
        "Cien."
      ]
    }
  },
  {
    "sourceId": "n2-410",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Where can you define filters for TUs?",
      "options": [
        "In Project Settings > Translation Memory and Automated Translation > Filters.",
        "In Project Settings > Verification > QA Checker.",
        "In File > Options > Editor > Spelling.",
        "In Translation Results > Apply Translation."
      ]
    },
    "es": {
      "prompt": "¿Dónde defines filtros para unidades de traducción?",
      "options": [
        "En Project Settings > Translation Memory and Automated Translation > Filters.",
        "En Project Settings > Verification > QA Checker.",
        "En File > Options > Editor > Spelling.",
        "En Translation Results > Apply Translation."
      ]
    }
  },
  {
    "sourceId": "n2-412",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "In which window do you define the filter criterion?",
      "options": [
        "In the Add Condition window (Field, Operator and value).",
        "In Field Values, where alignment metadata is imported.",
        "In Term Recognition, where term fields are selected.",
        "In Verification Message Details, where warnings are resolved."
      ]
    },
    "es": {
      "prompt": "¿En qué ventana defines el criterio de un filtro?",
      "options": [
        "En «Add Condition», donde eliges campo, operador y valor.",
        "En «Field Values», donde importas metadatos de alineación.",
        "En «Term Recognition», donde eliges los campos de los términos.",
        "En «Verification Message Details», donde resuelves avisos."
      ]
    }
  },
  {
    "sourceId": "n2-413",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What default penalty do TUs that do NOT match the filter receive?",
      "options": [
        "1%.",
        "0%.",
        "10%.",
        "50%."
      ]
    },
    "es": {
      "prompt": "¿Cuál es la penalización predeterminada para unidades que no cumplen el filtro?",
      "options": [
        "1 %.",
        "0 %.",
        "10 %.",
        "50 %."
      ]
    }
  },
  {
    "sourceId": "n2-415",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Let us assume that a filter penalizes TUs with a usage count of 0, and the same segment appears three times in a row. Why do you get an exact match for the third one?",
      "options": [
        "Because the TU was used in the previous segment, so its usage count increased to 1.",
        "Studio turns off filters for the third repetition.",
        "QA Checker automatically confirms every third repetition.",
        "PerfectMatch replaces TM lookup when there are three repetitions."
      ]
    },
    "es": {
      "prompt": "Un filtro penaliza unidades con recuento de uso cero. El mismo segmento aparece tres veces seguidas. ¿Por qué la tercera recibe una coincidencia exacta?",
      "options": [
        "Porque al reutilizar la unidad en el segmento anterior su contador subió a uno.",
        "Porque Studio anula los filtros a partir del tercer segmento repetido.",
        "Porque QA Checker confirma automáticamente las terceras repeticiones.",
        "Porque PerfectMatch sustituye la memoria cuando hay tres repeticiones."
      ]
    }
  },
  {
    "sourceId": "n2-418",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What is the purpose of penalties?",
      "options": [
        "To encourage you to double-check translation suggestions (e.g., when the automatic replacement of acronyms or numbers could lead to mistranslations).",
        "To raise low-confidence match values automatically.",
        "To lock all suggestions retrieved from a local TM.",
        "To confirm segments without checking the translation."
      ]
    },
    "es": {
      "prompt": "¿Para qué sirven las penalizaciones?",
      "options": [
        "Para avisarte de que conviene revisar una propuesta, por ejemplo, tras sustituir números o siglas automáticamente.",
        "Para aumentar automáticamente el porcentaje de coincidencias de baja confianza.",
        "Para bloquear todas las propuestas recuperadas de la memoria local.",
        "Para confirmar segmentos sin evaluar la traducción."
      ]
    }
  },
  {
    "sourceId": "n2-421",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What are some examples of functionality that apps can add to Trados Studio?",
      "options": [
        " Direct lookups in web-based resources (e.g., Google, Wikipedia, Linguee). Re-naming finalized target files (e.g., appending the target language). Setting ALL segments of ALL project files to a particular status. Anonymizing data in TMs and SDLXLIFF files. Extending the range of supported file formats. Localizing subtitling files while displaying time codes and video files. Tracking the time spent on a project.",
        "Transferring your licence to another user without authorisation.",
        "Confirming segments without any text or linguistic resources.",
        "Converting every source file into an invoice report."
      ]
    },
    "es": {
      "prompt": "¿Qué funciones pueden añadir las aplicaciones de RWS AppStore?",
      "options": [
        "Consultas web, anonimización, compatibilidad con otros formatos y seguimiento del tiempo.",
        "La transferencia de tu licencia a otro usuario sin autorización.",
        "La confirmación de segmentos sin ningún recurso lingüístico ni texto.",
        "La conversión de todos los archivos de origen en informes de facturación."
      ]
    }
  },
  {
    "sourceId": "n2-423",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What are the two kinds of apps?",
      "options": [
        " Plug-ins, which integrate into Trados Studio. External applications, which work outside of Trados Studio.",
        "Writable TMs and lookup-only termbases.",
        "Project files and bilingual review documents.",
        "Verification templates and import profiles."
      ]
    },
    "es": {
      "prompt": "¿Qué dos tipos de aplicaciones distingue el curso?",
      "options": [
        "Complementos integrados y aplicaciones externas que funcionan fuera de Studio.",
        "Memorias que se actualizan y bases que se consultan.",
        "Archivos de proyecto y documentos bilingües de revisión.",
        "Plantillas de verificación y perfiles de importación."
      ]
    }
  },
  {
    "sourceId": "n2-424",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What can you do in the AppStore window in Trados Studio?",
      "options": [
        " Browsing for useful apps. Installing and removing apps. Updating installed apps. Listing ALL installed apps.",
        "Align documents and import every unit into a TM.",
        "Create projects, assign them and send packages to reviewers.",
        "Translate and confirm segments in a TM."
      ]
    },
    "es": {
      "prompt": "¿Qué puedes hacer en la ventana de AppStore integrada en Studio?",
      "options": [
        "Buscar, instalar, quitar, actualizar y listar aplicaciones.",
        "Alinear documentos e importar todas sus unidades a una memoria.",
        "Crear proyectos, repartirlos y enviar paquetes a revisores.",
        "Traducir en el Editor y confirmar segmentos en una memoria."
      ]
    }
  },
  {
    "sourceId": "n2-425",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What does the Wordlight plug-in allow you to do?",
      "options": [
        "Highlighting strings in your target segments with different colors.",
        "To convert glossaries into termbases.",
        "To align previously translated files.",
        "To compare source and target numbers."
      ]
    },
    "es": {
      "prompt": "¿Para qué sirve el complemento Wordlight?",
      "options": [
        "Para resaltar fragmentos de destino con distintos colores.",
        "Para convertir glosarios en bases terminológicas.",
        "Para alinear archivos ya traducidos.",
        "Para comparar los números de origen y destino."
      ]
    }
  },
  {
    "sourceId": "n2-426",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What does the Glossary Converter application allow you to do?",
      "options": [
        "Converting glossaries (e.g., in MS Excel format) into a termbase format with just a few clicks.",
        "To convert target files into translation memories.",
        "To replace comments with tags in bilingual files.",
        "To merge packages into a project template."
      ]
    },
    "es": {
      "prompt": "¿Para qué sirve Glossary Converter?",
      "options": [
        "Para convertir glosarios, por ejemplo de Excel, a formato de base terminológica.",
        "Para convertir archivos de destino en memorias de traducción.",
        "Para sustituir comentarios por etiquetas en los archivos bilingües.",
        "Para unir paquetes en una plantilla de proyecto."
      ]
    }
  },
  {
    "sourceId": "n2-427",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "From which view of Trados Studio can you open the AppStore?",
      "options": [
        "From the Welcome view (RWS AppStore icon in the navigation pane).",
        "From Editor, with Quick Add New Term.",
        "From Alignment, with Open Alignment.",
        "From Reports, with Analyze Files."
      ]
    },
    "es": {
      "prompt": "¿Desde qué vista de Studio se abre AppStore?",
      "options": [
        "Desde Bienvenida, con el icono de RWS AppStore en el panel de navegación.",
        "Desde Editor, con «Quick Add New Term».",
        "Desde Alineación, con «Open Alignment».",
        "Desde Informes, con «Analyze Files»."
      ]
    }
  },
  {
    "sourceId": "n2-428",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Which view of the AppStore window lists ALL the installed apps?",
      "options": [
        "The Installed Plug-ins view.",
        "Pricing.",
        "Translation Resources.",
        "File Types."
      ]
    },
    "es": {
      "prompt": "¿Qué vista de AppStore enumera los complementos instalados?",
      "options": [
        "«Installed Plug-ins».",
        "«Pricing».",
        "«Translation Resources».",
        "«File Types»."
      ]
    }
  },
  {
    "sourceId": "n2-429",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "In which order are the available apps listed in the AppStore view?",
      "options": [
        "In alphabetical order.",
        "By decreasing price.",
        "By decreasing download count.",
        "In reverse installation order."
      ]
    },
    "es": {
      "prompt": "¿En qué orden aparecen las aplicaciones en la vista AppStore?",
      "options": [
        "En orden alfabético.",
        "De mayor a menor precio.",
        "De más descargas a menos descargas.",
        "En orden inverso de instalación."
      ]
    }
  },
  {
    "sourceId": "n2-430",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How can you reduce the number of apps listed?",
      "options": [
        "By selecting the checkbox for a particular category (e.g., Automated translation).",
        "Lock segments with fuzzy matches.",
        "Remove resources from the main TM.",
        "Change the project’s language pair."
      ]
    },
    "es": {
      "prompt": "¿Cómo reduces la lista de aplicaciones visibles?",
      "options": [
        "Marcando la casilla de una categoría, por ejemplo, traducción automática.",
        "Bloqueando los segmentos con coincidencias parciales.",
        "Quitando recursos de la memoria principal.",
        "Cambiando la combinación de idiomas del proyecto."
      ]
    }
  },
  {
    "sourceId": "n2-431",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What information can you see when you click the name of an app?",
      "options": [
        " A description. The Trados Studio versions supported. The version number. Reviews. The number of downloads. Whether it is free or paid.",
        "Due dates and TMs for projects it processed.",
        "The target segments it confirmed and their QA history.",
        "Licence keys of the users who installed it."
      ]
    },
    "es": {
      "prompt": "¿Qué información ves al pulsar el nombre de una app?",
      "options": [
        "Descripción, compatibilidad, versión, reseñas, descargas y si es gratuita o de pago.",
        "El plazo de los proyectos que ha procesado y sus memorias.",
        "Los segmentos de destino que ha confirmado y su historial de QA.",
        "Las claves de licencia de los usuarios que la instalaron."
      ]
    }
  },
  {
    "sourceId": "n2-432",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What does the number of downloads indicate?",
      "options": [
        "How popular the app is.",
        "How many TMs it can connect.",
        "The match score of its release.",
        "The number of languages in the active template."
      ]
    },
    "es": {
      "prompt": "¿Qué indica el número de descargas de una aplicación?",
      "options": [
        "Su popularidad.",
        "El número de memorias que puede conectar.",
        "La puntuación de similitud de su versión.",
        "El número de idiomas de la plantilla activa."
      ]
    }
  },
  {
    "sourceId": "n2-433",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How can you filter for free and paid apps?",
      "options": [
        "With the checkboxes under Pricing.",
        "Modify Languages.",
        "Click Update all.",
        "Select Installed Plug-ins."
      ]
    },
    "es": {
      "prompt": "¿Cómo filtras las aplicaciones gratuitas y de pago?",
      "options": [
        "Con las casillas de «Pricing».",
        "Modificando «Languages».",
        "Pulsando «Update all».",
        "Eligiendo «Installed Plug-ins»."
      ]
    }
  },
  {
    "sourceId": "n2-436",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How can you search for a specific app if you only remember part of its name?",
      "options": [
        "By typing that part into the search field at the top left of the AppStore window.",
        "Select a QA profile and search Word List.",
        "Type its name into the TM’s source search field.",
        "Open the analysis report and search by file type."
      ]
    },
    "es": {
      "prompt": "Si recuerdas solo parte del nombre de una app, ¿cómo la buscas?",
      "options": [
        "Introduce esa parte en el buscador de la esquina superior izquierda de AppStore.",
        "Selecciona un perfil QA y busca en «Word List».",
        "Escribe el nombre en el campo de origen de la memoria.",
        "Abre el resultado de análisis y busca por tipo de archivo."
      ]
    }
  },
  {
    "sourceId": "n2-437",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What do you need to do after installing a plug-in?",
      "options": [
        "Restart Trados Studio.",
        "Update the main TM with Finalize.",
        "Set all segments to Draft.",
        "Import a number verification profile."
      ]
    },
    "es": {
      "prompt": "¿Qué haces tras instalar un complemento?",
      "options": [
        "Reinicias Trados Studio.",
        "Actualizas la memoria principal con «Finalize».",
        "Cambias todos los segmentos a «Draft».",
        "Importas un perfil QA de números."
      ]
    }
  },
  {
    "sourceId": "n2-438",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Let us assume that you want to mark problematic strings to check them later without adding comments. Which app could you use?",
      "options": [
        "Wordlight.",
        "Glossary Converter.",
        "Number Verifier.",
        "PerfectMatch."
      ]
    },
    "es": {
      "prompt": "¿Qué complemento sirve para marcar texto problemático y revisarlo después sin añadir comentarios?",
      "options": [
        "Wordlight.",
        "Glossary Converter.",
        "Number Verifier.",
        "PerfectMatch."
      ]
    }
  },
  {
    "sourceId": "n2-439",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Which ribbon button of Wordlight applies a color to a selected string?",
      "options": [
        "Highlight Word.",
        "Filtered Segments.",
        "Clear Formatting.",
        "Show whitespace characters."
      ]
    },
    "es": {
      "prompt": "¿Qué botón de Wordlight resalta el fragmento seleccionado?",
      "options": [
        "«Highlight Word».",
        "«Filtered Segments».",
        "«Clear Formatting».",
        "«Show whitespace characters»."
      ]
    }
  },
  {
    "sourceId": "n2-440",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Which window allows you to filter segments that contain a specific color?",
      "options": [
        "The Advanced Display Filter 2.0 (Colors).",
        "In Translation Results, under Concordance.",
        "In Term Recognition, under Fields.",
        "In QA Checker Profile, under Import Settings."
      ]
    },
    "es": {
      "prompt": "¿Dónde filtras segmentos que contienen un color concreto?",
      "options": [
        "En «Advanced Display Filter 2.0», apartado «Colors».",
        "En «Translation Results», apartado «Concordance».",
        "En «Term Recognition», apartado «Fields».",
        "En «QA Checker Profile», apartado «Import Settings»."
      ]
    }
  },
  {
    "sourceId": "n2-443",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Which keyboard shortcut removes character formatting (and thus a highlight color)?",
      "options": [
        "Ctrl+Space.",
        "Ctrl+T.",
        "Ctrl+L.",
        "Ctrl+Shift+N."
      ]
    },
    "es": {
      "prompt": "¿Qué atajo quita el formato de caracteres, incluido el resaltado?",
      "options": [
        "Ctrl+Espacio.",
        "Ctrl+T.",
        "Ctrl+L.",
        "Ctrl+Mayús+N."
      ]
    }
  },
  {
    "sourceId": "n2-444",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What does the Filtered Segments button of Wordlight do?",
      "options": [
        "It erases the highlight colors of ALL segments that match a display filter (or of ALL segments if NO filter is selected).",
        "It applies a colour to filtered segments or locks all segments without a filter.",
        "It removes comments from every confirmed segment.",
        "It post-edits segments with only an NMT suggestion."
      ]
    },
    "es": {
      "prompt": "¿Qué hace «Filtered Segments» en Wordlight?",
      "options": [
        "Quita el resaltado de los segmentos filtrados, o de todos si no hay filtro.",
        "Aplica un color nuevo a los segmentos filtrados o bloquea todos si no hay filtro.",
        "Quita los comentarios de todos los segmentos ya confirmados.",
        "Posedita los segmentos que solo tienen una sugerencia de NMT."
      ]
    }
  },
  {
    "sourceId": "n2-445",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What is the quickest way to remove highlight colors from the entire document?",
      "options": [
        "Clicking Filtered Segments with NO display filter selected.",
        "Click Highlight Word in one segment.",
        "Run Verify and accept every message.",
        "Filter by colour and enable Track Changes."
      ]
    },
    "es": {
      "prompt": "¿Cómo quitas rápidamente todos los resaltados del documento?",
      "options": [
        "Pulsa «Filtered Segments» sin aplicar filtro.",
        "Pulsa «Highlight Word» en un solo segmento.",
        "Ejecuta «Verify» y acepta todos los mensajes.",
        "Filtra por color y activa «Track Changes»."
      ]
    }
  },
  {
    "sourceId": "n2-446",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How can you know whether updates are available for your apps?",
      "options": [
        "By the counter next to Installed plug-ins.",
        "By the percentages in Reports.",
        "By the segment confirmation dates.",
        "By the number of main TM units."
      ]
    },
    "es": {
      "prompt": "¿Cómo sabes si hay actualizaciones de tus complementos?",
      "options": [
        "Por el contador junto a «Installed Plug-ins».",
        "Por los porcentajes de la vista Informes.",
        "Por la fecha de confirmación de los segmentos.",
        "Por el número de entradas de la memoria principal."
      ]
    }
  },
  {
    "sourceId": "n2-447",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Which button downloads and deploys the updates for ALL installed apps?",
      "options": [
        "Update all.",
        "Installed Plug-ins.",
        "New Translation Memory.",
        "Confirm changes."
      ]
    },
    "es": {
      "prompt": "¿Qué botón descarga y aplica todas las actualizaciones disponibles?",
      "options": [
        "«Update all».",
        "«Installed Plug-ins».",
        "«New Translation Memory».",
        "«Confirm changes»."
      ]
    }
  },
  {
    "sourceId": "n2-449",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How can you remove an installed app?",
      "options": [
        "By clicking the trash bin icon next to the app in Installed plug-ins and then Uninstall.",
        "Click Update all and clear its name.",
        "Remove its profile from Translation Memories.",
        "Run Finalize with the plug-in selected."
      ]
    },
    "es": {
      "prompt": "¿Cómo quitas un complemento instalado?",
      "options": [
        "Pulsa su papelera en «Installed Plug-ins» y después «Uninstall».",
        "Pulsa «Update all» y desmarca su nombre.",
        "Quita su perfil de la vista Memorias de traducción.",
        "Ejecuta «Finalize» con el complemento seleccionado."
      ]
    }
  },
  {
    "sourceId": "n2-450",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "When does an uninstalled app stop being available?",
      "options": [
        "After you restart Trados Studio.",
        "When closing the active segment.",
        "When saving the target file.",
        "When updating the local TM."
      ]
    },
    "es": {
      "prompt": "¿Cuándo deja de estar disponible un complemento desinstalado?",
      "options": [
        "Al reiniciar Trados Studio.",
        "Al cerrar el segmento activo.",
        "Al guardar el archivo de destino.",
        "Al actualizar la memoria local."
      ]
    }
  },
  {
    "sourceId": "n2-453",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What do you need in order to install Glossary Converter on your machine?",
      "options": [
        "The necessary account control to install applications.",
        "A project TM with write access.",
        "An empty cloud termbase.",
        "A return package created by another user."
      ]
    },
    "es": {
      "prompt": "¿Qué necesitas para instalar Glossary Converter en el equipo?",
      "options": [
        "Una cuenta con permisos para instalar aplicaciones.",
        "Una memoria de proyecto con derechos de escritura.",
        "Una base terminológica en la nube vacía.",
        "Un paquete de retorno creado por otro usuario."
      ]
    }
  },
  {
    "sourceId": "n2-454",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How can you start Glossary Converter after installing it?",
      "options": [
        "By clicking Launch on the last installation screen or the icon on the Desktop.",
        "With Open Alignment in Editor.",
        "With Analyze Files in Projects.",
        "With TM Maintenance in the web interface."
      ]
    },
    "es": {
      "prompt": "¿Cómo abres Glossary Converter justo después de instalarlo?",
      "options": [
        "Con «Launch» al final de la instalación o con su icono del escritorio.",
        "Con «Open Alignment» en el Editor.",
        "Con «Analyze Files» en Proyectos.",
        "Con «TM Maintenance» en la interfaz web."
      ]
    }
  },
  {
    "sourceId": "n2-455",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "For the conversion to work, what must the first row of the glossary state?",
      "options": [
        "The name of the language or the name of the field.",
        "Language and project statistics only.",
        "The local TM path.",
        "The target file names."
      ]
    },
    "es": {
      "prompt": "¿Qué debe indicar la primera fila del glosario para poder convertirlo?",
      "options": [
        "Nombres de idiomas o de campos.",
        "El total de términos y de segmentos.",
        "La ruta a la memoria local.",
        "Los nombres de los archivos de destino."
      ]
    }
  },
  {
    "sourceId": "n2-457",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How do you convert a glossary with Glossary Converter?",
      "options": [
        "By dragging and dropping the file onto the application window.",
        "Open it as SDLXLIFF in Editor.",
        "Export it with Save Target As.",
        "Select it while creating a return package."
      ]
    },
    "es": {
      "prompt": "¿Cómo conviertes un glosario en Glossary Converter?",
      "options": [
        "Arrastrando el archivo a la ventana de la aplicación.",
        "Abriéndolo como SDLXLIFF en el Editor.",
        "Exportándolo con «Save Target As».",
        "Seleccionándolo al crear un paquete de retorno."
      ]
    }
  },
  {
    "sourceId": "n2-458",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What happens to the gray border areas of the Glossary Converter window as you drop the file?",
      "options": [
        "They turn green.",
        "It turns red and flags a forbidden term.",
        "It displays Draft status.",
        "It displays TM match percentages."
      ]
    },
    "es": {
      "prompt": "¿Qué pasa con el borde gris de Glossary Converter al arrastrar el archivo encima?",
      "options": [
        "Se vuelve verde.",
        "Se vuelve rojo y señala un término prohibido.",
        "Muestra el estado «Draft».",
        "Muestra los porcentajes de la memoria."
      ]
    }
  },
  {
    "sourceId": "n2-459",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Let us suppose that the glossary contains a column with the header Type. Why does Glossary Converter prompt you to identify it manually?",
      "options": [
        "Because it cannot identify it as a language.",
        "Type is only supported in reference TMs.",
        "A cloud account is required to read headers.",
        "The field automatically marks every entry as forbidden."
      ]
    },
    "es": {
      "prompt": "Si una columna se llama «Type», ¿por qué Glossary Converter pide que la identifiques?",
      "options": [
        "Porque el nombre «Type» no se identifica automáticamente como idioma.",
        "Porque «Type» solo se admite en memorias de referencia.",
        "Porque la utilidad exige una cuenta en la nube para leer cabeceras.",
        "Porque el campo marca automáticamente todas las entradas como prohibidas."
      ]
    }
  },
  {
    "sourceId": "n2-460",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How do you tell Glossary Converter to treat a column as additional descriptive information for the entries?",
      "options": [
        "By clicking Entry Level.",
        "Select Source Language.",
        "Select Update.",
        "Select Quick Import."
      ]
    },
    "es": {
      "prompt": "¿Cómo indicas que una columna contiene información descriptiva aplicable a toda la ficha?",
      "options": [
        "Seleccionando «Entry Level».",
        "Seleccionando «Source Language».",
        "Seleccionando «Update».",
        "Seleccionando «Quick Import»."
      ]
    }
  },
  {
    "sourceId": "n2-461",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What is the file extension of the termbase created by Glossary Converter?",
      "options": [
        "*.sdltb.",
        ".sdltm",
        ".sdlalign",
        ".sdlppx"
      ]
    },
    "es": {
      "prompt": "¿Cuál es la extensión de una base creada por Glossary Converter?",
      "options": [
        ".sdltb.",
        ".sdltm",
        ".sdlalign",
        ".sdlppx"
      ]
    }
  },
  {
    "sourceId": "n2-462",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Where is the termbase file created?",
      "options": [
        "In the same location as the glossary file.",
        "In the Studio templates folder.",
        "In the latest project's target-language folder.",
        "On the RWS translation memory server."
      ]
    },
    "es": {
      "prompt": "¿Dónde se crea la base terminológica convertida?",
      "options": [
        "En la misma ubicación que el glosario original.",
        "En la carpeta de plantillas de Studio.",
        "En la carpeta del idioma de destino del último proyecto.",
        "En el servidor de memorias de RWS."
      ]
    }
  },
  {
    "sourceId": "n2-463",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What can you do with the termbase file created by Glossary Converter?",
      "options": [
        "Add it to a Trados Studio project or open it in MultiTerm.",
        "Open it as a return package or use it as a QA profile.",
        "Open it as a source file in Editor to translate its tags.",
        "Use it as a PerfectMatch results report."
      ]
    },
    "es": {
      "prompt": "¿Qué puedes hacer con la base creada por Glossary Converter?",
      "options": [
        "Añadirla a un proyecto de Studio o abrirla en MultiTerm.",
        "Abrirla como paquete de retorno o usarla de perfil de QA.",
        "Abrirla como archivo de origen en el Editor para traducir sus etiquetas.",
        "Usarla como informe de resultados de PerfectMatch."
      ]
    }
  },
  {
    "sourceId": "n2-465",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "When does the TM provide a context match (CM)?",
      "options": [
        "When the current segment is identical to a previously translated segment and it is preceded by the same segment as last time.",
        "When only a termbase term matches.",
        "When the segment is similar but its preceding source segment differs.",
        "When an identical suggestion comes from an NMT provider."
      ]
    },
    "es": {
      "prompt": "¿Cuándo ofrece la memoria una coincidencia de contexto (CM)?",
      "options": [
        "Cuando coinciden el segmento actual y su segmento anterior con los de la traducción guardada.",
        "Cuando solo coincide un término de la base.",
        "Cuando el segmento es parecido aunque el original anterior sea distinto.",
        "Cuando se recupera una sugerencia idéntica de un proveedor neuronal."
      ]
    }
  },
  {
    "sourceId": "n2-466",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Which match type offers even more reassurance than a CM?",
      "options": [
        "PerfectMatch (PM).",
        "A 99% fuzzy match.",
        "An NMT suggestion.",
        "A terminology match."
      ]
    },
    "es": {
      "prompt": "¿Qué tipo de coincidencia ofrece más fiabilidad que una CM?",
      "options": [
        "PerfectMatch («PM»).",
        "Coincidencia parcial del 99 %.",
        "Propuesta NMT.",
        "Coincidencia terminológica."
      ]
    }
  },
  {
    "sourceId": "n2-467",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What is the difference between the context of a CM and that of a PM?",
      "options": [
        "The context of a CM is determined ONLY by the preceding segment, whereas a PM is based on more considerable context information.",
        "PerfectMatch only checks the preceding segment and CM compares the entire document.",
        "CM uses only the target and PerfectMatch only uses the termbase.",
        "Both only check punctuation in the current segment."
      ]
    },
    "es": {
      "prompt": "¿En qué se distingue el contexto de una CM del de PerfectMatch?",
      "options": [
        "La CM considera el segmento anterior; PerfectMatch utiliza más información del documento.",
        "PerfectMatch solo considera el segmento anterior y la CM compara el documento entero.",
        "La CM usa solo el destino y PerfectMatch usa solo la base terminológica.",
        "Ambas consideran únicamente la puntuación del segmento actual."
      ]
    }
  },
  {
    "sourceId": "n2-469",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "For what kind of projects is PerfectMatch particularly helpful?",
      "options": [
        "For update translation projects.",
        "For translation without previous bilingual files.",
        "For reviewing monolingual termbases.",
        "For checking number formatting only."
      ]
    },
    "es": {
      "prompt": "¿Para qué proyectos es especialmente útil PerfectMatch?",
      "options": [
        "Para traducir actualizaciones de documentos ya traducidos.",
        "Para traducir sin archivos bilingües previos.",
        "Para revisar bases terminológicas monolingües.",
        "Para comprobar exclusivamente el formato de los números."
      ]
    }
  },
  {
    "sourceId": "n2-471",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Why might you need to proofread the entire target document if you pre-translate an update with the TM?",
      "options": [
        "To be certain of eliminating such mistranslations, even if only a few segments needed to be translated from scratch.",
        "To turn every exact match into an approved term.",
        "To upload the TM before opening the project.",
        "To generate a new SDLXLIFF with the language order reversed."
      ]
    },
    "es": {
      "prompt": "¿Por qué puede ser necesario revisar todo el destino de una actualización pretraducida con memoria?",
      "options": [
        "Para detectar errores de contexto aunque pocos segmentos se hayan traducido de cero.",
        "Para convertir todas las coincidencias exactas en términos aprobados.",
        "Para que la memoria se cargue en la nube antes de abrir el proyecto.",
        "Para generar otro SDLXLIFF con el orden inverso de idiomas."
      ]
    }
  },
  {
    "sourceId": "n2-472",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What is PerfectMatch designed for?",
      "options": [
        "To eliminate the possibility of such mistranslations.",
        "To update every package due date.",
        "To correct spelling across all target variants.",
        "To combine resources with different language pairs."
      ]
    },
    "es": {
      "prompt": "¿Para qué está diseñado PerfectMatch en los proyectos de actualización?",
      "options": [
        "Para reducir el riesgo de reutilizar traducciones fuera de su contexto original.",
        "Para actualizar las fechas de entrega de cada paquete.",
        "Para corregir la ortografía en todas las variantes de destino.",
        "Para combinar recursos que tienen distintas parejas de idiomas."
      ]
    }
  },
  {
    "sourceId": "n2-474",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Which match types are produced by the TM?",
      "options": [
        "Fuzzy matches, exact matches and CMs.",
        "PerfectMatch hits, notes and tags.",
        "Draft, Translated and Signed Off.",
        "Sample, version and package."
      ]
    },
    "es": {
      "prompt": "¿Qué coincidencias puede devolver la memoria?",
      "options": [
        "Parciales, exactas y de contexto.",
        "PerfectMatch, notas y etiquetas.",
        "Borrador, traducido y validado.",
        "Muestra, versión y paquete."
      ]
    }
  },
  {
    "sourceId": "n2-475",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What is PerfectMatch essentially?",
      "options": [
        "A comparison between an already translated SDLXLIFF file and the current source file.",
        "Comparing only the entries of two termbases.",
        "Checking the target file with the Word dictionary.",
        "Aligning two source files with no previous translation."
      ]
    },
    "es": {
      "prompt": "¿En qué consiste esencialmente PerfectMatch?",
      "options": [
        "En comparar un SDLXLIFF ya traducido con el archivo de origen actual.",
        "En comparar solo las fichas de dos bases terminológicas.",
        "En comprobar el archivo de destino con el diccionario de Word.",
        "En alinear dos originales sin traducciones previas."
      ]
    }
  },
  {
    "sourceId": "n2-476",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What happens to the material from the previous file that has the same document context?",
      "options": [
        "It is inserted into the updated file and marked as a PM.",
        "It is sent to the termbase as forbidden terminology.",
        "It is kept only in a report and not inserted.",
        "It is replaced by a project NMT suggestion."
      ]
    },
    "es": {
      "prompt": "¿Qué se hace con el contenido anterior que conserva el contexto documental?",
      "options": [
        "Se inserta en el archivo actualizado y se marca como PerfectMatch.",
        "Se envía a la base como terminología prohibida.",
        "Se conserva solo en un informe, sin insertarlo.",
        "Se sustituye por una sugerencia neuronal del proyecto."
      ]
    }
  },
  {
    "sourceId": "n2-477",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Why is PerfectMatch more reliable than a TM?",
      "options": [
        "Because the previous SDLXLIFF file is more specific to the current document than a large TM that may contain many variants for the same source segment.",
        "It ignores context and uses the most frequent term.",
        "It compares only punctuation variants in targets.",
        "It replaces every confirmed segment with an NMT suggestion."
      ]
    },
    "es": {
      "prompt": "¿Por qué PerfectMatch ofrece una referencia más específica que una memoria grande?",
      "options": [
        "Porque el SDLXLIFF previo pertenece al mismo documento y la memoria puede contener variantes de otros encargos.",
        "Porque ignora el contexto y usa el término que más se repite.",
        "Porque compara solo variantes de puntuación de los destinos.",
        "Porque sustituye cada segmento confirmado por una sugerencia neuronal."
      ]
    }
  },
  {
    "sourceId": "n2-478",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What does PerfectMatch allow you to focus on?",
      "options": [
        "On the new, updated content, without re-checking already translated segments.",
        "Rewrite locked segments before the new ones.",
        "Translate the entire source from scratch.",
        "Import every termbase entry into the TM."
      ]
    },
    "es": {
      "prompt": "¿En qué permite centrarte PerfectMatch?",
      "options": [
        "En el contenido nuevo o modificado, sin volver a comprobar cada segmento reutilizado.",
        "En reescribir los segmentos bloqueados antes que los nuevos.",
        "En traducir el original completo desde cero.",
        "En importar todas las fichas de la base a la memoria."
      ]
    }
  },
  {
    "sourceId": "n2-479",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Why should you NOT delete the SDLXLIFF documents after completing a project?",
      "options": [
        "Because without them you lose the potential to perform PerfectMatch for update projects (even if ALL the content is stored in a TM).",
        "So QA Checker remembers the number of forbidden terms.",
        "Because the native original is stored only inside the TM.",
        "To avoid having to load local termbases."
      ]
    },
    "es": {
      "prompt": "¿Por qué conviene conservar los SDLXLIFF de un proyecto terminado?",
      "options": [
        "Para poder ejecutar PerfectMatch en futuras actualizaciones, incluso si ya guardaste todo en la memoria.",
        "Para que QA Checker recuerde el número de términos prohibidos.",
        "Porque el original nativo se guarda únicamente dentro de la memoria.",
        "Para evitar tener que cargar las bases terminológicas locales."
      ]
    }
  },
  {
    "sourceId": "n2-480",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "In which edition of Trados Studio is PerfectMatch available?",
      "options": [
        "ONLY in the Professional Edition.",
        "Freelance.",
        "Only in the 30-day trial.",
        "In both with identical functionality."
      ]
    },
    "es": {
      "prompt": "¿En qué edición está disponible la ejecución de PerfectMatch?",
      "options": [
        "Professional.",
        "Freelance.",
        "Solo en la prueba de 30 días.",
        "En ambas con idénticas funciones."
      ]
    }
  },
  {
    "sourceId": "n2-481",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What can you do with PerfectMatch in the Freelance Edition?",
      "options": [
        "You can open SDLXLIFF files that have been processed with PerfectMatch, but you cannot run the PerfectMatch batch task yourself.",
        "Run PerfectMatch but not open its results.",
        "Create SDLXLIFF files that can only be opened in the cloud.",
        "Run PerfectMatch on any document that has a termbase."
      ]
    },
    "es": {
      "prompt": "¿Qué permite hacer la edición Freelance con PerfectMatch?",
      "options": [
        "Abrir SDLXLIFF ya procesados con PerfectMatch, pero no ejecutar esa tarea por lotes.",
        "Ejecutar PerfectMatch pero no abrir sus resultados.",
        "Crear archivos SDLXLIFF que solo se puedan abrir en la nube.",
        "Ejecutar PerfectMatch en todos los documentos con una base terminológica."
      ]
    }
  },
  {
    "sourceId": "n2-482",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How can you make the update project take over ALL the settings of the previous project?",
      "options": [
        "By selecting the previous project (*.sdlproj) with Browse next to Use settings from.",
        "Import the previous TM through Quick Import.",
        "Open the translated native file as a template.",
        "Select QA profiles for all source files."
      ]
    },
    "es": {
      "prompt": "¿Cómo recuperas todos los ajustes del proyecto anterior al crear una actualización?",
      "options": [
        "Con «Browse», junto a «Use settings from», selecciona el .sdlproj anterior.",
        "Importa la memoria anterior desde «Quick Import».",
        "Abre como plantilla el documento nativo traducido.",
        "Selecciona los perfiles de QA de todos los archivos de origen."
      ]
    }
  },
  {
    "sourceId": "n2-483",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How does the previous project function in an update project?",
      "options": [
        "Like a project template.",
        "It acts as the customer’s termbase.",
        "It acts as the Word review document.",
        "It acts as the verification warnings list."
      ]
    },
    "es": {
      "prompt": "¿Qué papel desempeña el proyecto previo al crear una actualización?",
      "options": [
        "Funciona como plantilla del nuevo proyecto.",
        "Funciona como base terminológica del cliente.",
        "Funciona como fichero de revisión de Word.",
        "Funciona como lista de avisos de verificación."
      ]
    }
  },
  {
    "sourceId": "n2-485",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "On which page of the wizard are the new source files matched to the translated SDLXLIFF files of the previous project?",
      "options": [
        "On the PerfectMatch page.",
        "On the Termbases page.",
        "In Verification Message Details.",
        "In the Term Recognition window."
      ]
    },
    "es": {
      "prompt": "¿Dónde relacionas los archivos nuevos con los SDLXLIFF anteriores?",
      "options": [
        "En la página «PerfectMatch» del asistente.",
        "En la página «Termbases».",
        "En «Verification Message Details».",
        "En la ventana «Term Recognition»."
      ]
    }
  },
  {
    "sourceId": "n2-487",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "In the PerfectMatch page, what do the Translatable File and Previous Matching Bilingual File columns show?",
      "options": [
        "The new source files and the SDLXLIFF files from the previous project, respectively.",
        "The new SDLXLIFF files and the untranslated previous source files.",
        "The new target files and the reference TMs.",
        "The local and cloud termbases."
      ]
    },
    "es": {
      "prompt": "¿Qué muestran «Translatable File» y «Previous Matching Bilingual File» en PerfectMatch?",
      "options": [
        "Los originales nuevos y los SDLXLIFF del proyecto anterior, respectivamente.",
        "Los SDLXLIFF nuevos y los originales sin traducir del proyecto anterior.",
        "Los destinos nuevos y las memorias de referencia.",
        "Las bases locales y las bases en la nube."
      ]
    }
  },
  {
    "sourceId": "n2-488",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Which files must you map the current files to?",
      "options": [
        "To the previously translated SDLXLIFF files (NOT to the previous source or target files).",
        "With the previous native source documents.",
        "With the previous native target documents.",
        "With the SDLTM translation memory files."
      ]
    },
    "es": {
      "prompt": "¿Con qué archivos debes vincular los originales nuevos para PerfectMatch?",
      "options": [
        "Con los SDLXLIFF traducidos previamente.",
        "Con los originales nativos anteriores.",
        "Con los archivos de destino nativos anteriores.",
        "Con los archivos SDLTM de las memorias."
      ]
    }
  },
  {
    "sourceId": "n2-489",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "When can Trados Studio map the previous SDLXLIFF files automatically?",
      "options": [
        "When they have exactly the same name as the new source files.",
        "When the files are in the same folder even if their names differ.",
        "When the targets were saved in the same file format.",
        "When the same main TM is always used."
      ]
    },
    "es": {
      "prompt": "¿Cuándo puede Studio asociar los SDLXLIFF previos automáticamente?",
      "options": [
        "Cuando corresponden a archivos con exactamente el mismo nombre que los originales nuevos.",
        "Cuando los archivos están en la misma carpeta aunque tengan nombres distintos.",
        "Cuando los destinos se han guardado en un formato idéntico.",
        "Cuando siempre se usa la misma memoria principal."
      ]
    }
  },
  {
    "sourceId": "n2-490",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Let us suppose that a file name has changed since the previous project. What do you have to do?",
      "options": [
        "Assign the previous SDLXLIFF file manually by right-clicking the file and selecting Add Previous Document.",
        "Select Open for Review and choose the Word target.",
        "Rename the TM and run Finalize.",
        "Open Alignment Navigation and connect two arbitrary segments."
      ]
    },
    "es": {
      "prompt": "Si cambió el nombre de un archivo, ¿cómo lo vinculas con su SDLXLIFF anterior?",
      "options": [
        "Haz clic con el botón derecho y selecciona «Add Previous Document» para asignarlo manualmente.",
        "Pulsa «Open for Review» y selecciona el destino de Word.",
        "Cambia el nombre de la memoria y ejecuta «Finalize».",
        "Abre «Alignment Navigation» y conecta dos segmentos al azar."
      ]
    }
  },
  {
    "sourceId": "n2-491",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "When does the PerfectMatch process start?",
      "options": [
        "When you click Finish to create the project.",
        "When the first target opens in Word.",
        "When you click Confirm in Editor.",
        "When you save the report in Excel."
      ]
    },
    "es": {
      "prompt": "¿Cuándo empieza la tarea PerfectMatch al crear un proyecto?",
      "options": [
        "Al pulsar «Finish» en el asistente de creación.",
        "Al abrir el primer destino en Word.",
        "Al hacer clic en «Confirm» en el Editor.",
        "Al guardar el informe en Excel."
      ]
    }
  },
  {
    "sourceId": "n2-493",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Where can you view the result of the PerfectMatch task?",
      "options": [
        "In the Apply PerfectMatch report, in the Reports view.",
        "In Term Recognition, beside the glossary.",
        "In System Fields, next to the last user.",
        "In Verification Message Details, beside severity."
      ]
    },
    "es": {
      "prompt": "¿Dónde puedes ver el resultado de PerfectMatch?",
      "options": [
        "En el informe «Apply PerfectMatch», dentro de Informes.",
        "En «Term Recognition», junto al glosario.",
        "En «System Fields», junto al último usuario.",
        "En «Verification Message Details», junto a la gravedad."
      ]
    }
  },
  {
    "sourceId": "n2-494",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What does the Apply PerfectMatch report show?",
      "options": [
        "The total number of segments in the project and the number of transferred segments.",
        "Every comment and its author.",
        "The penalties that apply to the NMT provider.",
        "Every forbidden term and its creation date."
      ]
    },
    "es": {
      "prompt": "¿Qué indica el informe «Apply PerfectMatch»?",
      "options": [
        "El número total de segmentos y el número que se transfirió.",
        "La lista completa de comentarios y sus autores.",
        "Las penalizaciones que afectan al proveedor neuronal.",
        "Todos los términos prohibidos y su fecha de creación."
      ]
    }
  },
  {
    "sourceId": "n2-495",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What are the transferred segments?",
      "options": [
        "The segments that PerfectMatch managed to transfer from the previous bilingual files to the new project files.",
        "Those generated when a termbase was first imported.",
        "Those left blank by the NMT provider.",
        "Those flagged as errors by QA Checker."
      ]
    },
    "es": {
      "prompt": "¿Qué son los segmentos transferidos en el informe de PerfectMatch?",
      "options": [
        "Los que se reutilizaron a partir de los archivos bilingües anteriores en el proyecto nuevo.",
        "Los que se generaron al importar por primera vez una base terminológica.",
        "Los que dejó en blanco el proveedor neuronal.",
        "Los que se detectaron como errores al ejecutar QA Checker."
      ]
    }
  },
  {
    "sourceId": "n2-497",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What happens when you try to edit a PM segment?",
      "options": [
        "A message tells you that locked content cannot be edited.",
        "Studio retranslates it and updates the TM automatically.",
        "Studio confirms it as a new translation without prompting.",
        "The segment becomes a fuzzy match and its warning disappears."
      ]
    },
    "es": {
      "prompt": "¿Qué ocurre si intentas editar un segmento bloqueado de PerfectMatch?",
      "options": [
        "Un mensaje informa de que el contenido bloqueado no se puede editar.",
        "Studio lo vuelve a traducir y actualiza la memoria automáticamente.",
        "Studio lo confirma como una nueva traducción sin pedirte nada.",
        "El segmento se cambia a coincidencia parcial y desaparece su aviso."
      ]
    }
  },
  {
    "sourceId": "n1-436",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Is Trados a cloud-based system?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "Trados Studio can work with cloud projects and resources as well as local ones."
    },
    "es": {
      "prompt": "¿Ofrece Trados funciones basadas en la nube?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Trados Studio admite recursos y proyectos en la nube y también permite trabajar en local."
    }
  },
  {
    "sourceId": "n1-437",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Can you migrate your desktop TM files to the Cloud?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "Create a cloud TM in the web interface, then import the contents of the desktop TM file into it."
    },
    "es": {
      "prompt": "¿Puedes migrar a la nube tus archivos de memoria locales?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Crea una memoria en la interfaz web e importa en ella el contenido de la memoria local."
    }
  },
  {
    "sourceId": "n1-442a",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "In Trados, can you use Cloud-based machine translation providers?",
      "options": [
        "Yes",
        "No"
      ]
    },
    "es": {
      "prompt": "¿Puedes usar proveedores de traducción automática en la nube en Trados?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n1-442b",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Can you use a cloud-based machine translation provider alongside TMs in Trados?",
      "options": [
        "Yes",
        "No"
      ]
    },
    "es": {
      "prompt": "¿Puedes utilizar un proveedor de traducción automática en la nube junto a memorias de traducción en Trados?",
      "options": [
        "Sí",
        "No"
      ]
    }
  },
  {
    "sourceId": "n1-445",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "You are using an NMT provider alongside a TM. You have just received a machine translation suggestion. Can you edit it?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "When you confirm it, the translation is stored in the TM and can be retrieved in future projects."
    },
    "es": {
      "prompt": "Usas un proveedor de NMT junto a una memoria y acabas de recibir una sugerencia. ¿Puedes editarla?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Al confirmarla, la traducción se guarda en la memoria y puedes recuperarla en futuros proyectos."
    }
  },
  {
    "sourceId": "n1-449",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "If you want to use an NMT provider for your Trados projects, do you need to be logged in to your Trados account in Trados Studio?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "If you have not signed in, Studio prompts you to do so."
    },
    "es": {
      "prompt": "¿Necesitas iniciar sesión en tu cuenta desde Studio para usar un proveedor de NMT en tus proyectos?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Si no has iniciado sesión, Studio te pedirá que lo hagas."
    }
  },
  {
    "sourceId": "n1-450",
    "level": 1,
    "correct": 0,
    "en": {
      "prompt": "Does your Trados account offer NMT for virtually any language pair?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "The training material describes broad coverage rather than universal coverage."
    },
    "es": {
      "prompt": "¿Ofrece tu cuenta de Trados motores de NMT para prácticamente cualquier combinación de idiomas?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "El material describe una cobertura amplia. La disponibilidad depende de los idiomas."
    }
  },
  {
    "sourceId": "n2-416",
    "level": 2,
    "correct": 1,
    "en": {
      "prompt": "A filter penalises translation units with a usage count of zero. The same segment appears three times in a row. If LookAhead is enabled, will the third still receive an exact match?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "The third segment can still receive a 99% match because LookAhead buffers the results and usage counts of the next segments."
    },
    "es": {
      "prompt": "Un filtro penaliza las unidades con un contador de uso de cero. El mismo segmento aparece tres veces seguidas. Si LookAhead está activado, ¿seguirá obteniéndose una coincidencia exacta en el tercero?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "El tercer segmento también puede obtener un 99 % porque LookAhead almacena temporalmente los resultados y contadores de los segmentos siguientes."
    }
  },
  {
    "sourceId": "n2-499",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Which adage does PerfectMatch follow?",
      "options": [
        "If in doubt, leave it out.",
        "If in doubt, confirm the most recent suggestion.",
        "If in doubt, replace the segment with NMT.",
        "If in doubt, combine the fuzzy matches."
      ]
    },
    "es": {
      "prompt": "¿Qué principio sigue PerfectMatch cuando una reutilización resulta dudosa?",
      "options": [
        "Si hay duda, deja el segmento sin insertar.",
        "Si hay duda, confirma la sugerencia más reciente.",
        "Si hay duda, reemplaza el segmento por NMT.",
        "Si hay duda, combina las coincidencias parciales."
      ]
    }
  },
  {
    "sourceId": "n2-500",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What happens if there is the slightest doubt about whether a translation fits the context?",
      "options": [
        "PM does NOT insert the translation.",
        "It inserts and locks the translation.",
        "It inserts it as a forbidden term.",
        "It sends it to the termbase as a new suggestion."
      ]
    },
    "es": {
      "prompt": "¿Qué hace PerfectMatch si hay dudas sobre el encaje de una traducción en el contexto?",
      "options": [
        "Deja la traducción sin insertar.",
        "La inserta y la bloquea para evitar cambios.",
        "La inserta como término prohibido.",
        "La envía a la base terminológica como propuesta nueva."
      ]
    }
  },
  {
    "sourceId": "n2-501",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "When PM and the TM are used together, which one is given priority?",
      "options": [
        "PM. The segments NOT translated by PM are left to the TM.",
        "The TM. PerfectMatch only checks subsequent fuzzy matches.",
        "Both run at once and Studio keeps the newest match.",
        "The reference TM always comes before PerfectMatch and the main TM."
      ]
    },
    "es": {
      "prompt": "Cuando usas PerfectMatch y la memoria juntos, ¿qué recurso tiene prioridad?",
      "options": [
        "PerfectMatch. La memoria se ocupa de los tramos que PerfectMatch no pretraduce.",
        "La memoria. PerfectMatch solo revisa las coincidencias parciales posteriores.",
        "Los dos se aplican al mismo tiempo y Studio conserva la coincidencia más reciente.",
        "La memoria de referencia, siempre antes de PerfectMatch y de la memoria principal."
      ]
    }
  },
  {
    "sourceId": "n2-502",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Let us assume that a segment of the updated document contains character formatting that was NOT in the previous file. What kind of match will you get?",
      "options": [
        "A fuzzy match from the TM (NOT a PM).",
        "A locked PerfectMatch hit.",
        "A guaranteed 100% context match.",
        "A termbase match that replaces the entire segment."
      ]
    },
    "es": {
      "prompt": "Si un segmento actualizado contiene un formato de caracteres que el archivo anterior no tenía, ¿qué coincidencia recibe con la configuración del ejemplo?",
      "options": [
        "Una coincidencia parcial de memoria en lugar de PerfectMatch.",
        "Una coincidencia PerfectMatch bloqueada.",
        "Una coincidencia de contexto garantizada al 100 %.",
        "Una coincidencia terminológica que reemplaza el segmento completo."
      ]
    }
  },
  {
    "sourceId": "n2-503",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How can you increase the PerfectMatch leverage?",
      "options": [
        "By configuring PerfectMatch to ignore character formatting.",
        "Require all formatting to match exactly between previous and current files.",
        "Disable exact matches from the TM.",
        "Lock every segment before running the task."
      ]
    },
    "es": {
      "prompt": "¿Qué ajuste puede aumentar el aprovechamiento de PerfectMatch?",
      "options": [
        "Configurar PerfectMatch para ignorar el formato de caracteres.",
        "Exigir que los archivos previos y actuales tengan todos los formatos idénticos.",
        "Desactivar las coincidencias exactas de la memoria.",
        "Bloquear todos los segmentos antes de ejecutar la tarea."
      ]
    }
  },
  {
    "sourceId": "n2-504",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "When should you configure PerfectMatch to ignore character formatting?",
      "options": [
        "ONLY if you are certain that the character formatting does NOT affect the context.",
        "Whenever the previous file contains tags.",
        "When formatting is essential to interpret the differences.",
        "When you want to move translations to a termbase."
      ]
    },
    "es": {
      "prompt": "¿Cuándo conviene que PerfectMatch ignore el formato de caracteres?",
      "options": [
        "Solo cuando tienes claro que el formato no altera el contexto.",
        "Siempre que el archivo anterior tenga etiquetas.",
        "Cuando el formato sea esencial para interpretar las diferencias.",
        "Cuando quieras transferir las traducciones a una base terminológica."
      ]
    }
  },
  {
    "sourceId": "n2-505",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Which segments does PerfectMatch NOT process?",
      "options": [
        "Segments that are locked or do NOT have the Not Translated status.",
        "All untranslated and unlocked segments.",
        "Only segments with character formatting.",
        "All short segments regardless of status."
      ]
    },
    "es": {
      "prompt": "¿Qué segmentos excluye PerfectMatch?",
      "options": [
        "Los bloqueados o los que no estén en estado «Not Translated».",
        "Todos los segmentos sin traducir y desbloqueados.",
        "Solo los segmentos con formato de caracteres.",
        "Todos los segmentos cortos independientemente de su estado."
      ]
    }
  },
  {
    "sourceId": "n2-506",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What do you need to do before re-applying PerfectMatch to the same set of files?",
      "options": [
        "Unlock and empty ALL the target segments.",
        "Lock and confirm every target segment.",
        "Save the translation as Word and leave the bilingual file as it is.",
        "Apply all comments as source edits."
      ]
    },
    "es": {
      "prompt": "¿Qué haces antes de volver a aplicar PerfectMatch a los mismos archivos?",
      "options": [
        "Desbloqueas y vacías todos los segmentos de destino.",
        "Bloqueas y confirmas todos los segmentos de destino.",
        "Guardas en Word la traducción y dejas el bilingüe como está.",
        "Aplicas todos los comentarios como cambios de origen."
      ]
    }
  },
  {
    "sourceId": "n2-507",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How can you unlock ALL the locked segments?",
      "options": [
        "By filtering for locked segments, selecting them (Alt+Shift+A), right-clicking a segment number and clicking Unlock Segments.",
        "Filter for drafts and use Clear Formatting.",
        "Select all and apply Lock Segments.",
        "Select fuzzy matches and choose Mark TU for Deletion."
      ]
    },
    "es": {
      "prompt": "¿Cómo desbloqueas todos los segmentos bloqueados de un archivo?",
      "options": [
        "Filtra por bloqueados, selecciónalos y elige «Unlock Segments» en el menú contextual.",
        "Filtra por borradores y usa «Clear Formatting».",
        "Selecciona todos y aplica «Lock Segments».",
        "Selecciona coincidencias parciales y elige «Mark TU for Deletion»."
      ]
    }
  },
  {
    "sourceId": "n2-508",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How can you empty ALL the target segments?",
      "options": [
        "By selecting ALL segments (Alt+Shift+A), right-clicking a segment number and selecting Clear Target Segment.",
        "Select all segments and choose Copy Source to Target.",
        "Filter for empty segments and choose Confirm.",
        "Open Verification Message Details and select Ignore."
      ]
    },
    "es": {
      "prompt": "¿Cómo vacías todos los segmentos de destino?",
      "options": [
        "Selecciona todos los segmentos y elige «Clear Target Segment» en el menú contextual.",
        "Selecciona todos los segmentos y elige «Copy Source to Target».",
        "Filtra por segmentos vacíos y elige «Confirm».",
        "Abre «Verification Message Details» y aplica «Ignore»."
      ]
    }
  },
  {
    "sourceId": "n2-509",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Which batch task re-applies PerfectMatch?",
      "options": [
        "Apply PerfectMatch.",
        "Finalize.",
        "Analyze Files.",
        "Update From Bilingual Review."
      ]
    },
    "es": {
      "prompt": "¿Qué tarea por lotes vuelve a ejecutar PerfectMatch?",
      "options": [
        "«Apply PerfectMatch».",
        "«Finalize».",
        "«Analyze Files».",
        "«Update From Bilingual Review»."
      ]
    }
  },
  {
    "sourceId": "n2-510",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Which checkbox makes PerfectMatch ignore character formatting?",
      "options": [
        "Ignore formattings during PerfectMatch process.",
        "Keep initial segment origin and status.",
        "Auto-propagate exact matches.",
        "Check for repeated words in target."
      ]
    },
    "es": {
      "prompt": "¿Qué casilla permite que PerfectMatch ignore el formato de caracteres?",
      "options": [
        "«Ignore formattings during PerfectMatch process».",
        "«Keep initial segment origin and status».",
        "«Auto-propagate exact matches».",
        "«Check for repeated words in target»."
      ]
    }
  },
  {
    "sourceId": "n2-511",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Where is the new Apply PerfectMatch report shown?",
      "options": [
        "At the top of the list of reports.",
        "At the bottom of Translation Results.",
        "Alongside the native file inside Preview.",
        "Inside the list of reference TMs."
      ]
    },
    "es": {
      "prompt": "¿Dónde aparece el nuevo informe «Apply PerfectMatch»?",
      "options": [
        "Al principio de la lista de informes.",
        "En la parte inferior de «Translation Results».",
        "Junto al archivo nativo dentro de la vista previa.",
        "Dentro de la lista de memorias de referencia."
      ]
    }
  },
  {
    "sourceId": "n2-512",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How can you delete an outdated report?",
      "options": [
        "By right-clicking it and selecting Delete.",
        "Open the report and choose Save Target As.",
        "Select the project and choose Complete Review.",
        "Click Analyze Files on the source file."
      ]
    },
    "es": {
      "prompt": "¿Cómo borras un informe que ya no necesitas?",
      "options": [
        "Haz clic con el botón derecho y selecciona «Delete».",
        "Abre el informe y pulsa «Save Target As».",
        "Selecciona el proyecto y elige «Complete Review».",
        "Pulsa «Analyze Files» en el archivo de origen."
      ]
    }
  },
  {
    "sourceId": "n2-514",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Which keyboard shortcut locks and unlocks a segment?",
      "options": [
        "Ctrl+L.",
        "Ctrl+F.",
        "Ctrl+Shift+U.",
        "Shift+F12."
      ]
    },
    "es": {
      "prompt": "¿Qué atajo bloquea o desbloquea un segmento?",
      "options": [
        "Ctrl+L.",
        "Ctrl+F.",
        "Ctrl+Mayús+U.",
        "Mayús+F12."
      ]
    }
  },
  {
    "sourceId": "n2-515",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "In which situations might you unlock a PM segment?",
      "options": [
        "For example, when you find a spelling mistake or an outdated term that was overlooked in the previous translation.",
        "When confirming a new NMT segment without edits.",
        "When opening the source in native preview.",
        "When selecting a cloud TM for another project."
      ]
    },
    "es": {
      "prompt": "¿Cuándo podrías desbloquear un segmento recuperado mediante PerfectMatch?",
      "options": [
        "Si encuentras una errata o un término que ha quedado obsoleto.",
        "Cuando confirmas sin cambios un segmento nuevo de NMT.",
        "Cuando quieres abrir el original en la vista previa nativa.",
        "Cuando necesitas seleccionar una memoria en la nube para otro proyecto."
      ]
    }
  },
  {
    "sourceId": "n2-516",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "When is it useful to apply PerfectMatch without locking the segments?",
      "options": [
        "When you do NOT completely trust the previous translation (e.g., it was done a long time ago) and you will probably need to change many segments.",
        "When you fully trust the translation and want to prevent accidental edits.",
        "When you want to force Signed Off on every transferred segment.",
        "When you only need the untranslated segments in the project."
      ]
    },
    "es": {
      "prompt": "¿Cuándo conviene ejecutar PerfectMatch sin bloquear segmentos?",
      "options": [
        "Cuando la traducción previa es antigua o poco fiable y probablemente tendrás que cambiar muchos segmentos.",
        "Cuando tienes plena confianza en la traducción y quieres impedir cambios accidentales.",
        "Cuando quieres forzar el estado «Signed Off» en todos los segmentos transferidos.",
        "Cuando necesitas conservar únicamente los segmentos sin traducir del proyecto."
      ]
    }
  },
  {
    "sourceId": "n2-517",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Which option applies PerfectMatch without locking the segments?",
      "options": [
        "Keep initial segment origin and status (instead of the default Lock segments).",
        "Lock segments.",
        "Auto-propagate from First segment in document.",
        "Allow source editing."
      ]
    },
    "es": {
      "prompt": "¿Qué opción aplica PerfectMatch sin bloquear los segmentos?",
      "options": [
        "«Keep initial segment origin and status».",
        "«Lock segments».",
        "«Auto-propagate from First segment in document».",
        "«Allow source editing»."
      ]
    }
  },
  {
    "sourceId": "n2-518",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What are the characteristics of segments pre-translated with Keep initial segment origin and status?",
      "options": [
        " They are NOT locked. They do NOT have the Signed Off status or the PM translation origin indicator. They retain the original match value and segment status from the previous file (e.g., auto-propagation information). Comments added by the translator are transferred as well.",
        "All segments are locked and receive Signed Off status.",
        "Comments are removed and every target is marked Draft.",
        "Every unit is forced to have a 100% match and the previous origin is removed."
      ]
    },
    "es": {
      "prompt": "¿Qué se conserva con «Keep initial segment origin and status»?",
      "options": [
        "Se conservan origen, valor, estado y comentarios anteriores. El segmento queda sin bloquear ni marcar como PM.",
        "Todos los segmentos se bloquean y pasan a «Signed Off».",
        "Se descartan los comentarios y se marcan todos los destinos como «Draft».",
        "Se fuerza una coincidencia del 100 % y se borra el origen anterior."
      ]
    }
  },
  {
    "sourceId": "n2-520",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What do project packages contain?",
      "options": [
        " Files to translate. Reference documents (if applicable). Translation memories. Termbases (if applicable).",
        "Only already translated bilingual files returned to the manager.",
        "Only a QA report and access credentials.",
        "Only native target files without linguistic resources."
      ]
    },
    "es": {
      "prompt": "¿Qué puede incluir un paquete de proyecto?",
      "options": [
        "Archivos que traducir, referencias, memorias y, cuando proceda, bases terminológicas.",
        "Solo los bilingües ya traducidos y devueltos al gestor.",
        "Solo un informe de verificación y las contraseñas de acceso.",
        "Solo archivos de destino nativos, sin recursos lingüísticos."
      ]
    }
  },
  {
    "sourceId": "n2-521",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What is the difference between project packages and collaboration systems such as GroupShare or Trados Team?",
      "options": [
        "Collaboration systems allow you to assign tasks online in real time, whereas project packages offer a fully offline way of assigning tasks (e.g., by email).",
        "Packages always require a real-time connection, while collaboration systems do not.",
        "Packages are only for NMT and collaboration systems only use local termbases.",
        "Collaboration systems only generate native files and packages only contain reports."
      ]
    },
    "es": {
      "prompt": "¿Qué distingue los paquetes de sistemas de colaboración como GroupShare o Trados Team?",
      "options": [
        "Los sistemas asignan tareas en línea y en tiempo real; los paquetes permiten repartir trabajo fuera de línea.",
        "Los paquetes requieren siempre conexión en tiempo real y los sistemas no.",
        "Los paquetes se usan solo con traducciones neuronales y los sistemas solo con bases locales.",
        "Los sistemas solo generan archivos nativos y los paquetes solo contienen informes."
      ]
    }
  },
  {
    "sourceId": "n2-522",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What are the steps of a package-based workflow?",
      "options": [
        " The project manager creates the project. The project manager creates one or more packages and sends them to translators and/or reviewers. The translators and/or reviewers open the packages and translate or edit the files. The translators and/or reviewers create return packages and send them back to the project manager. The project manager opens the return packages and the SDLXLIFF files are imported into the original project. The project manager finalizes the project.",
        "The team finalises before receiving packages; then the manager generates source files.",
        "The manager opens return packages before creating the project; source files are then translated without a package.",
        "The team returns native targets and the manager updates the termbase without importing bilingual files."
      ]
    },
    "es": {
      "prompt": "¿Qué orden sigue un flujo de trabajo con paquetes?",
      "options": [
        "El gestor crea y envía paquetes; el equipo traduce o revisa y devuelve los paquetes; el gestor los importa y finaliza el proyecto.",
        "El equipo finaliza el proyecto antes de recibir los paquetes; luego el gestor genera los archivos de origen.",
        "El gestor abre paquetes de retorno antes de crear el proyecto; después se traducen los originales sin paquete.",
        "El equipo devuelve los archivos de destino nativos y el gestor actualiza la base sin importar bilingües."
      ]
    }
  },
  {
    "sourceId": "n2-523",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What do return packages contain?",
      "options": [
        "The translated or reviewed bilingual SDLXLIFF files.",
        "The complete TMs and local termbases as attachments.",
        "The original reference files for starting the work.",
        "Only printed reports with project statistics."
      ]
    },
    "es": {
      "prompt": "¿Qué contiene un paquete de retorno?",
      "options": [
        "Los SDLXLIFF bilingües traducidos o revisados.",
        "Las memorias completas y las bases locales adjuntas.",
        "Los archivos de referencia originales para iniciar el trabajo.",
        "Solo los informes impresos con estadísticas del encargo."
      ]
    }
  },
  {
    "sourceId": "n2-524",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What happens to the original SDLXLIFF files when the project manager opens a return package?",
      "options": [
        "They are overwritten by the translated or reviewed SDLXLIFF files.",
        "They remain in the project and the returned content is not imported.",
        "They are converted to target files without Finalize.",
        "They are extracted as project TMs and then deleted."
      ]
    },
    "es": {
      "prompt": "¿Qué sucede con los SDLXLIFF originales cuando se abre el paquete de retorno?",
      "options": [
        "Se sobrescriben con los SDLXLIFF traducidos o revisados.",
        "Se conservan en el proyecto y el contenido recibido no se importa.",
        "Se convierten en archivos de destino sin pasar por «Finalize».",
        "Se extraen como memorias de proyecto y luego se borran."
      ]
    }
  },
  {
    "sourceId": "n2-525",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "In which edition of Trados Studio can project packages be created?",
      "options": [
        "ONLY in the Professional Edition.",
        "In Freelance.",
        "In both with identical functionality.",
        "Only in the web application."
      ]
    },
    "es": {
      "prompt": "¿En qué edición puedes crear paquetes de proyecto?",
      "options": [
        "En Professional.",
        "En Freelance.",
        "En ambas con las mismas funciones.",
        "Solo en la aplicación web."
      ]
    }
  },
  {
    "sourceId": "n2-526",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What can you do with packages in the Freelance Edition?",
      "options": [
        "Opening project packages, translating or reviewing the files and sending back a return package.",
        "Create project packages for different recipients without receiving one first.",
        "Create local project packages but not open received packages.",
        "Open only return packages and finalise as the project manager."
      ]
    },
    "es": {
      "prompt": "¿Qué puedes hacer con paquetes en Freelance?",
      "options": [
        "Abrir paquetes de proyecto, traducir o revisar y enviar un paquete de retorno.",
        "Crear paquetes de proyecto para distintos destinatarios sin recibir uno anterior.",
        "Crear paquetes de proyecto locales pero no abrir paquetes recibidos.",
        "Abrir únicamente paquetes de retorno y terminar el proyecto como gestor."
      ]
    }
  },
  {
    "sourceId": "n2-452",
    "level": 2,
    "correct": 1,
    "en": {
      "prompt": "Do you need to restart Trados Studio after downloading Glossary Converter?",
      "options": [
        "Yes",
        "No"
      ],
      "explanation": "because it works outside of Trados Studio."
    },
    "es": {
      "prompt": "¿Debes reiniciar Trados Studio después de descargar Glossary Converter?",
      "options": [
        "Sí",
        "No"
      ],
      "explanation": "Glossary Converter se ejecuta fuera de Trados Studio."
    }
  },
  {
    "sourceId": "n2-527",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Where can you set up the users to whom you will assign packages?",
      "options": [
        "In File > Setup > Users.",
        "File > Options > Editor.",
        "Project Settings > Verification.",
        "Resources > Translation Memories."
      ]
    },
    "es": {
      "prompt": "¿Dónde configuras los usuarios a los que asignarás paquetes?",
      "options": [
        "File > Setup > Users.",
        "File > Options > Editor.",
        "Project Settings > Verification.",
        "Resources > Translation Memories."
      ]
    }
  },
  {
    "sourceId": "n2-529",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Which user fields are required?",
      "options": [
        "ONLY the Name (fields such as Email and Description are NOT required).",
        "Name and email address.",
        "Name, description and email address.",
        "Email address only."
      ]
    },
    "es": {
      "prompt": "¿Qué campos de usuario son obligatorios?",
      "options": [
        "Solo el nombre.",
        "Nombre y correo electrónico.",
        "Nombre, descripción y correo electrónico.",
        "Solo el correo electrónico."
      ]
    }
  },
  {
    "sourceId": "n2-531",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How can you quickly select several target languages?",
      "options": [
        "By entering the language codes (e.g., de-de, fr-fr, it-it, es-es).",
        "Enter the TM names for each language.",
        "Select the NMT provider for each file.",
        "Select a package due date for each language pair."
      ]
    },
    "es": {
      "prompt": "¿Cómo seleccionas rápidamente varios idiomas de destino?",
      "options": [
        "Introduciendo sus códigos, como de-de, fr-fr o es-es.",
        "Introduciendo los nombres de las memorias de cada idioma.",
        "Seleccionando el proveedor neuronal para cada archivo.",
        "Eligiendo el plazo de los paquetes para cada combinación."
      ]
    }
  },
  {
    "sourceId": "n2-532",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How do you set a file as reference?",
      "options": [
        "By selecting the value Reference in the Usage column.",
        "Choose Review in the Task column.",
        "Select Reference TM in the memory list.",
        "Click Confirm in Editor."
      ]
    },
    "es": {
      "prompt": "¿Cómo marcas un archivo como referencia?",
      "options": [
        "Elige «Reference» en la columna «Usage».",
        "Elige «Review» en la columna «Task».",
        "Selecciona «Reference TM» en la lista de memorias.",
        "Haz clic en «Confirm» en la vista Editor."
      ]
    }
  },
  {
    "sourceId": "n2-533",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What does setting a file as reference mean?",
      "options": [
        "It is NOT converted to SDLXLIFF and is excluded from processes such as file analysis and pre-translation.",
        "It becomes SDLXLIFF and is analysed, but not pre-translated.",
        "It is pre-translated and confirmed before the main files.",
        "It is written into the project TM instead of being added to the package."
      ]
    },
    "es": {
      "prompt": "¿Qué implica marcar un archivo como referencia?",
      "options": [
        "No se convierte en SDLXLIFF y queda fuera de operaciones como el análisis y la pretraducción.",
        "Se convierte a SDLXLIFF y se analiza, pero no se pretraduce.",
        "Se pretraduce y confirma automáticamente antes de los archivos principales.",
        "Se escribe en la memoria del proyecto en lugar de añadirse al paquete."
      ]
    }
  },
  {
    "sourceId": "n2-534",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Why might you include reference files in project packages?",
      "options": [
        "Because they could provide useful background information for translators and reviewers.",
        "To generate exact matches automatically.",
        "To enforce QA settings for the recipient.",
        "To replace the project's source files with reference files."
      ]
    },
    "es": {
      "prompt": "¿Para qué incluir archivos de referencia en un paquete de proyecto?",
      "options": [
        "Para aportar contexto útil a traductores y revisores.",
        "Para generar coincidencias exactas automáticamente.",
        "Para imponer la configuración de QA al destinatario.",
        "Para sustituir los originales del proyecto por archivos de referencia."
      ]
    }
  },
  {
    "sourceId": "n2-535",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What does the option Allow source editing allow?",
      "options": [
        "The package recipients editing source segments (e.g., to correct spelling mistakes).",
        "Recipients can change the direction of the language pair.",
        "Recipients can delete the manager's main TM.",
        "Recipients can overwrite the native source by saving the bilingual file."
      ]
    },
    "es": {
      "prompt": "¿Qué permite «Allow source editing» en un paquete?",
      "options": [
        "Que los destinatarios modifiquen segmentos de origen, por ejemplo, para corregir erratas.",
        "Que cambien la dirección de la combinación de idiomas.",
        "Que eliminen la memoria principal del gestor.",
        "Que sobrescriban el original nativo al guardar el archivo bilingüe."
      ]
    }
  },
  {
    "sourceId": "n2-537",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Why is it useful to set a project due date?",
      "options": [
        "To track due dates, especially if you manage multiple projects.",
        "To decide the minimum match percentage.",
        "To select the right NMT provider.",
        "To confirm all overdue segments."
      ]
    },
    "es": {
      "prompt": "¿Para qué sirve fijar un plazo de proyecto?",
      "options": [
        "Para controlar las fechas de entrega, sobre todo si gestionas varios proyectos.",
        "Para decidir el porcentaje mínimo de coincidencia.",
        "Para elegir el proveedor neuronal adecuado.",
        "Para confirmar todos los segmentos retrasados."
      ]
    }
  },
  {
    "sourceId": "n2-538",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What happens if a project is NOT completed by the due date?",
      "options": [
        "It is highlighted in red.",
        "It is archived automatically.",
        "Its status changes to Completed.",
        "An empty return package is sent."
      ]
    },
    "es": {
      "prompt": "¿Qué pasa si el proyecto sigue pendiente tras la fecha de entrega?",
      "options": [
        "Se resalta en rojo.",
        "Se archiva automáticamente.",
        "Se cambia el estado a «Completed».",
        "Se envía un paquete de retorno vacío."
      ]
    }
  },
  {
    "sourceId": "n2-540",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What does the option Users assigned to a project package must run verification before returning the package do?",
      "options": [
        "It forces the recipients to run a verification (e.g., QA check and tag check) before creating the return package.",
        "Fix every warning before opening the project package.",
        "Run PerfectMatch before translating the first file.",
        "Update the manager's main TM after sending the package."
      ]
    },
    "es": {
      "prompt": "¿Qué impone «Users assigned to a project package must run verification before returning the package»?",
      "options": [
        "Ejecutar la verificación, por ejemplo de QA y etiquetas, antes de crear el paquete de retorno.",
        "Corregir obligatoriamente todos los avisos antes de abrir el paquete de proyecto.",
        "Ejecutar PerfectMatch antes de traducir el primer archivo.",
        "Actualizar la memoria principal del gestor después de enviar el paquete."
      ]
    }
  },
  {
    "sourceId": "n2-542",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What determines which checks are included in the verification?",
      "options": [
        "How the QA Checker is configured when setting up the project.",
        "The native format of the largest file.",
        "The first TM in the list.",
        "The return package due date."
      ]
    },
    "es": {
      "prompt": "¿Qué determina las comprobaciones incluidas en la verificación?",
      "options": [
        "La configuración de QA Checker en el proyecto.",
        "El formato nativo del archivo de mayor tamaño.",
        "La memoria que aparece primera en la lista.",
        "La fecha de entrega del paquete de retorno."
      ]
    }
  },
  {
    "sourceId": "n2-545",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How can you configure verification options that are ONLY relevant for a specific target language?",
      "options": [
        "Under Language Pairs, by selecting the language pair and then Verification > QA Checker 3.0.",
        "Under All Language Pairs, change shared QA settings.",
        "Under File > Options > Editor > Spelling, enable Hunspell.",
        "In the user list, select the reviewer for that language."
      ]
    },
    "es": {
      "prompt": "¿Cómo configuras comprobaciones específicas de un solo idioma de destino?",
      "options": [
        "En Language Pairs, eliges la combinación y después Verification > QA Checker 3.0.",
        "En All Language Pairs, cambias las opciones comunes de QA.",
        "En File > Options > Editor > Spelling, activas Hunspell.",
        "En la lista de usuarios, seleccionas al revisor de ese idioma."
      ]
    }
  },
  {
    "sourceId": "n2-547",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Which ribbon command opens the Create Project Package wizard?",
      "options": [
        "Create Project Package.",
        "Create Return Package.",
        "Open Project Package.",
        "Apply PerfectMatch."
      ]
    },
    "es": {
      "prompt": "¿Qué comando de la cinta abre el asistente de paquetes?",
      "options": [
        "«Create Project Package».",
        "«Create Return Package».",
        "«Open Project Package».",
        "«Apply PerfectMatch»."
      ]
    }
  },
  {
    "sourceId": "n2-550",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Which option creates one package per target language?",
      "options": [
        "Create a package for every project language.",
        "Create one package for all project languages.",
        "Create a new file-based project translation memory.",
        "Append project name to project folder."
      ]
    },
    "es": {
      "prompt": "¿Qué opción crea un paquete por cada idioma de destino?",
      "options": [
        "«Create a package for every project language».",
        "«Create one package for all project languages».",
        "«Create a new file-based project translation memory».",
        "«Append project name to project folder»."
      ]
    }
  },
  {
    "sourceId": "n2-552",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What is the default task of a package?",
      "options": [
        "Translate.",
        "Review.",
        "Finalize.",
        "Analyze Files."
      ]
    },
    "es": {
      "prompt": "¿Qué tarea se asigna a un paquete por defecto?",
      "options": [
        "«Translate».",
        "«Review».",
        "«Finalize».",
        "«Analyze Files»."
      ]
    }
  },
  {
    "sourceId": "n2-553",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What other tasks can you select for a package?",
      "options": [
        "For example, Review.",
        "Open Alignment.",
        "Clear Formatting.",
        "Search Concordance."
      ]
    },
    "es": {
      "prompt": "Además de traducir, ¿qué otra tarea puedes asignar a un paquete?",
      "options": [
        "«Review».",
        "«Open Alignment».",
        "«Clear Formatting».",
        "«Search Concordance»."
      ]
    }
  },
  {
    "sourceId": "n2-554",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "By default, what does the package due date correspond to?",
      "options": [
        "The project due date.",
        "The TM creation date.",
        "The date the return package was sent.",
        "The day after project creation."
      ]
    },
    "es": {
      "prompt": "¿A qué fecha corresponde por defecto el plazo de un paquete?",
      "options": [
        "A la fecha de entrega del proyecto.",
        "A la fecha de creación de la memoria.",
        "Al día de envío del paquete de retorno.",
        "Al día posterior a la creación del proyecto."
      ]
    }
  },
  {
    "sourceId": "n2-555",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Why might you set an earlier package due date?",
      "options": [
        "Because you may want the translation to be reviewed before the project due date.",
        "To allow cloud migration of the TM before opening the package.",
        "To leave the project due-date list empty.",
        "To swap source and target languages after translation."
      ]
    },
    "es": {
      "prompt": "¿Por qué podrías fijar un plazo del paquete anterior al del proyecto?",
      "options": [
        "Para reservar tiempo para revisar la traducción antes de la entrega del proyecto.",
        "Para que la memoria se migre a la nube antes de abrir el paquete.",
        "Para que la lista de plazos del proyecto quede vacía.",
        "Para intercambiar los idiomas de origen y destino después de traducir."
      ]
    }
  },
  {
    "sourceId": "n2-558",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What is a project TM?",
      "options": [
        "An extract of the main TM that contains ONLY the segments relevant to the project files.",
        "A complete copy of all TMs associated with the customer.",
        "A termbase containing terms from reference files.",
        "The collection of bilingual files in a return package."
      ]
    },
    "es": {
      "prompt": "¿Qué es una memoria de proyecto?",
      "options": [
        "Un extracto de la memoria principal con los segmentos pertinentes para los archivos del proyecto.",
        "Una copia íntegra de todas las memorias asociadas al cliente.",
        "Una base terminológica con los términos de los archivos de referencia.",
        "El conjunto de todos los archivos bilingües del paquete de retorno."
      ]
    }
  },
  {
    "sourceId": "n2-560",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What are the advantages of project TMs?",
      "options": [
        " They are small, so the package size stays limited. Recipients get ONLY the TM matches relevant for the project and NOT content from other projects.",
        "It always stores more units than the main TM.",
        "It removes the need to create return packages.",
        "It enables concordance with all of the customer's projects."
      ]
    },
    "es": {
      "prompt": "¿Qué ventajas ofrece una memoria de proyecto?",
      "options": [
        "Ocupa poco y solo comparte con los destinatarios coincidencias pertinentes.",
        "Siempre almacena más unidades que la memoria principal.",
        "Elimina la necesidad de crear paquetes de retorno.",
        "Permite concordancias con todos los proyectos del cliente."
      ]
    }
  },
  {
    "sourceId": "n2-561",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What is the disadvantage of project TMs?",
      "options": [
        "They contain a limited number of segments, so they are less helpful for concordance searches.",
        "It is larger than the main TM and slows downloads.",
        "It cannot be included in any package.",
        "It locks segments confirmed after pre-translation."
      ]
    },
    "es": {
      "prompt": "¿Cuál es un inconveniente de una memoria de proyecto?",
      "options": [
        "Con menos segmentos, ofrece menos posibilidades en las búsquedas de concordancia.",
        "Ocupa más que la memoria principal y ralentiza la descarga.",
        "No se puede incluir en ningún paquete.",
        "Bloquea los segmentos que se confirman después de la pretraducción."
      ]
    }
  },
  {
    "sourceId": "n2-565",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How can you open the folder that contains the packages?",
      "options": [
        "By clicking Open Target Folder.",
        "Click Open for Review.",
        "Click New Termbase.",
        "Click Apply PerfectMatch."
      ]
    },
    "es": {
      "prompt": "¿Cómo abres la carpeta donde están los paquetes?",
      "options": [
        "Pulsando «Open Target Folder».",
        "Pulsando «Open for Review».",
        "Pulsando «New Termbase».",
        "Pulsando «Apply PerfectMatch»."
      ]
    }
  },
  {
    "sourceId": "n2-566",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What does Send package by Email do?",
      "options": [
        "It generates one email per package with the package attached, the recipient's email address, the due date, the task type and the comments.",
        "It sends every package immediately without opening a draft.",
        "It creates one message with all full TMs but no packages.",
        "It generates a Word project template from the comments."
      ]
    },
    "es": {
      "prompt": "¿Qué hace «Send package by Email»?",
      "options": [
        "Genera un correo por paquete con el adjunto, destinatario, plazo, tarea y comentarios.",
        "Envía todos los paquetes de inmediato sin abrir ningún mensaje.",
        "Crea un solo correo con todas las memorias completas pero sin paquetes.",
        "Genera una plantilla de proyecto Word a partir de los comentarios."
      ]
    }
  },
  {
    "sourceId": "n2-569",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Where can you track who received which task and when it is due?",
      "options": [
        "In Task History, at the bottom of the Projects view.",
        "In Term Recognition, next to the project termbase.",
        "In System Fields, when inspecting a translation unit.",
        "In Alignment, in the ID of each pair."
      ]
    },
    "es": {
      "prompt": "¿Dónde puedes ver quién recibió cada tarea y cuándo vence?",
      "options": [
        "En «Task History», al pie de la vista Proyectos.",
        "En «Term Recognition», junto a la base del proyecto.",
        "En «System Fields», al consultar una unidad de memoria.",
        "En la vista Alineación, en los ID de cada par."
      ]
    }
  },
  {
    "sourceId": "n2-570",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What are the advantages of project packages over zipping the project files manually?",
      "options": [
        " Trados Studio logs who received which package. The project files are updated automatically when you import a return package.",
        "Studio removes all need to translate and review offline.",
        "Packages must store sources in the cloud and share browsing history.",
        "Packages replace TMs with exact-match reports."
      ]
    },
    "es": {
      "prompt": "¿Qué ventajas ofrecen los paquetes frente a comprimir los archivos a mano?",
      "options": [
        "Studio registra quién recibió cada paquete y actualiza los archivos al importar el retorno.",
        "Studio elimina toda la necesidad de traducir y revisar fuera de línea.",
        "Los paquetes guardan obligatoriamente los originales en la nube y comparten el historial de navegación.",
        "Los paquetes sustituyen las memorias por informes de coincidencias exactas."
      ]
    }
  },
  {
    "sourceId": "n2-571",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Where does Trados Studio keep copies of the project packages that you have sent out?",
      "options": [
        "In the Packages > Out sub-folder of the project folder.",
        "In the project’s Packages > In subfolder.",
        "In Translation Memories > Out.",
        "In Documents > Project Templates."
      ]
    },
    "es": {
      "prompt": "¿Dónde guarda Studio copias de los paquetes enviados?",
      "options": [
        "En la subcarpeta Packages > Out del proyecto.",
        "En la subcarpeta Packages > In del proyecto.",
        "En Translation Memories > Out.",
        "En Documentos > Project Templates."
      ]
    }
  },
  {
    "sourceId": "n2-573",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How do you open a project package?",
      "options": [
        "From the Welcome screen, by clicking Open Project Package.",
        "From Editor, with Open for Review.",
        "From Translation Memories, with Open Translation Memory.",
        "From Alignment, with Open Alignment."
      ]
    },
    "es": {
      "prompt": "¿Cómo abres un paquete de proyecto?",
      "options": [
        "En Bienvenida, con «Open Project Package».",
        "En Editor, con «Open for Review».",
        "En Memorias, con «Open Translation Memory».",
        "En Alineación, con «Open Alignment»."
      ]
    }
  },
  {
    "sourceId": "n2-574",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What is the file extension of a project package?",
      "options": [
        "*.sdlppx.",
        ".sdlrpx",
        ".sdlproj",
        ".sdlxliff"
      ]
    },
    "es": {
      "prompt": "¿Cuál es la extensión de un paquete de proyecto?",
      "options": [
        ".sdlppx.",
        ".sdlrpx",
        ".sdlproj",
        ".sdlxliff"
      ]
    }
  },
  {
    "sourceId": "n2-575",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What information can you see in the Open Package window?",
      "options": [
        "The total number of files, the words that still require translation, the due date, the translatable files and their progress, and other information.",
        "The complete contents and change history of every TM.",
        "The QA warning count and severity of every comment.",
        "The recipient’s password and the NMT provider configuration."
      ]
    },
    "es": {
      "prompt": "¿Qué muestra la ventana «Open Package»?",
      "options": [
        "El número de archivos, las palabras pendientes, la fecha de entrega y el progreso de los archivos traducibles.",
        "El contenido completo de cada memoria y su historial de cambios.",
        "El recuento de avisos de QA y la gravedad de cada comentario.",
        "La contraseña del destinatario y la configuración del proveedor neuronal."
      ]
    }
  },
  {
    "sourceId": "n2-578",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What kind of folder does extracting a package require?",
      "options": [
        "An empty folder.",
        "The folder that already contains the final SDLXLIFF.",
        "The Studio installation folder.",
        "The shared TMs folder."
      ]
    },
    "es": {
      "prompt": "¿Qué tipo de carpeta necesitas para extraer un paquete?",
      "options": [
        "Una carpeta vacía.",
        "La carpeta que ya contiene el SDLXLIFF final.",
        "La carpeta de instalación de Studio.",
        "La carpeta de memorias compartidas."
      ]
    }
  },
  {
    "sourceId": "n2-579",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What does a red exclamation mark next to the project folder mean?",
      "options": [
        "That the folder is NOT empty.",
        "The bilingual review file is missing.",
        "The package was extracted successfully.",
        "The QA profile is disabled."
      ]
    },
    "es": {
      "prompt": "¿Qué indica una exclamación roja junto a la carpeta del proyecto?",
      "options": [
        "Que la carpeta no está vacía.",
        "Que falta el archivo de revisión bilingüe.",
        "Que el paquete se ha extraído correctamente.",
        "Que el perfil de QA está desactivado."
      ]
    }
  },
  {
    "sourceId": "n2-580",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What can you do if the project folder is NOT empty?",
      "options": [
        "Select Append project name to project folder, which creates an empty folder with the project name.",
        "Select Allow source editing to permit overwriting.",
        "Click Finalize to remove existing files.",
        "Change the package extension to SDLXLIFF and open it in Editor."
      ]
    },
    "es": {
      "prompt": "¿Qué puedes hacer si la carpeta de destino del paquete no está vacía?",
      "options": [
        "Marcar «Append project name to project folder» para crear una subcarpeta vacía con su nombre.",
        "Marcar «Allow source editing» para habilitar sobrescritura.",
        "Pulsar «Finalize» para eliminar los archivos ya presentes.",
        "Cambiar la extensión del paquete a SDLXLIFF y abrirlo en el Editor."
      ]
    }
  },
  {
    "sourceId": "n2-581",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What happens to the package once it has been extracted?",
      "options": [
        "It is imported and listed as a project in the Projects view.",
        "It is stored only as an analysis report.",
        "It becomes a local termbase.",
        "It returns to the project manager automatically."
      ]
    },
    "es": {
      "prompt": "¿Qué pasa con el paquete después de extraerlo?",
      "options": [
        "Se importa y aparece como proyecto en la vista Proyectos.",
        "Se guarda solo como informe de análisis.",
        "Se convierte en una base terminológica local.",
        "Se devuelve automáticamente al gestor del proyecto."
      ]
    }
  },
  {
    "sourceId": "n2-582",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Why is it helpful to open ALL the files of a package for translation at once?",
      "options": [
        "Because they are virtually merged into one, which makes it easier to auto-propagate repeated segments across files.",
        "They are permanently merged and no separate targets need saving.",
        "They are stored together as one segment in the TM.",
        "Every target is locked to prevent inconsistency."
      ]
    },
    "es": {
      "prompt": "¿Qué ventaja tiene abrir juntos todos los archivos traducibles del paquete?",
      "options": [
        "Se unen virtualmente y es más fácil autopropagar repeticiones entre ellos.",
        "Se fusionan de forma permanente y ya no hace falta guardar cada destino.",
        "Se guardan juntos en la memoria como un único segmento.",
        "Se bloquean todos los destinos para impedir incoherencias."
      ]
    }
  },
  {
    "sourceId": "n2-583",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What do the orange markers in the merged document indicate?",
      "options": [
        "Where one file ends and the next one starts.",
        "Where a fuzzy TM match starts.",
        "Where a terminology warning was found.",
        "Which segments were locked on confirmation."
      ]
    },
    "es": {
      "prompt": "¿Qué señalan los marcadores naranjas de un documento unido virtualmente?",
      "options": [
        "Dónde acaba un archivo y comienza el siguiente.",
        "Dónde empieza una coincidencia parcial de memoria.",
        "Dónde se detectó una advertencia terminológica.",
        "Qué segmentos se bloquearon al confirmar."
      ]
    }
  },
  {
    "sourceId": "n2-584",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How can you hide the file markers?",
      "options": [
        "By clicking Hide file tags on the View tab.",
        "Show Markup on Review.",
        "Clear Target Segment on Home.",
        "Case sensitive in Translation Memories."
      ]
    },
    "es": {
      "prompt": "¿Cómo ocultas los marcadores de archivo en el documento virtual?",
      "options": [
        "Con «Hide file tags» en la pestaña «View».",
        "Con «Show Markup» en «Review».",
        "Con «Clear Target Segment» en «Home».",
        "Con «Case sensitive» en «Translation Memories»."
      ]
    }
  },
  {
    "sourceId": "n2-585",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Let us suppose that several files are open at once and you create a preview. What will be previewed?",
      "options": [
        "ONLY the document in which you are working.",
        "All of them in one Word document.",
        "Only the first file in the package.",
        "Only the file with the most untranslated words."
      ]
    },
    "es": {
      "prompt": "Si hay varios archivos abiertos y generas una vista previa, ¿cuál se muestra?",
      "options": [
        "Solo el archivo en el que estás trabajando.",
        "Todos juntos en un solo Word.",
        "Solo el primero del paquete.",
        "Solo el archivo que tenga más palabras pendientes."
      ]
    }
  },
  {
    "sourceId": "n2-587",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Which project settings can the package recipient NOT change?",
      "options": [
        "The options to edit source segments (Allow source editing) and to merge segments across paragraphs.",
        "The Editor font and navigation pane.",
        "The display filter and preview mode.",
        "The interface language and zoom level."
      ]
    },
    "es": {
      "prompt": "¿Qué ajustes de proyecto no puede cambiar quien recibe el paquete?",
      "options": [
        "El permiso para editar el origen y el permiso para unir segmentos entre párrafos.",
        "El tipo de letra del Editor y el panel de navegación.",
        "El filtro de segmentos y el modo de vista previa.",
        "El idioma de la interfaz y el nivel de zoom."
      ]
    }
  },
  {
    "sourceId": "n2-590",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How do project TMs appear in the project settings?",
      "options": [
        "As a subset of their parent TM.",
        "As termbases without a parent TM.",
        "As return packages available for import.",
        "As analysis reports on exact matches."
      ]
    },
    "es": {
      "prompt": "¿Cómo aparecen las memorias de proyecto en la configuración?",
      "options": [
        "Como subconjuntos de sus memorias principales.",
        "Como bases terminológicas sin memoria principal.",
        "Como paquetes de retorno disponibles para importar.",
        "Como informes de análisis de coincidencias exactas."
      ]
    }
  },
  {
    "sourceId": "n2-549",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Can you create one package for ALL target languages or a separate package for each target language?",
      "options": [
        "YES, both options are possible.",
        "Only one per language.",
        "Only one for all languages.",
        "Only for the first TM language."
      ]
    },
    "es": {
      "prompt": "¿Puedes crear un único paquete para todos los idiomas o uno por idioma?",
      "options": [
        "Puedes usar cualquiera de las dos modalidades.",
        "Solo uno por idioma.",
        "Solo uno para todos los idiomas.",
        "Solo el idioma de la primera memoria."
      ]
    }
  },
  {
    "sourceId": "n2-593",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Which ribbon command creates a return package?",
      "options": [
        "Create Return Package.",
        "Create Project Package.",
        "Open Project Package.",
        "Export for Bilingual Review."
      ]
    },
    "es": {
      "prompt": "¿Qué comando crea un paquete de retorno?",
      "options": [
        "«Create Return Package».",
        "«Create Project Package».",
        "«Open Project Package».",
        "«Export for Bilingual Review»."
      ]
    }
  },
  {
    "sourceId": "n2-595",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What does the File Verification page of the Create Return Package wizard list?",
      "options": [
        "Any QA issues that are still unresolved.",
        "Exact matches in each TM.",
        "Active NMT providers.",
        "Packages awaiting extraction."
      ]
    },
    "es": {
      "prompt": "¿Qué enumera la página «File Verification» del asistente de retorno?",
      "options": [
        "Las incidencias de QA que aún no se han resuelto.",
        "Las coincidencias exactas de cada memoria.",
        "Los proveedores neuronales activos.",
        "Los paquetes pendientes de extracción."
      ]
    }
  },
  {
    "sourceId": "n2-600",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Let us assume that a translator with an older version receives a package with SDLXLIFF files from a format that version does NOT support. What can they do?",
      "options": [
        "Translate the files, but NOT create a preview.",
        "Create the preview but not edit the translation.",
        "Run PerfectMatch but not open the SDLXLIFF.",
        "Replace the SDLXLIFF with an analysis report without translatable text."
      ]
    },
    "es": {
      "prompt": "Si una versión antigua recibe un SDLXLIFF de un formato que no admite, ¿qué puede hacer el traductor?",
      "options": [
        "Traducir el bilingüe, pero no generar la vista previa nativa.",
        "Crear la vista previa, pero no editar la traducción.",
        "Ejecutar PerfectMatch, pero no abrir el SDLXLIFF.",
        "Cambiar el SDLXLIFF por un informe de análisis sin texto traducible."
      ]
    }
  },
  {
    "sourceId": "n2-602",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What can you check in the return package content before importing it?",
      "options": [
        "The total number of files and words and the translation progress of each file (normally 100%).",
        "The TM password and backup date.",
        "The number of accounts that can open the termbase.",
        "The translator’s local AutoSuggest configuration."
      ]
    },
    "es": {
      "prompt": "¿Qué puedes comprobar antes de importar el paquete de retorno?",
      "options": [
        "La cantidad de archivos y palabras y el progreso de cada archivo.",
        "La contraseña de la memoria y su fecha de copia.",
        "El número de cuentas que pueden abrir la base terminológica.",
        "La configuración de AutoSuggest en el equipo del traductor."
      ]
    }
  },
  {
    "sourceId": "n2-604",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How can you open a project created by a colleague?",
      "options": [
        "With Open Project or Ctrl+O, selecting the *.sdlproj file (stored, e.g., on a shared drive).",
        "With Open Project Package, selecting an .sdltm.",
        "With Open Alignment, selecting the target .sdlxliff.",
        "With Save Target As, selecting the project report."
      ]
    },
    "es": {
      "prompt": "¿Cómo abres un proyecto creado por otra persona?",
      "options": [
        "Con «Open Project» o Ctrl+O y seleccionando el .sdlproj.",
        "Con «Open Project Package» y seleccionando un .sdltm.",
        "Con «Open Alignment» y seleccionando el .sdlxliff de destino.",
        "Con «Save Target As» y seleccionando el informe de proyecto."
      ]
    }
  },
  {
    "sourceId": "n2-605",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How can you switch between target languages in the Files view?",
      "options": [
        "With the Language dropdown list in the navigation pane.",
        "With TUs per Page in the ribbon.",
        "With Show Markup on Review.",
        "With New Translation Memory in Resources."
      ]
    },
    "es": {
      "prompt": "¿Cómo cambias de idioma de destino en la vista Archivos?",
      "options": [
        "Con el desplegable «Language» del panel de navegación.",
        "Con «TUs per Page» en la cinta.",
        "Con «Show Markup» en Review.",
        "Con «New Translation Memory» en Resources."
      ]
    }
  },
  {
    "sourceId": "n2-606",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What is the file extension of a return package?",
      "options": [
        "*.sdlrpx.",
        ".sdlppx",
        ".sdlproj",
        ".sdlalign"
      ]
    },
    "es": {
      "prompt": "¿Cuál es la extensión de los paquetes de retorno?",
      "options": [
        ".sdlrpx.",
        ".sdlppx",
        ".sdlproj",
        ".sdlalign"
      ]
    }
  },
  {
    "sourceId": "n2-608",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What happens to the untranslated SDLXLIFF files when you import the return package?",
      "options": [
        "They are replaced by the translated SDLXLIFF files.",
        "They are attached as reference material to every target file.",
        "They are added to the termbase as monolingual entries.",
        "They become reports and are then pre-translated again."
      ]
    },
    "es": {
      "prompt": "¿Qué ocurre con los SDLXLIFF sin traducir al importar el retorno?",
      "options": [
        "Los sustituyen los SDLXLIFF traducidos.",
        "Se anexan como archivos de referencia a cada destino.",
        "Se guardan en la base como entradas monolingües.",
        "Se convierten en informes y luego se vuelven a pretraducir."
      ]
    }
  },
  {
    "sourceId": "n2-609",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Where can you find copies of the imported return packages?",
      "options": [
        "In the Packages > In sub-folder of the project.",
        "In the project’s Packages > Out folder.",
        "In Project Templates > Backups.",
        "In Translation Memories > Fields."
      ]
    },
    "es": {
      "prompt": "¿Dónde están las copias de los paquetes de retorno importados?",
      "options": [
        "En Packages > In del proyecto.",
        "En Packages > Out del proyecto.",
        "En Project Templates > Backups.",
        "En Translation Memories > Fields."
      ]
    }
  },
  {
    "sourceId": "n2-610",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Which batch task copies the target files of ALL project languages to a specific folder?",
      "options": [
        "Export Files.",
        "Analyze Files.",
        "Pre-translate Files.",
        "Apply PerfectMatch."
      ]
    },
    "es": {
      "prompt": "¿Qué tarea copia los destinos de todos los idiomas en la carpeta elegida?",
      "options": [
        "«Export Files».",
        "«Analyze Files».",
        "«Pre-translate Files».",
        "«Apply PerfectMatch»."
      ]
    }
  },
  {
    "sourceId": "n2-611",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How are the exported target files organized?",
      "options": [
        "In a sub-folder for each target language (e.g., de-de).",
        "In a folder for each reviewer.",
        "In a single folder for each TM.",
        "In subfolders for each severity level."
      ]
    },
    "es": {
      "prompt": "¿Cómo se organizan los destinos al exportarlos?",
      "options": [
        "En una subcarpeta por cada idioma de destino.",
        "En carpetas por usuario revisor.",
        "En una única carpeta por memoria.",
        "En subcarpetas por nivel de gravedad."
      ]
    }
  },
  {
    "sourceId": "n2-614",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What does segment fragment matching enable a TM to do?",
      "options": [
        "Identifying the translation of a source string, even if its position within the target sentence is different than in the source sentence.",
        "Insert a complete target without searching the TM.",
        "Locate only strings in identical source and target positions.",
        "Extract terms from the termbase without searching the TM."
      ]
    },
    "es": {
      "prompt": "¿Qué permite la búsqueda de coincidencias de fragmentos?",
      "options": [
        "Identificar la traducción de una cadena aunque esté en otra posición dentro de la oración de destino.",
        "Insertar un destino completo sin buscar segmentos en la memoria.",
        "Localizar solo cadenas con idéntica posición en origen y destino.",
        "Extraer términos de la base sin consultar la memoria."
      ]
    }
  },
  {
    "sourceId": "n2-615",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What is the minimum number of translation units a TM must contain for fragment matching to work?",
      "options": [
        "5,000.",
        "1,000.",
        "10,000.",
        "40,000."
      ]
    },
    "es": {
      "prompt": "¿Cuántas unidades necesita como mínimo una memoria para la búsqueda de fragmentos según el curso?",
      "options": [
        "5.000.",
        "1.000.",
        "10.000.",
        "40.000."
      ]
    }
  },
  {
    "sourceId": "n2-616",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How does the number of segments in the TM affect fragment matching?",
      "options": [
        "The more segments, the better the TM can identify terms and other fragments.",
        "More segments mean fewer fragments can be retrieved.",
        "Size only changes the system field names.",
        "Only the number of return packages matters."
      ]
    },
    "es": {
      "prompt": "¿Cómo afecta el número de segmentos de la memoria a la búsqueda de fragmentos?",
      "options": [
        "Cuantos más segmentos hay, mejor puede identificar términos y otros fragmentos.",
        "Cuantos más segmentos hay, menos fragmentos pueden recuperarse.",
        "El tamaño solo cambia los nombres de los campos del sistema.",
        "Solo cuenta el número de paquetes de retorno, no el tamaño de la memoria."
      ]
    }
  },
  {
    "sourceId": "n2-619",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What does the orange warning triangle next to a TM in the Translation Resources page indicate?",
      "options": [
        "That an upgrade is recommended to enjoy upLIFT benefits.",
        "The TM cannot be searched because it has no language pair.",
        "QA Checker found a forbidden term.",
        "The project package is awaiting dispatch."
      ]
    },
    "es": {
      "prompt": "¿Qué indica el triángulo naranja junto a una memoria en «Translation Resources»?",
      "options": [
        "Que se recomienda actualizar la memoria para aprovechar upLIFT.",
        "Que la memoria está deshabilitada para lectura por falta de idioma.",
        "Que QA Checker encontró un término prohibido.",
        "Que el paquete ya está pendiente de envío."
      ]
    }
  },
  {
    "sourceId": "n2-620",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What is upLIFT?",
      "options": [
        "The technology that leverages segment fragments from TMs to increase translation productivity.",
        "A system for making return packages without translated files.",
        "A converter that turns word lists into SDLXLIFF.",
        "A filter hiding all context matches."
      ]
    },
    "es": {
      "prompt": "¿Qué es upLIFT?",
      "options": [
        "Tecnología que aprovecha fragmentos de segmentos de la memoria para agilizar la traducción.",
        "Un sistema para generar paquetes de retorno sin archivos traducidos.",
        "Un conversor de listas de términos en SDLXLIFF.",
        "Un filtro que oculta todos los segmentos de contexto."
      ]
    }
  },
  {
    "sourceId": "n2-622",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How long does upgrading a TM with about 40,000 units usually take?",
      "options": [
        "20 to 30 minutes.",
        "Between 1 and 2 minutes.",
        "Between 5 and 10 minutes.",
        "Between 2 and 3 hours."
      ]
    },
    "es": {
      "prompt": "Según el ejemplo, ¿cuánto suele tardar la actualización de una memoria de unas 40.000 unidades?",
      "options": [
        "Entre 20 y 30 minutos.",
        "Entre 1 y 2 minutos.",
        "Entre 5 y 10 minutos.",
        "Entre 2 y 3 horas."
      ]
    }
  },
  {
    "sourceId": "n2-624",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "When might another TM upgrade be required?",
      "options": [
        "When you upgrade Trados Studio to a new service release or install a major release.",
        "Every time you confirm one more segment.",
        "Every time you save a termbase.",
        "When a reviewer changes the active Editor tab."
      ]
    },
    "es": {
      "prompt": "¿Cuándo podrías tener que volver a actualizar la memoria?",
      "options": [
        "Al instalar una versión importante o una actualización de Studio que lo requiera.",
        "Cada vez que confirmas un segmento adicional.",
        "Cada vez que guardas una base terminológica.",
        "Cuando un revisor cambia la pestaña activa del Editor."
      ]
    }
  },
  {
    "sourceId": "n2-626",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How does upgrading affect the TM file size?",
      "options": [
        "It can increase it considerably (e.g., from about 80 MB to over 450 MB).",
        "It always shrinks to less than half.",
        "It becomes a dictionary of approximately 9 MB in all cases.",
        "It remains unchanged because only the extension changes."
      ]
    },
    "es": {
      "prompt": "¿Cómo puede afectar la actualización al tamaño de la memoria?",
      "options": [
        "Puede aumentar considerablemente, como de unos 80 MB a más de 450 MB en el ejemplo.",
        "Siempre se reduce a menos de la mitad.",
        "Se convierte en un diccionario de unos 9 MB en todos los casos.",
        "Queda idéntico porque solo se modifica la extensión del archivo."
      ]
    }
  },
  {
    "sourceId": "n2-627",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "When might the increased TM size cause performance-related issues?",
      "options": [
        "When you share the TM file over a network with multiple users.",
        "When a single user opens a local termbase.",
        "When exporting a Word preview without using the TM.",
        "When the project file only contains one review note."
      ]
    },
    "es": {
      "prompt": "¿Cuándo puede causar problemas de rendimiento ese aumento de tamaño?",
      "options": [
        "Cuando varias personas comparten el archivo de la memoria a través de una red.",
        "Cuando se consulta una base local de un único usuario.",
        "Cuando se exporta una vista previa de Word sin usar la memoria.",
        "Cuando el archivo del proyecto solo contiene una nota de revisión."
      ]
    }
  },
  {
    "sourceId": "n2-628",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What does Trados Studio create before upgrading a TM?",
      "options": [
        "A backup of the original file (*.bak).",
        "An .sdlrpx return package.",
        "An .sdlalign alignment.",
        "A .bpm AutoSuggest dictionary."
      ]
    },
    "es": {
      "prompt": "¿Qué crea Studio antes de actualizar la memoria?",
      "options": [
        "Una copia de seguridad del archivo original con extensión .bak.",
        "Un paquete de retorno .sdlrpx.",
        "Una alineación .sdlalign.",
        "Un diccionario AutoSuggest .bpm."
      ]
    }
  },
  {
    "sourceId": "n2-629",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How can you recover the original TM if you encounter problems after the upgrade?",
      "options": [
        "By deleting the upgraded SDLTM file and renaming the BAK file.",
        "Rename the updated SDLTM to .sdlrpx.",
        "Open the BAK as a bilingual file and confirm the segments.",
        "Import the upgrade report into the termbase."
      ]
    },
    "es": {
      "prompt": "¿Cómo recuperas la memoria original si hay problemas después de actualizarla?",
      "options": [
        "Sustituye el SDLTM actualizado por una copia del BAK con el nombre y la extensión SDLTM originales.",
        "Cambia la extensión del SDLTM actualizado a .sdlrpx.",
        "Abre el BAK como archivo bilingüe y confirma los segmentos.",
        "Importa el informe de actualización en la base terminológica."
      ]
    }
  },
  {
    "sourceId": "n2-630",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "In which window does Trados Studio show the segment fragments found?",
      "options": [
        "In the Fragment Matches window above the document.",
        "In Term Recognition, below Editor.",
        "In System Fields, next to the user ID.",
        "In Messages, after running QA Checker."
      ]
    },
    "es": {
      "prompt": "¿En qué ventana aparecen los fragmentos encontrados?",
      "options": [
        "En «Fragment Matches», encima del documento.",
        "En «Term Recognition», debajo del Editor.",
        "En «System Fields», al lado del identificador de usuario.",
        "En «Messages», después de ejecutar QA Checker."
      ]
    }
  },
  {
    "sourceId": "n2-631",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "When are segment fragments suggested while you type?",
      "options": [
        "As soon as you type the first letter of the target string.",
        "Only when confirming the full segment.",
        "Only after selecting Finalize.",
        "After opening the project for external review."
      ]
    },
    "es": {
      "prompt": "¿Cuándo aparecen sugerencias de fragmentos al escribir?",
      "options": [
        "En cuanto escribes la primera letra de la cadena de destino.",
        "Solo al confirmar todo el segmento.",
        "Solo tras pulsar «Finalize».",
        "Después de abrir el proyecto para revisión externa."
      ]
    }
  },
  {
    "sourceId": "n2-632",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Which keyboard shortcut toggles between lower case and upper case?",
      "options": [
        "Shift+F3.",
        "F3.",
        "Shift+F12.",
        "Ctrl+Shift+F2."
      ]
    },
    "es": {
      "prompt": "¿Qué atajo alterna entre minúsculas y mayúsculas?",
      "options": [
        "Mayús+F3.",
        "F3.",
        "Mayús+F12.",
        "Ctrl+Mayús+F2."
      ]
    }
  },
  {
    "sourceId": "n2-633",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Which keyboard shortcut launches a concordance search on the selected string?",
      "options": [
        "F3.",
        "Shift+F3.",
        "F8.",
        "Ctrl+F."
      ]
    },
    "es": {
      "prompt": "¿Qué atajo busca en concordancia el texto seleccionado?",
      "options": [
        "F3.",
        "Mayús+F3.",
        "F8.",
        "Ctrl+F."
      ]
    }
  },
  {
    "sourceId": "n2-634",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Why is it easy for Trados Studio to identify fragments that come from short TUs containing ONLY that string?",
      "options": [
        "Because the segment contains nothing else, so NO sophisticated fragment matching algorithm (or TM upgrade) is required.",
        "The TM turns the short unit into a locked segment.",
        "The verifier creates a termbase entry when the unit is confirmed.",
        "Source and target always have exactly the same letter count."
      ]
    },
    "es": {
      "prompt": "¿Por qué es fácil detectar un fragmento cuando constituye toda una unidad corta de la memoria?",
      "options": [
        "Porque la unidad no contiene nada más y no hace falta separar el fragmento de una oración mayor.",
        "Porque la memoria convierte la unidad corta en un segmento bloqueado.",
        "Porque el verificador crea una ficha terminológica al confirmar la unidad.",
        "Porque el origen y el destino siempre tienen exactamente el mismo número de letras."
      ]
    }
  },
  {
    "sourceId": "n2-635",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Why is it more difficult to identify the target term of a string that ONLY appears in longer TM segments?",
      "options": [
        "Because the target term must be identified within a longer segment, which requires fragment search.",
        "The match is saved in the termbase instead of the TM.",
        "Long sentences are excluded from TM searches.",
        "Concordance results remove the target language."
      ]
    },
    "es": {
      "prompt": "¿Por qué cuesta más localizar el equivalente de una cadena que solo aparece en unidades largas?",
      "options": [
        "Porque debe identificarse dentro de un segmento mayor mediante la búsqueda de fragmentos.",
        "Porque la coincidencia se guarda en la base en lugar de la memoria.",
        "Porque las frases largas quedan excluidas de la búsqueda en la memoria.",
        "Porque los resultados de concordancia pierden el idioma de destino."
      ]
    }
  },
  {
    "sourceId": "n2-636",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Where can you enable fragment search?",
      "options": [
        "In Project Settings > Translation Memory and Automated Translation > Search (checkbox TU Fragment).",
        "In Project Settings > Verification > QA Checker, with Check number.",
        "In File > Options > Editor > Spelling, with Hunspell.",
        "In File > Options > AutoSuggest, with Move Up."
      ]
    },
    "es": {
      "prompt": "¿Dónde habilitas la búsqueda de fragmentos de unidades?",
      "options": [
        "En Project Settings > Translation Memory and Automated Translation > Search, con «TU Fragment».",
        "En Project Settings > Verification > QA Checker, con «Check number».",
        "En File > Options > Editor > Spelling, con «Hunspell».",
        "En File > Options > AutoSuggest, con «Move Up»."
      ]
    }
  },
  {
    "sourceId": "n2-637",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What is the risk of setting a minimum of one word for fragment matches?",
      "options": [
        "Getting a lot of unhelpful fragments (e.g., cat, dog, white).",
        "Longer fragment matches disappear.",
        "The Editor locks every segment containing a term.",
        "The TM only returns context matches."
      ]
    },
    "es": {
      "prompt": "¿Qué inconveniente tiene fijar en una palabra el mínimo para un fragmento?",
      "options": [
        "Puede aparecer una gran cantidad de sugerencias poco útiles de una sola palabra.",
        "Desaparecen las coincidencias de fragmentos largas.",
        "El Editor bloquea todos los segmentos que tengan un término.",
        "La memoria solo recupera coincidencias de contexto."
      ]
    }
  },
  {
    "sourceId": "n2-638",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What is the risk of setting a high minimum number of words (e.g., ten)?",
      "options": [
        "Getting NO fragment matches at all.",
        "Many single-word suggestions could appear.",
        "Spelling verification might be disabled in Editor.",
        "Units with fewer than ten words could be deleted."
      ]
    },
    "es": {
      "prompt": "¿Qué puede ocurrir si exiges diez palabras como mínimo para los fragmentos?",
      "options": [
        "Podrías dejar de recibir coincidencias de fragmentos.",
        "Podrían aparecer numerosas sugerencias de una sola palabra.",
        "Podría desactivarse el corrector ortográfico del Editor.",
        "Podrían borrarse las unidades que tengan menos de diez palabras."
      ]
    }
  },
  {
    "sourceId": "n2-639",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What seems a good compromise for the minimum number of words?",
      "options": [
        "Two.",
        "One.",
        "Five.",
        "Ten."
      ]
    },
    "es": {
      "prompt": "¿Qué mínimo de palabras propone el curso como punto de partida?",
      "options": [
        "Dos.",
        "Una.",
        "Cinco.",
        "Diez."
      ]
    }
  },
  {
    "sourceId": "n2-640",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What is the difference between minimum words and minimum significant words?",
      "options": [
        "Significant words exclude things like prepositions (e.g., Speaker of the White House has five words, but only three significant words).",
        "Significant words count only capitalised words.",
        "The minimum word count includes only recognised terminology.",
        "Significant words count tags instead of words."
      ]
    },
    "es": {
      "prompt": "¿Qué distingue el mínimo de palabras del mínimo de palabras significativas?",
      "options": [
        "El de palabras significativas excluye algunos elementos como las preposiciones.",
        "El de palabras significativas solo cuenta las palabras con mayúscula.",
        "El mínimo de palabras cuenta únicamente términos reconocidos en la base.",
        "El mínimo de palabras significativas cuenta etiquetas en lugar de palabras."
      ]
    }
  },
  {
    "sourceId": "n2-641",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Does the minimum number of words refer to the source or to the target language?",
      "options": [
        "To the source language.",
        "The target language.",
        "Both separately.",
        "The interface language."
      ]
    },
    "es": {
      "prompt": "¿A qué idioma se aplica el mínimo de palabras de la búsqueda de fragmentos?",
      "options": [
        "Al de origen.",
        "Al de destino.",
        "A ambos por separado.",
        "Al idioma de la interfaz."
      ]
    }
  },
  {
    "sourceId": "n2-642",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Why might you use a lower minimum number of words for German source texts?",
      "options": [
        "Because German terms are often made up of just one long word.",
        "German removes prepositions from source segments during search.",
        "Studio counts every German source word as two.",
        "German translation units do not retain the original sentence."
      ]
    },
    "es": {
      "prompt": "¿Por qué puede convenir un mínimo inferior para textos de origen en alemán?",
      "options": [
        "Porque un término compuesto puede formar una sola palabra larga.",
        "Porque el alemán elimina las preposiciones del original durante la búsqueda.",
        "Porque Studio cuenta todas las palabras de origen como dos.",
        "Porque las unidades en alemán no conservan la oración original."
      ]
    }
  },
  {
    "sourceId": "n2-643",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What happens when you click a hit in the Fragment Matches window?",
      "options": [
        "You see the full segment in which it was found.",
        "The full list of project TMs.",
        "The customer entry with the due date.",
        "The already generated target document."
      ]
    },
    "es": {
      "prompt": "¿Qué ves al pulsar una coincidencia en «Fragment Matches»?",
      "options": [
        "El segmento completo que contiene el fragmento.",
        "La lista de todas las memorias del proyecto.",
        "La ficha de cliente con la fecha de entrega.",
        "El documento final ya generado."
      ]
    }
  },
  {
    "sourceId": "n2-644",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What is the difference between a fragment match and a concordance search result?",
      "options": [
        "In a fragment match, the target terms are identified and highlighted.",
        "Concordance always highlights the target and fragment matches only show the source.",
        "Fragment matches can only be saved to a report.",
        "The concordance result is an NMT suggestion."
      ]
    },
    "es": {
      "prompt": "¿En qué se distingue una coincidencia de fragmento de un resultado de concordancia?",
      "options": [
        "La coincidencia de fragmento localiza y destaca el equivalente en el destino.",
        "La concordancia resalta siempre el destino y el fragmento solo muestra el origen.",
        "La coincidencia de fragmento solo se puede guardar en un informe.",
        "El resultado de concordancia constituye una propuesta de traducción automática."
      ]
    }
  },
  {
    "sourceId": "n2-645",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How is the AutoSuggest list of fragments sorted?",
      "options": [
        "By fragment length: the longest suggestions are listed first.",
        "By TM creation date.",
        "In alphabetical order of the source segment.",
        "By how many times each segment was confirmed."
      ]
    },
    "es": {
      "prompt": "¿Cómo ordena AutoSuggest su lista de fragmentos?",
      "options": [
        "Por longitud del fragmento, del más largo al más corto.",
        "Por fecha de creación de la memoria.",
        "Por orden alfabético del segmento de origen.",
        "Por el número de veces que se confirmó cada segmento."
      ]
    }
  },
  {
    "sourceId": "n2-647",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Which command applies character formatting automatically to the target segment?",
      "options": [
        "Auto-Insert Tags.",
        "Clear Formatting.",
        "Hide file tags.",
        "Show Markup."
      ]
    },
    "es": {
      "prompt": "¿Qué comando aplica automáticamente el formato al destino?",
      "options": [
        "«Auto-Insert Tags».",
        "«Clear Formatting».",
        "«Hide file tags».",
        "«Show Markup»."
      ]
    }
  },
  {
    "sourceId": "n2-648",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What is the keyboard shortcut for Auto-Insert Tags?",
      "options": [
        "Alt+Ctrl+Ins.",
        "Ctrl+Insert.",
        "Ctrl+Shift+U.",
        "Shift+F3."
      ]
    },
    "es": {
      "prompt": "¿Cuál es el atajo de «Auto-Insert Tags»?",
      "options": [
        "Alt+Ctrl+Insert.",
        "Ctrl+Insert.",
        "Ctrl+Mayús+U.",
        "Mayús+F3."
      ]
    }
  },
  {
    "sourceId": "n2-650",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Why is this command called Auto-Insert Tags?",
      "options": [
        "Because tags are used in the background to define the character formatting.",
        "It adds comments with the translator's initials.",
        "It extracts codes from the reference TM.",
        "It saves a QA marker whenever a segment is confirmed."
      ]
    },
    "es": {
      "prompt": "¿Por qué se llama «Auto-Insert Tags» este comando de formato?",
      "options": [
        "Porque el formato se representa internamente mediante etiquetas.",
        "Porque añade comentarios con las iniciales del traductor.",
        "Porque extrae códigos de la memoria de referencia.",
        "Porque guarda un marcador de QA cada vez que confirma un segmento."
      ]
    }
  },
  {
    "sourceId": "n2-652",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What is the idea of fuzzy match repair?",
      "options": [
        "Having the TM edit the fuzzy match suggestions automatically to fit the current context.",
        "Replacing every TM match with an NMT suggestion.",
        "Removing matches below 100%.",
        "Turning confirmed units into glossary entries."
      ]
    },
    "es": {
      "prompt": "¿En qué consiste la reparación de coincidencias parciales?",
      "options": [
        "En adaptar automáticamente la propuesta de memoria al contexto del segmento actual.",
        "En reemplazar todas las coincidencias de memoria con sugerencias neuronales.",
        "En eliminar las coincidencias que no alcanzan el 100 %.",
        "En convertir las unidades confirmadas en fichas del glosario."
      ]
    }
  },
  {
    "sourceId": "n2-653",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How is a repaired fuzzy match indicated?",
      "options": [
        "With a wrench icon in the match value box (and in the Translation Results window).",
        "With a magnifier and a red cross.",
        "With a triangle next to the TM name.",
        "With the CM context marker."
      ]
    },
    "es": {
      "prompt": "¿Cómo se distingue una coincidencia parcial reparada?",
      "options": [
        "Con una llave inglesa junto al porcentaje y en «Translation Results».",
        "Con una lupa y una cruz roja.",
        "Con un triángulo junto al nombre de la memoria.",
        "Con un indicador de contexto «CM»."
      ]
    }
  },
  {
    "sourceId": "n2-654",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "In the Translation Results window, what does a repaired fuzzy match highlight, in contrast to a standard fuzzy match?",
      "options": [
        "Not only the changes in the source, but also the changes made automatically to the suggested target segment.",
        "Only differences in source, without target edits.",
        "Only terms added to the project’s termbase.",
        "All comments written by the external reviewer."
      ]
    },
    "es": {
      "prompt": "¿Qué resalta «Translation Results» en una coincidencia reparada?",
      "options": [
        "Los cambios de origen y los ajustes automáticos hechos en la propuesta de destino.",
        "Solo las diferencias del origen, sin indicar los cambios en el destino.",
        "Solo los términos de la base incorporados al proyecto.",
        "Todos los comentarios que escribió el revisor externo."
      ]
    }
  },
  {
    "sourceId": "n2-656",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How can you find out where a repaired string comes from?",
      "options": [
        "By moving the mouse pointer over the string in the Translation Results window (tooltip).",
        "Run Analyze Files in Projects.",
        "Run Open Alignment in Editor.",
        "Open the source file in its native application."
      ]
    },
    "es": {
      "prompt": "¿Cómo ves de dónde procede un fragmento reparado?",
      "options": [
        "Sitúa el puntero sobre la cadena en «Translation Results».",
        "Pulsa «Analyze Files» en Proyectos.",
        "Ejecuta «Open Alignment» en el Editor.",
        "Abre el original en su aplicación nativa."
      ]
    }
  },
  {
    "sourceId": "n2-657",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Which resources does fuzzy match repair rely on?",
      "options": [
        "TMs and termbases (and an NMT engine, if one has been added to the project).",
        "Only the native spelling checker.",
        "Only templates and QA profiles.",
        "Only the target file delivered to the client."
      ]
    },
    "es": {
      "prompt": "¿Qué recursos utiliza la reparación de coincidencias parciales?",
      "options": [
        "Memorias, bases terminológicas y, si está configurado, un motor de NMT.",
        "Solo el corrector ortográfico nativo.",
        "Solo las plantillas y los perfiles de QA.",
        "Solo el archivo de destino que se entregó al cliente."
      ]
    }
  },
  {
    "sourceId": "n2-658",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How can you undo a fuzzy match repair?",
      "options": [
        "By clicking Apply Translation without upLIFT Repair in the Translation Results window.",
        "Use Mark TU for Deletion in Translation Memories.",
        "Clear Target Segment and run batch verification.",
        "Use Remove From List on the active TM."
      ]
    },
    "es": {
      "prompt": "¿Cómo puedes deshacer una reparación?",
      "options": [
        "Con «Apply Translation without upLIFT Repair» en «Translation Results».",
        "Con «Mark TU for Deletion» en la vista Memorias.",
        "Con «Clear Target Segment» y verificación por lotes.",
        "Con «Remove From List» sobre la memoria activa."
      ]
    }
  },
  {
    "sourceId": "n2-659",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Why might you want to undo a repair?",
      "options": [
        "Because sometimes a standard fuzzy match is easier to edit than a repaired one.",
        "Repaired matches never retain formatting.",
        "Repair prevents files from opening in Editor.",
        "A repair makes the entire document read-only."
      ]
    },
    "es": {
      "prompt": "¿Por qué podrías deshacer una reparación?",
      "options": [
        "Porque a veces es más fácil editar una coincidencia parcial sin reparar.",
        "Porque las coincidencias reparadas nunca guardan formato.",
        "Porque la reparación impide abrir los archivos en el Editor.",
        "Porque una reparación convierte todo el documento en solo lectura."
      ]
    }
  },
  {
    "sourceId": "n2-660",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How can you completely disable fuzzy match repair?",
      "options": [
        "In Project Settings > All Language Pairs > Repair, by selecting Off next to Editor.",
        "In File > Options > Editor > Spelling, switch dictionaries.",
        "In QA Checker, clear Check number.",
        "In Show Markup, select No Markup."
      ]
    },
    "es": {
      "prompt": "¿Cómo puedes desactivar por completo la reparación en el Editor?",
      "options": [
        "En Project Settings > All Language Pairs > Repair, selecciona «Off» en «Editor».",
        "En File > Options > Editor > Spelling, cambia el diccionario.",
        "En QA Checker, desmarca «Check number».",
        "En «Show Markup», selecciona «No Markup»."
      ]
    }
  },
  {
    "sourceId": "n2-661",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Where do AutoSuggest hits come from?",
      "options": [
        "From termbases, the (upgraded) TM, AutoSuggest dictionaries and NMT providers.",
        "Only Word review files and spell-check results.",
        "Only content confirmed in the main TM.",
        "Only analysis reports and return packages."
      ]
    },
    "es": {
      "prompt": "¿De qué fuentes pueden proceder las sugerencias de AutoSuggest?",
      "options": [
        "Bases terminológicas, memorias actualizadas, diccionarios AutoSuggest y proveedores de NMT.",
        "Solo archivos Word de revisión y comprobaciones de ortografía.",
        "Solo el contenido confirmado de la memoria principal.",
        "Solo informes de análisis y paquetes de retorno."
      ]
    }
  },
  {
    "sourceId": "n2-662",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What are AutoSuggest dictionaries created from?",
      "options": [
        "From a TM, which is scanned for useful pairs of source and target strings.",
        "An exported QA Checker profile.",
        "A package containing only reference files.",
        "A list of forbidden terms without equivalents."
      ]
    },
    "es": {
      "prompt": "¿A partir de qué recurso se crean los diccionarios AutoSuggest?",
      "options": [
        "De una memoria en la que se buscan pares útiles de cadenas de origen y destino.",
        "De un perfil exportado de QA Checker.",
        "De un paquete que contiene solo archivos de referencia.",
        "De una lista de términos prohibidos sin equivalentes."
      ]
    }
  },
  {
    "sourceId": "n2-664",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "From which view can you create an AutoSuggest dictionary?",
      "options": [
        "From the Welcome view (Create AutoSuggest Dictionary in the ribbon).",
        "From Reports, with Analyze Files.",
        "From Alignment, with Add Condition.",
        "From Projects, with Create Return Package."
      ]
    },
    "es": {
      "prompt": "¿Desde qué vista creas un diccionario AutoSuggest?",
      "options": [
        "Desde Bienvenida, con «Create AutoSuggest Dictionary» en la cinta.",
        "Desde Informes, con «Analyze Files».",
        "Desde Alineación, con «Add Condition».",
        "Desde Proyectos, con «Create Return Package»."
      ]
    }
  },
  {
    "sourceId": "n2-665",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How many units must a TM contain to create an AutoSuggest dictionary?",
      "options": [
        "At least 10,000.",
        "At least 1,000.",
        "At least 5,000.",
        "At least 40,000."
      ]
    },
    "es": {
      "prompt": "¿Cuántas unidades debe tener la memoria para generar un diccionario AutoSuggest?",
      "options": [
        "Al menos 10.000.",
        "Al menos 1.000.",
        "Al menos 5.000.",
        "Al menos 40.000."
      ]
    }
  },
  {
    "sourceId": "n2-666",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What is the file extension of an AutoSuggest dictionary?",
      "options": [
        "*.bpm.",
        ".sdltm",
        ".sdltb",
        ".sdlalign"
      ]
    },
    "es": {
      "prompt": "¿Qué extensión tiene un diccionario AutoSuggest?",
      "options": [
        ".bpm.",
        ".sdltm",
        ".sdltb",
        ".sdlalign"
      ]
    }
  },
  {
    "sourceId": "n2-668",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How does the size of an AutoSuggest dictionary compare to that of an upgraded TM?",
      "options": [
        "It is notably smaller (e.g., about 9 MB vs. about 450 MB).",
        "It is generally larger, for example 450 MB versus 9 MB.",
        "They are always identical in size because both contain the same units.",
        "The dictionary takes no disk space because it is generated on confirmation."
      ]
    },
    "es": {
      "prompt": "¿Cómo se compara el tamaño de un diccionario AutoSuggest con el de una memoria actualizada?",
      "options": [
        "Suele ser bastante menor, por ejemplo, 9 MB frente a 450 MB.",
        "Suele ser bastante mayor, por ejemplo, 450 MB frente a 9 MB.",
        "Siempre tienen el mismo tamaño porque contienen las mismas unidades.",
        "El diccionario no ocupa disco porque se genera al confirmar cada segmento."
      ]
    }
  },
  {
    "sourceId": "n2-669",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Where do you add an AutoSuggest dictionary to a project?",
      "options": [
        "On the Translation Resources page, under [language pair] > AutoSuggest Dictionaries (Add).",
        "In Termbases, with Create File-based Termbase.",
        "In QA Checker Profile, with Import Settings.",
        "In Reports, with Save As."
      ]
    },
    "es": {
      "prompt": "¿Dónde añades un diccionario AutoSuggest al proyecto?",
      "options": [
        "En «Translation Resources», dentro de la combinación de idiomas, en «AutoSuggest Dictionaries».",
        "En «Termbases», mediante «Create File-based Termbase».",
        "En «QA Checker Profile», mediante «Import Settings».",
        "En la vista Informes, mediante «Save As»."
      ]
    }
  },
  {
    "sourceId": "n2-670",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "In the AutoSuggest list, how are the hits from the different sources marked?",
      "options": [
        " Termbase hits: green dictionary icon. AutoSuggest dictionary hits: blue dictionary icon. Segment fragment hits from the TM: yellow/green icon.",
        "The termbase uses blue, AutoSuggest uses green and fragments use a red magnifier.",
        "The termbase and AutoSuggest show a lock, and fragments an orange note.",
        "All three sources are marked only by a percentage."
      ]
    },
    "es": {
      "prompt": "¿Cómo se distinguen los resultados de AutoSuggest por fuente?",
      "options": [
        "La base usa un diccionario verde, el diccionario AutoSuggest uno azul y los fragmentos de memoria un icono amarillo y verde.",
        "La base usa un icono azul, AutoSuggest uno verde y los fragmentos una lupa roja.",
        "La base y AutoSuggest usan el mismo candado, y los fragmentos una nota naranja.",
        "Las tres fuentes se identifican solo con un porcentaje de coincidencia."
      ]
    }
  },
  {
    "sourceId": "n2-671",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Which hits are ranked at the top of the AutoSuggest list by default?",
      "options": [
        "Termbase hits.",
        "NMT suggestions.",
        "TM fragments.",
        "AutoSuggest dictionary hits."
      ]
    },
    "es": {
      "prompt": "¿Qué fuente aparece primero por defecto en la lista de AutoSuggest?",
      "options": [
        "Los resultados de la base terminológica.",
        "Las propuestas del motor neuronal.",
        "Los fragmentos de memoria.",
        "Las entradas del diccionario AutoSuggest."
      ]
    }
  },
  {
    "sourceId": "n2-674",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Where can you change the AutoSuggest settings?",
      "options": [
        "In File > Options > AutoSuggest.",
        "Project Settings > Verification > QA Checker.",
        "File > Options > Editor > Spelling.",
        "Translation Memories > System Fields."
      ]
    },
    "es": {
      "prompt": "¿Dónde cambias las opciones de AutoSuggest?",
      "options": [
        "File > Options > AutoSuggest.",
        "Project Settings > Verification > QA Checker.",
        "File > Options > Editor > Spelling.",
        "Translation Memories > System Fields."
      ]
    }
  },
  {
    "sourceId": "n2-675",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "What can you change in the AutoSuggest settings?",
      "options": [
        "For example, deselecting AutoSuggest providers and changing their priority.",
        "Each package's due date.",
        "The confidence score of a confirmed alignment.",
        "The native format of the target file."
      ]
    },
    "es": {
      "prompt": "¿Qué puedes modificar en las opciones de AutoSuggest?",
      "options": [
        "Qué fuentes están activas y qué prioridad tienen.",
        "La fecha de entrega de cada paquete.",
        "La puntuación de confianza de una alineación confirmada.",
        "El formato nativo en que se guardará el archivo de destino."
      ]
    }
  },
  {
    "sourceId": "n2-676",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Why is it reasonable to have termbases listed first?",
      "options": [
        "Because they are usually the most reliable source (the entries have usually been added by a human being rather than an algorithm).",
        "Its results update automatically when any file opens.",
        "It only suggests complete segments validated by PerfectMatch.",
        "No other result can be checked before insertion."
      ]
    },
    "es": {
      "prompt": "¿Por qué tiene sentido priorizar la base terminológica en AutoSuggest?",
      "options": [
        "Porque sus entradas suelen haber sido incorporadas por personas y tienden a ser fiables.",
        "Porque sus resultados se actualizan automáticamente al abrir cualquier archivo.",
        "Porque solo propone segmentos enteros validados por PerfectMatch.",
        "Porque no puede comprobarse ningún otro resultado antes de insertarlo."
      ]
    }
  },
  {
    "sourceId": "n2-677",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Which provider is ranked second by default?",
      "options": [
        "AutoSuggest Dictionaries.",
        "Termbases.",
        "NMT providers.",
        "TM fragments."
      ]
    },
    "es": {
      "prompt": "¿Qué fuente ocupa por defecto el segundo puesto de AutoSuggest?",
      "options": [
        "Los diccionarios AutoSuggest.",
        "Las bases terminológicas.",
        "Los proveedores de NMT.",
        "Los fragmentos de memoria."
      ]
    }
  },
  {
    "sourceId": "n2-678",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "How can you change the priority of an AutoSuggest provider?",
      "options": [
        "By selecting it and clicking Move Up or Move Down.",
        "Change the minimum TM match value.",
        "Select Enable LookAhead in Automation.",
        "Assign it an earlier delivery date."
      ]
    },
    "es": {
      "prompt": "¿Cómo cambias la prioridad de una fuente de AutoSuggest?",
      "options": [
        "La seleccionas y pulsas «Move Up» o «Move Down».",
        "Cambias el mínimo de coincidencia en la memoria.",
        "Pulsas «Enable LookAhead» en Automation.",
        "Le asignas un plazo de entrega anterior."
      ]
    }
  },
  {
    "sourceId": "n2-679",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Why is it recommended to limit the number of hits in an AutoSuggest list?",
      "options": [
        "Because a very long list with short suggestions takes more time to go through than entering the text manually.",
        "More suggestions make all matches become Draft.",
        "Only the first suggestion can be confirmed in the TM.",
        "Long lists delete approved terms from the termbase."
      ]
    },
    "es": {
      "prompt": "¿Por qué conviene limitar el número de sugerencias de AutoSuggest?",
      "options": [
        "Porque revisar una lista larga de propuestas breves puede llevar más tiempo que escribir el texto.",
        "Porque más sugerencias hacen que todas las coincidencias pasen a borrador.",
        "Porque solo la primera propuesta se puede confirmar en la memoria.",
        "Porque las listas largas borran los términos aprobados de la base."
      ]
    }
  },
  {
    "sourceId": "n2-681",
    "level": 2,
    "correct": 0,
    "en": {
      "prompt": "Which setting specifies the minimum number of characters of the suggestions?",
      "options": [
        "Show suggestions which have 1 or more characters.",
        "Minimum significant words.",
        "Minimum match value.",
        "TUs per Page."
      ]
    },
    "es": {
      "prompt": "¿Qué ajuste establece el mínimo de caracteres de las sugerencias?",
      "options": [
        "«Show suggestions which have 1 or more characters».",
        "«Minimum significant words».",
        "«Minimum match value».",
        "«TUs per Page»."
      ]
    }
  }
];
