const INTERNET_QUESTIONS = [
  {
    "id": "1-1",
    "correct": 2,
    "en": {
      "prompt": "A termbase is...",
      "options": [
        "A database that stores source and target segment fragments.",
        "A glossary in either delimited text or Microsoft Excel format.",
        "A database used for storing organization-specific terms.",
        "A standard electronic dictionary on CD ROM."
      ]
    },
    "es": {
      "prompt": "Una base de datos terminológica es…",
      "options": [
        "Una base de datos que almacena fragmentos de segmentos de origen y de destino.",
        "Un glosario en formato de texto delimitado o de Microsoft Excel.",
        "Una base de datos que almacena términos propios de una organización.",
        "Un diccionario electrónico estándar en CD-ROM."
      ]
    }
  },
  {
    "id": "1-2",
    "correct": 2,
    "en": {
      "prompt": "The Full Tag Text button...",
      "options": [
        "displays all the tags in a document.",
        "displays the full name of a tag.",
        "displays the tag with all its attributes.",
        "displays the full text enclosed in tags."
      ]
    },
    "es": {
      "prompt": "El botón Texto completo de las etiquetas…",
      "options": [
        "muestra todas las etiquetas del documento.",
        "muestra el nombre completo de una etiqueta.",
        "muestra la etiqueta con todos sus atributos.",
        "muestra todo el texto delimitado por etiquetas."
      ]
    }
  },
  {
    "id": "1-3",
    "correct": 0,
    "en": {
      "prompt": "In the Editor view, the source document is divided into...",
      "options": [
        "segments",
        "fragments",
        "phrases",
        "terms"
      ]
    },
    "es": {
      "prompt": "En la vista Editor, el documento de origen se divide en…",
      "options": [
        "segmentos",
        "fragmentos",
        "frases",
        "términos"
      ]
    }
  },
  {
    "id": "1-4",
    "correct": 2,
    "en": {
      "prompt": "You can quickly jump to a location in the document, e.g. a particular heading, using the navigation tree in the...",
      "options": [
        "Translation Results window",
        "Preview window",
        "Navigation Pane",
        "Projects View"
      ]
    },
    "es": {
      "prompt": "¿En qué lugar se encuentra el árbol de navegación que permite saltar rápidamente a una parte del documento, como un título concreto?",
      "options": [
        "Ventana Resultados de traducción",
        "Ventana Vista previa",
        "Panel de navegación",
        "Vista Proyectos"
      ]
    }
  },
  {
    "id": "1-7",
    "correct": 1,
    "en": {
      "prompt": "When saving a document in the Editor of SDL Trados Studio using File -> Save, it will...",
      "options": [
        "overwrite the original file.",
        "be saved as a bilingual SDL XLIFF document.",
        "be saved as a bilingual version of the native format, e.g. MS PowerPoint, Word, etc.",
        "be saved as a bilingual TTX or ITD document."
      ]
    },
    "es": {
      "prompt": "Al guardar un documento en el Editor de SDL Trados Studio mediante Archivo → Guardar, el documento…",
      "options": [
        "sobrescribe el archivo original.",
        "se guarda como documento SDL XLIFF bilingüe.",
        "se guarda como versión bilingüe en el formato original, como PowerPoint o Word.",
        "se guarda como documento bilingüe TTX o ITD."
      ]
    }
  },
  {
    "id": "1-8",
    "correct": 1,
    "en": {
      "prompt": "Which of the following statements is correct?",
      "options": [
        "The closing tag of a tag pair can be positioned before its opening counterpart.",
        "If you want to remove paired tags from your target segment, you need to delete them both.",
        "Paired tags are only used to apply formatting information.",
        "You can delete either the opening or closing tag of a tag pair."
      ]
    },
    "es": {
      "prompt": "¿Cuál de las siguientes afirmaciones es correcta?",
      "options": [
        "La etiqueta de cierre de un par puede colocarse antes que la de apertura.",
        "Para eliminar un par de etiquetas del segmento de destino, hay que borrar ambas.",
        "Los pares de etiquetas solo se utilizan para aplicar formato.",
        "Se puede eliminar cualquiera de las dos etiquetas de un par, la de apertura o la de cierre."
      ]
    }
  },
  {
    "id": "1-9",
    "correct": 2,
    "en": {
      "prompt": "Which of the following statements is NOT correct?",
      "options": [
        "A TM allows multiple translations for the same source sentence.",
        "A TM is made up of source and target language segment pairs.",
        "A TM can contain one source language and multiple target languages.",
        "A file-based TM is made up of a single file."
      ]
    },
    "es": {
      "prompt": "¿Cuál de las siguientes afirmaciones NO es correcta?",
      "options": [
        "Una memoria de traducción admite varias traducciones para una misma oración de origen.",
        "Una memoria de traducción se compone de pares de segmentos en los idiomas de origen y de destino.",
        "Una memoria de traducción puede contener un idioma de origen y varios idiomas de destino.",
        "Una memoria de traducción basada en archivos consta de un solo archivo."
      ]
    }
  },
  {
    "id": "1-10",
    "correct": 1,
    "en": {
      "prompt": "Saving a document as target...",
      "options": [
        "always overwrites the original document, as the name of the target document cannot be changed.",
        "generates the target document in its native format.",
        "requires you to select a different path for storing the target file.",
        "always saves the target document as a PDF, regardless of the source file format."
      ]
    },
    "es": {
      "prompt": "Guardar un documento como destino…",
      "options": [
        "siempre sobrescribe el original, porque no se puede cambiar el nombre del archivo de destino.",
        "genera el documento de destino en su formato original.",
        "obliga a elegir una ruta distinta para guardar el archivo de destino.",
        "siempre guarda el documento de destino en PDF, independientemente del formato de origen."
      ]
    }
  },
  {
    "id": "2-4",
    "correct": 3,
    "en": {
      "prompt": "Which of the following elements does the Navigation pane on the Welcome screen of SDL Trados Studio not contain?",
      "options": [
        "Navigation buttons",
        "A link to the OpenExchange App Store.",
        "Links to OpenExchange apps.",
        "Links to external applications such as Passolo, WinAlign, etc."
      ]
    },
    "es": {
      "prompt": "¿Cuál de estos elementos no contiene el panel de navegación de la pantalla de bienvenida de SDL Trados Studio?",
      "options": [
        "Botones de navegación",
        "Un enlace a la tienda de aplicaciones OpenExchange.",
        "Enlaces a aplicaciones de OpenExchange.",
        "Enlaces a aplicaciones externas como Passolo o WinAlign."
      ]
    }
  },
  {
    "id": "2-5",
    "correct": 1,
    "en": {
      "prompt": "How can you transfer tags from the source to the target segment?",
      "options": [
        "Using drag & drop",
        "By clicking the tag in the source segment while holding down the Ctrl key.",
        "By right-clicking the tag in the source segment.",
        "By double-clicking the tag in the source segment."
      ]
    },
    "es": {
      "prompt": "¿Cómo puedes trasladar etiquetas del segmento de origen al de destino?",
      "options": [
        "Arrastrándolas y soltándolas.",
        "Haciendo clic en la etiqueta del segmento de origen mientras mantienes pulsada la tecla Ctrl.",
        "Haciendo clic con el botón derecho en la etiqueta del segmento de origen.",
        "Haciendo doble clic en la etiqueta del segmento de origen."
      ]
    }
  },
  {
    "id": "2-7",
    "correct": 3,
    "en": {
      "prompt": "When you open a project package...",
      "options": [
        "you need to extract its content to an empty folder.",
        "you need to extract its content to the folder where the package is stored.",
        "you always have to create a new folder for each project.",
        "you can extract its content to any folder."
      ]
    },
    "es": {
      "prompt": "Al abrir un paquete de proyecto…",
      "options": [
        "debes extraer su contenido en una carpeta vacía.",
        "debes extraer su contenido en la carpeta donde está guardado el paquete.",
        "siempre tienes que crear una carpeta nueva para cada proyecto.",
        "puedes extraer su contenido en cualquier carpeta."
      ]
    }
  },
  {
    "id": "2-10",
    "correct": 2,
    "en": {
      "prompt": "You have deleted the closing tag of a tag pair. The closing tag has therefore been turned into a ghost tag. How can you resolve this problem?",
      "options": [
        "By selecting the text enclosed in the tag pair, right-clicking it, and selecting Restore Tags from the context menu.",
        "By right-clicking anywhere within the segment and selecting Restore Tags from the context menu.",
        "By selecting the ghost tag, right-clicking it, and selecting Restore Tags from the context menu.",
        "By selecting the opening tag, right-clicking it, and selecting Restore Tags from the context menu."
      ]
    },
    "es": {
      "prompt": "Has eliminado la etiqueta de cierre de un par y se ha convertido en una etiqueta fantasma. ¿Cómo puedes resolverlo?",
      "options": [
        "Seleccionando el texto entre las dos etiquetas, haciendo clic con el botón derecho y eligiendo Restaurar etiquetas.",
        "Haciendo clic con el botón derecho en cualquier parte del segmento y eligiendo Restaurar etiquetas.",
        "Seleccionando la etiqueta fantasma, haciendo clic con el botón derecho y eligiendo Restaurar etiquetas.",
        "Seleccionando la etiqueta de apertura, haciendo clic con el botón derecho y eligiendo Restaurar etiquetas."
      ]
    }
  },
  {
    "id": "3-3",
    "correct": 2,
    "en": {
      "prompt": "What is the file extension used for return packages?",
      "options": [
        "SDLR",
        "SDLRRX",
        "SDLRPX",
        "SDL Return"
      ]
    },
    "es": {
      "prompt": "¿Qué extensión de archivo usan los paquetes de retorno?",
      "options": [
        "SDLR",
        "SDLRRX",
        "SDLRPX",
        "SDL Return"
      ]
    }
  },
  {
    "id": "3-5",
    "correct": 3,
    "en": {
      "prompt": "When a DOC file is saved to SDL XLIFF, the extension will be (Name.DOC)",
      "options": [
        "Name.DOC.SDL XLIFF",
        "Name.SDL XLIFF",
        "Name.DOCXLIFF",
        "Name_doc.SDLXLIFF"
      ]
    },
    "es": {
      "prompt": "Si guardas el archivo Name.DOC como SDL XLIFF, ¿qué nombre tendrá?",
      "options": [
        "Name.DOC.SDL XLIFF",
        "Name.SDL XLIFF",
        "Name.DOCXLIFF",
        "Name_doc.SDLXLIFF"
      ]
    }
  },
  {
    "id": "3-6",
    "correct": 2,
    "en": {
      "prompt": "What is a segment status?",
      "options": [
        "The status is the same as the match value.",
        "The status of a segment can only be seen when you are in review mode.",
        "The status shows if the segment has been confirmed, is still a draft",
        "The status of the segment is shown by the letters (H, P) in the fifth column in the editor."
      ]
    },
    "es": {
      "prompt": "¿Qué es el estado de un segmento?",
      "options": [
        "Equivale al valor de coincidencia.",
        "Solo se puede consultar en el modo de revisión.",
        "Indica si el segmento se ha confirmado o si sigue en borrador.",
        "Se indica con las letras H y P de la quinta columna del Editor."
      ]
    }
  },
  {
    "id": "3-8",
    "correct": 2,
    "en": {
      "prompt": "You have moved from segment 1 to segment 2. Although you are certain that there should be at least one match from the TM, no match is shown in the Translation Results window. What could be the reason for this?",
      "options": [
        "The selected target language is not supported by SDL Trados Studio.",
        "The source segment is empty.",
        "You have placed the cursor inside the source segment, not inside the target segment.",
        "You have selected a TM with the wrong language pair."
      ]
    },
    "es": {
      "prompt": "Has pasado del segmento 1 al 2. Estás seguro de que debería haber al menos una coincidencia en la memoria de traducción, pero no aparece ninguna en la ventana Resultados de traducción. ¿A qué puede deberse?",
      "options": [
        "SDL Trados Studio no admite el idioma de destino seleccionado.",
        "El segmento de origen está vacío.",
        "Has colocado el cursor en el segmento de origen y no en el de destino.",
        "Has seleccionado una memoria de traducción con un par de idiomas incorrecto."
      ]
    }
  },
  {
    "id": "3-9",
    "correct": 0,
    "en": {
      "prompt": "Is it possible to specify a default language pair that is always used when you open a single document?",
      "options": [
        "Yes. Go to File -> Options -> Editor -> Languages and choose your preferred language pair.",
        "No, you always have to choose the languages from a drop-down menu when you open a file.",
        "Yes. Once you have selected a language pair when opening a file, this choice will persist.",
        "Yes. Go to Tools - Languages and set the language options."
      ]
    },
    "es": {
      "prompt": "¿Se puede especificar un par de idiomas predeterminado para abrir documentos individuales?",
      "options": [
        "Sí. Ve a Archivo → Opciones → Editor → Idiomas y elige el par de idiomas que prefieras.",
        "No. Siempre debes elegir los idiomas en un menú desplegable al abrir un archivo.",
        "Sí. Una vez seleccionado un par de idiomas al abrir un archivo, la elección se conserva.",
        "Sí. Ve a Herramientas → Idiomas y configura las opciones de idioma."
      ]
    }
  },
  {
    "id": "4-1",
    "correct": 1,
    "en": {
      "prompt": "What kind of information does the third (middle) column of the side-by-side editor in Trados Studio show?",
      "options": [
        "The segment ID.",
        "The segment status.",
        "The document structure information.",
        "The source segment’s character count."
      ]
    },
    "es": {
      "prompt": "¿Qué información muestra la tercera columna (la central) del Editor en paralelo de Trados Studio?",
      "options": [
        "El identificador del segmento.",
        "El estado del segmento.",
        "La estructura del documento.",
        "El número de caracteres del segmento de origen."
      ]
    }
  },
  {
    "id": "4-2",
    "correct": 2,
    "en": {
      "prompt": "Where does pre-translation take place when you create a cloud project?",
      "options": [
        "On the computer that creates the project.",
        "On the computer that first opens the project.",
        "On the cloud server.",
        "On the computer that first confirms a segment."
      ]
    },
    "es": {
      "prompt": "¿Dónde se realiza la pretraducción cuando creas un proyecto en la nube?",
      "options": [
        "En el ordenador que crea el proyecto.",
        "En el primer ordenador que abre el proyecto.",
        "En el servidor de la nube.",
        "En el primer ordenador que confirma un segmento."
      ]
    }
  },
  {
    "id": "4-3",
    "correct": 0,
    "en": {
      "prompt": "Which string is highlighted in the Concordance window?",
      "options": [
        "The source or target search string, depending on whether you searched in the source or target segment.",
        "Only the source-language search string, regardless of where you searched.",
        "The entire source segment of each matching translation unit.",
        "The target-language equivalent of the search string, regardless of where you searched."
      ]
    },
    "es": {
      "prompt": "¿Qué cadena se resalta en la ventana Concordancia?",
      "options": [
        "La cadena buscada, en el idioma de origen o en el de destino, según el segmento en el que hayas hecho la búsqueda.",
        "Solo la cadena buscada en el idioma de origen, independientemente de dónde hayas hecho la búsqueda.",
        "El segmento de origen completo de cada unidad de traducción encontrada.",
        "El equivalente de la cadena buscada en el idioma de destino, independientemente de dónde hayas hecho la búsqueda."
      ]
    }
  },
  {
    "id": "4-4",
    "correct": 3,
    "en": {
      "prompt": "What information does the rightmost column in the Editor view of Trados Studio contain?",
      "options": [
        "The segment ID.",
        "The segment status.",
        "The translation memory match value.",
        "The document structure information."
      ]
    },
    "es": {
      "prompt": "¿Qué información contiene la columna situada más a la derecha en la vista Editor de Trados Studio?",
      "options": [
        "El identificador del segmento.",
        "El estado del segmento.",
        "El valor de coincidencia de la memoria de traducción.",
        "La estructura del documento."
      ]
    }
  },
  {
    "id": "4-5",
    "correct": 1,
    "en": {
      "prompt": "Which functions are available when you click the New Project button?",
      "options": [
        "New Local Project and Open Project Package.",
        "New Local Project and New Cloud Project.",
        "New Cloud Project and Open Cloud Project.",
        "New Project Template and Open Project."
      ]
    },
    "es": {
      "prompt": "¿Qué funciones están disponibles al hacer clic en Nuevo proyecto?",
      "options": [
        "Nuevo proyecto local y Abrir paquete de proyecto.",
        "Nuevo proyecto local y Nuevo proyecto en la nube.",
        "Nuevo proyecto en la nube y Abrir proyecto en la nube.",
        "Nueva plantilla de proyecto y Abrir proyecto."
      ]
    }
  },
  {
    "id": "4-6",
    "correct": 2,
    "en": {
      "prompt": "Why would the match value become transparent?",
      "options": [
        "The current segment has been locked.",
        "The translation memory has been switched to read-only mode.",
        "The translator has edited the target segment retrieved from the TM.",
        "Studio has found more than one match with the same score."
      ]
    },
    "es": {
      "prompt": "¿Por qué puede aparecer atenuado el valor de coincidencia?",
      "options": [
        "El segmento actual está bloqueado.",
        "La memoria de traducción se ha puesto en modo de solo lectura.",
        "El traductor ha editado el segmento de destino recuperado de la memoria de traducción.",
        "Studio ha encontrado varias coincidencias con la misma puntuación."
      ]
    }
  },
  {
    "id": "4-7",
    "correct": 0,
    "en": {
      "prompt": "To which document formats can you apply the Allow Source Editing option?",
      "options": [
        "To all document formats supported by Trados Studio.",
        "Only to Microsoft Word documents.",
        "Only to plain-text and XML documents.",
        "Only to bilingual file formats such as SDLXLIFF."
      ]
    },
    "es": {
      "prompt": "¿A qué formatos de documento se puede aplicar la opción Permitir la edición del texto de origen?",
      "options": [
        "A todos los formatos compatibles con Trados Studio.",
        "Solo a documentos de Microsoft Word.",
        "Solo a documentos de texto sin formato y XML.",
        "Solo a formatos bilingües como SDLXLIFF."
      ]
    }
  },
  {
    "id": "4-8",
    "correct": 3,
    "en": {
      "prompt": "When would you use the Sign In button?",
      "options": [
        "When you want to open a local project package.",
        "When you want to connect to a local translation memory.",
        "When you want to switch the active target language.",
        "When you want to sign in to the cloud from Trados Studio."
      ]
    },
    "es": {
      "prompt": "¿Cuándo usarías el botón Iniciar sesión?",
      "options": [
        "Cuando quieras abrir un paquete de proyecto local.",
        "Cuando quieras conectarte a una memoria de traducción local.",
        "Cuando quieras cambiar el idioma de destino activo.",
        "Cuando quieras iniciar sesión en la nube desde Trados Studio."
      ]
    }
  },
  {
    "id": "4-9",
    "correct": 1,
    "en": {
      "prompt": "What is the difference between translating single files and using projects?",
      "options": [
        "You can add files and target languages in single-file mode only.",
        "A project can contain multiple files and target languages, and you can add files after creating it.",
        "A project can contain multiple target languages, but it is limited to one file.",
        "A project can contain multiple files, but you must include all of them when you create it."
      ]
    },
    "es": {
      "prompt": "¿Qué diferencia hay entre traducir archivos individuales y trabajar con proyectos?",
      "options": [
        "Solo en el modo de archivo individual se pueden añadir archivos e idiomas de destino.",
        "Un proyecto puede contener varios archivos e idiomas de destino y permite añadir archivos después de crearlo.",
        "Un proyecto puede contener varios idiomas de destino, pero se limita a un archivo.",
        "Un proyecto puede contener varios archivos, pero debes incluirlos todos al crearlo."
      ]
    }
  },
  {
    "id": "4-10",
    "correct": 0,
    "en": {
      "prompt": "What happens if you do not have a valid Trados Studio license?",
      "options": [
        "You can no longer use the application after the 30-day trial period.",
        "The Editor stays available after the trial, but translation memories are disabled.",
        "Studio switches to a permanent read-only mode after the trial.",
        "Studio automatically extends the trial when you create a new project."
      ]
    },
    "es": {
      "prompt": "¿Qué ocurre si no tienes una licencia válida de Trados Studio?",
      "options": [
        "Dejas de poder usar la aplicación tras el período de prueba de 30 días.",
        "El Editor sigue disponible después de la prueba, pero las memorias de traducción se desactivan.",
        "Studio pasa a un modo permanente de solo lectura al terminar la prueba.",
        "Studio amplía automáticamente el período de prueba cuando creas un proyecto."
      ]
    }
  },
  {
    "id": "4-11",
    "correct": 2,
    "en": {
      "prompt": "In which direction can translations be auto-propagated?",
      "options": [
        "Only to segments above the currently active segment.",
        "To segments above and below the currently active segment.",
        "Only to segments below the currently active segment.",
        "Only to the immediately preceding segment."
      ]
    },
    "es": {
      "prompt": "¿En qué dirección se pueden autopropagar las traducciones?",
      "options": [
        "Solo hacia los segmentos anteriores al segmento activo.",
        "Hacia los segmentos anteriores y posteriores al segmento activo.",
        "Solo hacia los segmentos posteriores al segmento activo.",
        "Solo hacia el segmento inmediatamente anterior."
      ]
    }
  },
  {
    "id": "4-12",
    "correct": 3,
    "en": {
      "prompt": "Where do you find the Add as New Translation function?",
      "options": [
        "On the Review tab, under the Verify button.",
        "On the Home tab, under the Copy Source to Target button.",
        "On the View tab, in the Translation Results group.",
        "On the Home tab, below the Confirm button."
      ]
    },
    "es": {
      "prompt": "¿Dónde está la función Añadir como nueva traducción?",
      "options": [
        "En la pestaña Revisar, bajo el botón Verificar.",
        "En la pestaña Inicio, bajo el botón Copiar origen en destino.",
        "En la pestaña Vista, en el grupo Resultados de traducción.",
        "En la pestaña Inicio, bajo el botón Confirmar."
      ]
    }
  },
  {
    "id": "4-13",
    "correct": 0,
    "en": {
      "prompt": "When would you use the Explore Containing Folder function?",
      "options": [
        "When you want to see where the project files are stored.",
        "When you want to change the project’s target languages.",
        "When you want to add a folder of source files to a project.",
        "When you want to change where Studio saves future projects."
      ]
    },
    "es": {
      "prompt": "¿Cuándo usarías la función Explorar carpeta contenedora?",
      "options": [
        "Cuando quieras ver dónde están guardados los archivos del proyecto.",
        "Cuando quieras cambiar los idiomas de destino del proyecto.",
        "Cuando quieras añadir una carpeta con archivos de origen a un proyecto.",
        "Cuando quieras cambiar dónde guarda Studio los proyectos futuros."
      ]
    }
  },
  {
    "id": "4-14",
    "correct": 1,
    "en": {
      "prompt": "What does the Add as New Translation function do?",
      "options": [
        "It replaces all translations for the same source segment with the current translation.",
        "It lets you store two or more translations for the same source segment in the TM.",
        "It saves the translation in the project file only.",
        "It adds the source and target texts to the termbase as a term pair."
      ]
    },
    "es": {
      "prompt": "¿Qué hace la función Añadir como nueva traducción?",
      "options": [
        "Sustituye por la traducción actual todas las traducciones del mismo segmento de origen.",
        "Permite guardar en la memoria de traducción dos o más traducciones para el mismo segmento de origen.",
        "Guarda la traducción únicamente en el archivo del proyecto.",
        "Añade los textos de origen y de destino a la base terminológica como par de términos."
      ]
    }
  },
  {
    "id": "4-15",
    "correct": 2,
    "en": {
      "prompt": "What is the name of the feature that allows Trados Studio to edit fuzzy matches automatically?",
      "options": [
        "Auto-propagation.",
        "Context matching.",
        "Fuzzy Match Repair.",
        "Concordance search."
      ]
    },
    "es": {
      "prompt": "¿Cómo se llama la función que permite a Trados Studio modificar automáticamente las coincidencias parciales?",
      "options": [
        "Autopropagación.",
        "Coincidencia de contexto.",
        "Reparación de coincidencias parciales.",
        "Búsqueda de concordancias."
      ]
    }
  },
  {
    "id": "5-2",
    "correct": 2,
    "en": {
      "prompt": "When you run the project creation, what happens by default during pre-translation if you have selected a machine translation provider and a TM for your project?",
      "options": [
        "The pre-translation will only insert TM matches. Unknown segments will be skipped and left empty.",
        "If no TM match is found, the source segment will automatically be copied into the target cell.",
        "All segments for which no TM match is found will be pre-translated with a machine translation suggestion.",
        "All segments will be pre-translated with a machine translation suggestion. Any TM matches (if applicable) will be overwritten during this process."
      ]
    },
    "es": {
      "prompt": "Al crear un proyecto, ¿qué hace por defecto la pretraducción si has seleccionado un proveedor de traducción automática y una memoria de traducción?",
      "options": [
        "Solo inserta coincidencias de la memoria de traducción. Los segmentos sin coincidencia se omiten y quedan vacíos.",
        "Si no encuentra ninguna coincidencia en la memoria, copia automáticamente el segmento de origen en la celda de destino.",
        "Pretraduce con una propuesta de traducción automática todos los segmentos sin coincidencia en la memoria.",
        "Pretraduce todos los segmentos con una propuesta de traducción automática y sobrescribe las coincidencias de la memoria que hubiera."
      ]
    }
  },
  {
    "id": "5-3",
    "correct": 2,
    "en": {
      "prompt": "Suppose that you have edited a machine translation suggestion and confirmed the segment. What happens if the same segment comes up later in another project?",
      "options": [
        "Edited machine translation suggestions are never stored in the TM. A TM can only store human translations. Therefore, you will have to re-apply the same edits to the machine translation suggestion if the same segment comes up in another project.",
        "The edited translation will be stored in the cloud-based machine translation provider. The MT provider will then suggest an exact match, which no longer needs to be edited.",
        "The edited translation will be stored in the TM and suggested as a TM match the next time the same segment comes up again.",
        "The edited translation will be stored in the TM. If the same segment comes up in another project, the original machine translation hit will be suggested, which you can then replace with the exact match from the TM."
      ]
    },
    "es": {
      "prompt": "Has editado una propuesta de traducción automática y has confirmado el segmento. ¿Qué ocurre si el mismo segmento aparece después en otro proyecto?",
      "options": [
        "Las propuestas de traducción automática editadas nunca se guardan en la memoria, que solo admite traducciones humanas. Tendrás que editar de nuevo la propuesta si el segmento aparece en otro proyecto.",
        "La traducción editada se guarda en el proveedor de traducción automática en la nube, que propondrá una coincidencia exacta que ya no hará falta editar.",
        "La traducción editada se guarda en la memoria de traducción y se propone como coincidencia de la memoria cuando vuelve a aparecer el segmento.",
        "La traducción editada se guarda en la memoria. Si el segmento aparece en otro proyecto, se propone la traducción automática original, que puedes sustituir por la coincidencia exacta de la memoria."
      ]
    }
  },
  {
    "id": "5-4",
    "correct": 1,
    "en": {
      "prompt": "What does NMT stand for?",
      "options": [
        "Neural Memory Translation",
        "Neural Machine Translation",
        "Network Machine Translation",
        "N-gram Machine Translation"
      ]
    },
    "es": {
      "prompt": "¿Qué significan las siglas NMT?",
      "options": [
        "Neural Memory Translation (traducción neuronal basada en memoria)",
        "Neural Machine Translation (traducción automática neuronal)",
        "Network Machine Translation (traducción automática en red)",
        "N-gram Machine Translation (traducción automática basada en n-gramas)"
      ]
    }
  },
  {
    "id": "5-5",
    "correct": 0,
    "en": {
      "prompt": "What is the status of a segment that has been pre-translated using an NMT provider?",
      "options": [
        "Draft",
        "Not Translated",
        "Translated",
        "Translation Approved"
      ]
    },
    "es": {
      "prompt": "¿Cuál es el estado de un segmento pretraducido con un proveedor de traducción automática neuronal?",
      "options": [
        "Borrador",
        "Sin traducir",
        "Traducido",
        "Traducción aprobada"
      ]
    }
  },
  {
    "id": "5-6",
    "correct": 3,
    "en": {
      "prompt": "Which keyboard shortcuts can be used to toggle between a machine translation match and a TM match?",
      "options": [
        "Alt+1, Alt+2, Alt+3, etc.",
        "Shift+1, Shift+2, Shift+3, etc.",
        "Ctrl+Shift+1, Ctrl+Shift+2, Ctrl+Shift+3, etc.",
        "Ctrl+1, Ctrl+2, Ctrl+3, etc."
      ]
    },
    "es": {
      "prompt": "¿Qué atajos de teclado permiten alternar entre una propuesta de traducción automática y una coincidencia de la memoria de traducción?",
      "options": [
        "Alt+1, Alt+2, Alt+3, etc.",
        "Mayús+1, Mayús+2, Mayús+3, etc.",
        "Ctrl+Mayús+1, Ctrl+Mayús+2, Ctrl+Mayús+3, etc.",
        "Ctrl+1, Ctrl+2, Ctrl+3, etc."
      ]
    }
  },
  {
    "id": "5-8",
    "correct": 2,
    "en": {
      "prompt": "How can you configure options such as ‘Enable LookAhead’ or ‘Apply automated translation when no TM match is found’?",
      "options": [
        "Go to ‘File > Options’, then select ‘Editor > AutoSuggest’.",
        "Go to ‘File > Options’, then select ‘Editor > Languages’.",
        "Go to ‘File > Options’, then select ‘Editor > Automation’.",
        "Go to ‘File > Options’, then select ‘Editor > Verification’."
      ]
    },
    "es": {
      "prompt": "¿Cómo se configuran opciones como Activar LookAhead o Aplicar traducción automática si no se encuentra ninguna coincidencia en la memoria?",
      "options": [
        "Ve a Archivo → Opciones y selecciona Editor → AutoSuggest.",
        "Ve a Archivo → Opciones y selecciona Editor → Idiomas.",
        "Ve a Archivo → Opciones y selecciona Editor → Automatización.",
        "Ve a Archivo → Opciones y selecciona Editor → Verificación."
      ]
    }
  },
  {
    "id": "5-9",
    "correct": 0,
    "en": {
      "prompt": "Imagine that you have imported the alignment result into your TM. You are now using the TM to translate a new document. You encounter a segment that is identical to one of the aligned source segments. However, Studio only gives you a 99% match. Why is this?",
      "options": [
        "Because Studio by default applies an alignment penalty of 1% to encourage you to double-check the suggested translation. Once you confirm the segment in Studio, it will be suggested as an exact match in the future.",
        "Because Studio applies a 1% penalty whenever an identical source segment appears in another document, even after you confirm it.",
        "Because Studio caps matches at 99% whenever the TM is set to read-only, even for identical source segments.",
        "Because Studio applies a 1% penalty to all segments from a secondary TM, regardless of how its translation units were created."
      ]
    },
    "es": {
      "prompt": "Has importado el resultado de una alineación a tu memoria de traducción. Al traducir un documento nuevo, encuentras un segmento idéntico a uno de los segmentos de origen alineados. ¿Por qué Studio solo indica una coincidencia del 99 %?",
      "options": [
        "Porque Studio aplica por defecto una penalización de alineación del 1 % para que revises la traducción propuesta. Una vez confirmado el segmento, se propondrá como coincidencia exacta en el futuro.",
        "Porque Studio aplica una penalización del 1 % cada vez que aparece un segmento de origen idéntico en otro documento, aunque ya lo hayas confirmado.",
        "Porque Studio limita las coincidencias al 99 % si la memoria es de solo lectura, incluso cuando los segmentos de origen son idénticos.",
        "Porque Studio aplica una penalización del 1 % a todos los segmentos de una memoria secundaria, independientemente de cómo se crearan sus unidades de traducción."
      ]
    }
  },
  {
    "id": "5-10",
    "correct": 3,
    "en": {
      "prompt": "What happens when you select ‘Advanced Import’ (rather than ‘Quick Import’) when importing the alignment result into a TM?",
      "options": [
        "You can change the TM’s source and target languages during import to match the alignment files.",
        "You can import only confirmed segment pairs, and Studio automatically discards all metadata values.",
        "Studio creates a separate TM for each pair of aligned files and imports each result into its own TM.",
        "You can specify, for example, whether to add metadata values to the translation units that will be imported. You can also configure other options, such as whether to import the alignment result as plain text."
      ]
    },
    "es": {
      "prompt": "¿Qué ocurre si eliges Importación avanzada en lugar de Importación rápida al importar el resultado de una alineación a una memoria de traducción?",
      "options": [
        "Puedes cambiar durante la importación los idiomas de la memoria para ajustarlos a los archivos alineados.",
        "Solo puedes importar pares de segmentos confirmados y Studio descarta automáticamente todos los valores de metadatos.",
        "Studio crea una memoria distinta para cada par de archivos alineados e importa cada resultado a su propia memoria.",
        "Puedes indicar, por ejemplo, si quieres añadir valores de metadatos a las unidades que vas a importar. También puedes configurar otras opciones, como importar el resultado de la alineación como texto sin formato."
      ]
    }
  },
  {
    "id": "5-11",
    "correct": 1,
    "en": {
      "prompt": "Suppose that you have added a machine translation (MT) provider and a TM to your project. What happens when a match for a segment is found in the TM?",
      "options": [
        "By default, the TM match will be shown, and the machine translation provider will not be used. However, this applies only to exact and context matches. If a fuzzy match is found, Studio will still look up segments in the machine translation provider.",
        "The TM match will be shown, and the machine translation provider will not be used unless you activate the option ‘Look up segments in MT even if a TM match has been found’ in the project settings.",
        "The TM will be searched first. If a fuzzy or exact match is found, you will be prompted as to whether you still want to look up segments through the machine translation provider.",
        "The machine translation match will be shown first, as it is usually better than an exact or fuzzy match from the TM."
      ]
    },
    "es": {
      "prompt": "Has añadido a tu proyecto un proveedor de traducción automática y una memoria de traducción. ¿Qué ocurre si se encuentra una coincidencia para un segmento en la memoria?",
      "options": [
        "De forma predeterminada se muestra la coincidencia de la memoria y no se consulta al proveedor de traducción automática. Esto solo se aplica a coincidencias exactas y de contexto. Si la coincidencia es parcial, Studio también consulta al proveedor.",
        "Se muestra la coincidencia de la memoria y no se consulta al proveedor, salvo si activas en la configuración del proyecto la opción de buscar segmentos en traducción automática aunque se haya encontrado una coincidencia en la memoria.",
        "Primero se busca en la memoria. Si se encuentra una coincidencia exacta o parcial, se te pregunta si quieres consultar también al proveedor de traducción automática.",
        "Se muestra primero la propuesta de traducción automática, porque suele ser mejor que una coincidencia exacta o parcial de la memoria."
      ]
    }
  },
  {
    "id": "6-1",
    "correct": 2,
    "en": {
      "prompt": "When is a fuzzy match shown?",
      "options": [
        "When the target segment contains an unpaired formatting tag.",
        "When the termbase finds a synonym for a source term.",
        "When a source segment from the TM is similar to the segment currently being translated in the Editor.",
        "When a machine translation provider returns more than one suggestion."
      ]
    },
    "es": {
      "prompt": "¿Cuándo se muestra una coincidencia parcial?",
      "options": [
        "Cuando el segmento de destino contiene una etiqueta de formato sin su pareja.",
        "Cuando la base terminológica encuentra un sinónimo de un término de origen.",
        "Cuando un segmento de origen de la memoria de traducción es similar al que se está traduciendo en el Editor.",
        "Cuando un proveedor de traducción automática devuelve más de una propuesta."
      ]
    }
  },
  {
    "id": "6-2",
    "correct": 0,
    "en": {
      "prompt": "When is a ghost tag shown?",
      "options": [
        "When the user attempts to delete either the opening or the closing tag of a tag pair.",
        "When the user switches the Editor to No Tag Text display.",
        "When the user inserts a standalone placeholder tag into the target segment.",
        "When the user copies an intact tag pair from the source segment."
      ]
    },
    "es": {
      "prompt": "¿Cuándo aparece una etiqueta fantasma?",
      "options": [
        "Cuando el usuario intenta eliminar la etiqueta de apertura o la de cierre de un par.",
        "Cuando cambia el modo de visualización del Editor a Sin texto de etiquetas.",
        "Cuando inserta en el segmento de destino una etiqueta de marcador independiente.",
        "Cuando copia un par de etiquetas intacto del segmento de origen."
      ]
    }
  },
  {
    "id": "6-3",
    "correct": 3,
    "en": {
      "prompt": "What is a placeable?",
      "options": [
        "A TM entry reserved for reuse in a specific project.",
        "A comment anchored to selected text in a segment.",
        "A target segment automatically locked after confirmation.",
        "An element that can be placed into the target segment, such as a number."
      ]
    },
    "es": {
      "prompt": "¿Qué es un elemento insertable?",
      "options": [
        "Una entrada de la memoria de traducción reservada para reutilizarse en un proyecto concreto.",
        "Un comentario vinculado al texto seleccionado en un segmento.",
        "Un segmento de destino que se bloquea automáticamente tras confirmarlo.",
        "Un elemento que puede insertarse en el segmento de destino, como un número."
      ]
    }
  },
  {
    "id": "6-5",
    "correct": 2,
    "en": {
      "prompt": "What does a return package contain?",
      "options": [
        "Only the translated files in their native formats.",
        "The full project TM and termbase with no bilingual documents.",
        "The translated bilingual SDLXLIFF documents.",
        "Only the original source files and the analysis report."
      ]
    },
    "es": {
      "prompt": "¿Qué contiene un paquete de retorno?",
      "options": [
        "Solo los archivos traducidos en sus formatos originales.",
        "La memoria de traducción y la base terminológica completas del proyecto, sin documentos bilingües.",
        "Los documentos bilingües SDLXLIFF traducidos.",
        "Solo los archivos de origen y el informe de análisis."
      ]
    }
  },
  {
    "id": "6-6",
    "correct": 0,
    "en": {
      "prompt": "Which file extensions can a termbase have?",
      "options": [
        "SDLTB or MDB.",
        "SDLTM or TMX.",
        "SDLXLIFF or XLIFF.",
        "SDLPPX or SDLRPX."
      ]
    },
    "es": {
      "prompt": "¿Qué extensiones de archivo puede tener una base terminológica?",
      "options": [
        "SDLTB o MDB.",
        "SDLTM o TMX.",
        "SDLXLIFF o XLIFF.",
        "SDLPPX o SDLRPX."
      ]
    }
  },
  {
    "id": "6-8",
    "correct": 1,
    "en": {
      "prompt": "What happens in Trados Studio 2019 when you select a termbase file, and how does this differ from the previous version?",
      "options": [
        "Both versions display a message asking whether to make the termbase read-only.",
        "No message is displayed in Studio 2019. A message box appeared in the previous version.",
        "Studio 2019 displays a message asking you to update the termbase, while the previous version displays no message.",
        "Both versions display a message asking you to select the termbase language pair."
      ]
    },
    "es": {
      "prompt": "¿Qué pasa en Trados Studio 2019 cuando seleccionas un archivo de base terminológica y en qué se diferencia de la versión anterior?",
      "options": [
        "Las dos versiones muestran un mensaje que pregunta si quieres configurar la base como de solo lectura.",
        "Studio 2019 no muestra ningún mensaje. En la versión anterior aparecía un cuadro de mensaje.",
        "Studio 2019 muestra un mensaje que pide actualizar la base terminológica, mientras que la versión anterior no muestra ninguno.",
        "Las dos versiones muestran un mensaje que pide elegir el par de idiomas de la base."
      ]
    }
  },
  {
    "id": "6-9",
    "correct": 2,
    "en": {
      "prompt": "What information does an Analyse Files report show?",
      "options": [
        "The number of verification errors grouped by severity and file.",
        "The translator’s active editing time and number of saved revisions.",
        "The number of segments, words, and characters for one or more documents, and the TM leverage.",
        "The number of terms added to the termbase by each project member."
      ]
    },
    "es": {
      "prompt": "¿Qué información muestra un informe de Analizar archivos?",
      "options": [
        "El número de errores de verificación, agrupados por gravedad y archivo.",
        "El tiempo de edición activa del traductor y el número de revisiones guardadas.",
        "El número de segmentos, palabras y caracteres de uno o más documentos y el aprovechamiento de la memoria de traducción.",
        "El número de términos añadidos a la base terminológica por cada miembro del proyecto."
      ]
    }
  },
  {
    "id": "6-12",
    "correct": 1,
    "en": {
      "prompt": "Can you customize the text size in the Editor?",
      "options": [
        "Yes. Go to File > Options > Editor > Automation.",
        "Yes. Go to File > Options > Editor > Font Adaptation.",
        "Yes. Go to Project Settings > Language Pairs > Translation Memory and Automated Translation.",
        "No. The Editor text size is fixed for all documents."
      ]
    },
    "es": {
      "prompt": "¿Puedes personalizar el tamaño del texto en el Editor?",
      "options": [
        "Sí. Ve a Archivo → Opciones → Editor → Automatización.",
        "Sí. Ve a Archivo → Opciones → Editor → Adaptación de fuentes.",
        "Sí. Ve a Configuración del proyecto → Pares de idiomas → Memoria de traducción y traducción automática.",
        "No. El tamaño del texto del Editor es fijo para todos los documentos."
      ]
    }
  },
  {
    "id": "6-13",
    "correct": 2,
    "en": {
      "prompt": "Can you open a DOCX file in SDL Trados Studio while it is open in Microsoft Word?",
      "options": [
        "Yes. Studio prompts you to extract the document as plain text first.",
        "Yes. Studio asks you to convert the open DOCX file to RTF before loading it.",
        "No. The file cannot be opened in SDL Trados Studio while it is open in another application.",
        "Only if you first disable tag verification in Studio."
      ]
    },
    "es": {
      "prompt": "¿Puedes abrir un DOCX en SDL Trados Studio mientras está abierto en Microsoft Word?",
      "options": [
        "Sí. Studio te pide que extraigas primero el documento como texto sin formato.",
        "Sí. Studio te pide que conviertas el archivo DOCX abierto a RTF antes de cargarlo.",
        "No. El archivo no se puede abrir en SDL Trados Studio mientras esté abierto en otra aplicación.",
        "Solo si antes desactivas la verificación de etiquetas en Studio."
      ]
    }
  },
  {
    "id": "6-14",
    "correct": 0,
    "en": {
      "prompt": "How do you delete comments?",
      "options": [
        "Click the Delete button in the Comments pane.",
        "Clear the display filter in the Editor.",
        "Change the segment status to Draft.",
        "Run the Analyse Files batch task."
      ]
    },
    "es": {
      "prompt": "¿Cómo se eliminan los comentarios?",
      "options": [
        "Haz clic en Eliminar en el panel Comentarios.",
        "Quita el filtro de visualización en el Editor.",
        "Cambia el estado del segmento a Borrador.",
        "Ejecuta la tarea por lotes Analizar archivos."
      ]
    }
  },
  {
    "id": "6-15",
    "correct": 3,
    "en": {
      "prompt": "What can comments not be applied to?",
      "options": [
        "Selected text within a segment.",
        "An individual segment.",
        "The entire document.",
        "A selection of segments."
      ]
    },
    "es": {
      "prompt": "¿A qué no se pueden aplicar los comentarios?",
      "options": [
        "A texto seleccionado dentro de un segmento.",
        "A un segmento individual.",
        "A todo el documento.",
        "A una selección de segmentos."
      ]
    }
  },
  {
    "id": "6-17",
    "correct": 2,
    "en": {
      "prompt": "What can you do during the initial startup of Trados Studio?",
      "options": [
        "Import an alignment result and choose a TM penalty.",
        "Configure the analysis settings for each existing project.",
        "Select a user profile and choose to load a sample project.",
        "Edit the language fields in an existing termbase."
      ]
    },
    "es": {
      "prompt": "¿Qué puedes hacer la primera vez que inicias Trados Studio?",
      "options": [
        "Importar un resultado de alineación y elegir una penalización de memoria de traducción.",
        "Configurar las opciones de análisis para cada proyecto existente.",
        "Seleccionar un perfil de usuario y decidir si quieres cargar un proyecto de ejemplo.",
        "Editar los campos de idioma de una base terminológica existente."
      ]
    }
  },
  {
    "id": "6-18",
    "correct": 0,
    "en": {
      "prompt": "What does the navigation tree show for a Microsoft Word document?",
      "options": [
        "A document tree with links to headings, subheadings, tables, and other structural elements.",
        "An outline of only the segments with fuzzy TM matches.",
        "A list of comments grouped by author and date.",
        "A list of project files organized by target language."
      ]
    },
    "es": {
      "prompt": "¿Qué muestra el árbol de navegación para un documento de Microsoft Word?",
      "options": [
        "Un árbol del documento con enlaces a títulos, subtítulos, tablas y otros elementos estructurales.",
        "Un esquema que solo contiene los segmentos con coincidencias parciales de la memoria.",
        "Una lista de comentarios agrupados por autor y fecha.",
        "Una lista de archivos del proyecto organizada por idioma de destino."
      ]
    }
  },
  {
    "id": "6-19",
    "correct": 3,
    "en": {
      "prompt": "Which document formats support the real-time preview feature?",
      "options": [
        "Adobe InDesign, Word, Excel, XLIFF, and XML.",
        "Word, PowerPoint, PDF, HTML, and SDLTM.",
        "Excel, HTML, XML, TMX, and SDLTB.",
        "Word, PowerPoint, Excel, HTML, and XML."
      ]
    },
    "es": {
      "prompt": "¿Qué formatos admiten la vista previa en tiempo real?",
      "options": [
        "Adobe InDesign, Word, Excel, XLIFF y XML.",
        "Word, PowerPoint, PDF, HTML y SDLTM.",
        "Excel, HTML, XML, TMX y SDLTB.",
        "Word, PowerPoint, Excel, HTML y XML."
      ]
    }
  },
  {
    "id": "6-20",
    "correct": 1,
    "en": {
      "prompt": "For which document format is real-time preview unavailable?",
      "options": [
        "Microsoft Word.",
        "Adobe InDesign.",
        "Microsoft PowerPoint.",
        "Microsoft Excel."
      ]
    },
    "es": {
      "prompt": "¿Para qué formato no está disponible la vista previa en tiempo real?",
      "options": [
        "Microsoft Word.",
        "Adobe InDesign.",
        "Microsoft PowerPoint.",
        "Microsoft Excel."
      ]
    }
  },
  {
    "id": "6-22",
    "correct": 0,
    "en": {
      "prompt": "How can you generate a file analysis report?",
      "options": [
        "Right-click a file and select Batch Tasks > Analyse Files from the context menu.",
        "Right-click a file and select Batch Tasks > Verify Files.",
        "Right-click a file and select Batch Tasks > Generate Target Translations.",
        "Open the file in the Editor and select Review > Verify."
      ]
    },
    "es": {
      "prompt": "¿Cómo se genera un informe de análisis de archivos?",
      "options": [
        "Haz clic con el botón derecho en un archivo y selecciona Tareas por lotes → Analizar archivos en el menú contextual.",
        "Haz clic con el botón derecho en un archivo y selecciona Tareas por lotes → Verificar archivos.",
        "Haz clic con el botón derecho en un archivo y selecciona Tareas por lotes → Generar traducciones de destino.",
        "Abre el archivo en el Editor y selecciona Revisar → Verificar."
      ]
    }
  },
  {
    "id": "6-23",
    "correct": 1,
    "en": {
      "prompt": "How do you create termbase entries on the fly from SDL Trados Studio?",
      "options": [
        "Highlight both terms and select Add as New Translation from the Confirm menu.",
        "Highlight a source term and a target term in the Editor, right-click, and select Add New Term. Then click Save This Entry.",
        "Select the source term and run a concordance search to create a termbase entry.",
        "Confirm the segment and run Update Main Translation Memories."
      ]
    },
    "es": {
      "prompt": "¿Cómo se crean entradas terminológicas sobre la marcha desde SDL Trados Studio?",
      "options": [
        "Resalta los dos términos y selecciona Añadir como nueva traducción en el menú Confirmar.",
        "Selecciona un término de origen y otro de destino en el Editor, haz clic con el botón derecho, selecciona Añadir término nuevo y luego Guardar esta entrada.",
        "Selecciona un término de origen y ejecuta una búsqueda de concordancias para crear una entrada terminológica.",
        "Confirma el segmento y ejecuta Actualizar memorias de traducción principales."
      ]
    }
  },
  {
    "id": "6-24",
    "correct": 2,
    "en": {
      "prompt": "How do you generate a translation in its native format from an SDLXLIFF file?",
      "options": [
        "Select File > Save As to save a copy of the bilingual document.",
        "Select File > Export for External Review.",
        "Select File > Save Target As.",
        "Run the Update Main Translation Memories batch task."
      ]
    },
    "es": {
      "prompt": "¿Cómo se genera una traducción en su formato original a partir de un archivo SDLXLIFF?",
      "options": [
        "Selecciona Archivo → Guardar como para guardar una copia del documento bilingüe.",
        "Selecciona Archivo → Exportar para revisión externa.",
        "Selecciona Archivo → Guardar destino como.",
        "Ejecuta la tarea por lotes Actualizar memorias de traducción principales."
      ]
    }
  },
  {
    "id": "6-25",
    "correct": 0,
    "en": {
      "prompt": "How do you import an Excel list of terms into MultiTerm?",
      "options": [
        "Convert the Excel list using MultiTerm Convert, then import the resulting XML file into a termbase.",
        "Add the workbook directly as a termbase in Trados Studio.",
        "Convert the workbook to TMX and add it as a translation memory.",
        "Run the Analyse Files batch task on the workbook and import the report."
      ]
    },
    "es": {
      "prompt": "¿Cómo se importa una lista de términos de Excel a MultiTerm?",
      "options": [
        "Convierte la lista con MultiTerm Convert e importa el XML resultante a una base terminológica.",
        "Añade el libro directamente como base terminológica en Trados Studio.",
        "Convierte el libro a TMX e impórtalo como memoria de traducción.",
        "Ejecuta la tarea Analizar archivos sobre el libro e importa el informe."
      ]
    }
  },
  {
    "id": "6-26",
    "correct": 3,
    "en": {
      "prompt": "How do you select a termbase from the TM and document settings window?",
      "options": [
        "Select Advanced > All Language Pairs > Translation Memory and Automated Translation > Add.",
        "Select Advanced > All Language Pairs > Batch Processing > Pre-translate Files.",
        "Select File > Options > Editor > Font Adaptation.",
        "Select Advanced > All Language Pairs > Termbases > Add."
      ]
    },
    "es": {
      "prompt": "¿Cómo se selecciona una base terminológica desde la ventana de configuración de la memoria de traducción y del documento?",
      "options": [
        "Selecciona Avanzado → Todos los pares de idiomas → Memoria de traducción y traducción automática → Añadir.",
        "Selecciona Avanzado → Todos los pares de idiomas → Procesamiento por lotes → Pretraducir archivos.",
        "Selecciona Archivo → Opciones → Editor → Adaptación de fuentes.",
        "Selecciona Avanzado → Todos los pares de idiomas → Bases terminológicas → Añadir."
      ]
    }
  },
  {
    "id": "6-27",
    "correct": 1,
    "en": {
      "prompt": "How many tag display options are available in the Editor of SDL Trados Studio?",
      "options": [
        "2",
        "4",
        "3",
        "5"
      ]
    },
    "es": {
      "prompt": "¿Cuántas opciones de visualización de etiquetas hay en el Editor de SDL Trados Studio?",
      "options": [
        "2",
        "4",
        "3",
        "5"
      ]
    }
  },
  {
    "id": "7-10",
    "correct": 3,
    "en": {
      "prompt": "When is interactive tag verification triggered by default?",
      "options": [
        "When you switch to the next file in the Files view.",
        "When you show full tag text in the Editor.",
        "When you change the display filter.",
        "When you confirm a segment."
      ]
    },
    "es": {
      "prompt": "¿Cuándo se activa de forma predeterminada la verificación interactiva de etiquetas?",
      "options": [
        "Cuando pasas al siguiente archivo en la vista Archivos.",
        "Cuando muestras el texto completo de las etiquetas en el Editor.",
        "Cuando cambias el filtro de visualización.",
        "Cuando confirmas un segmento."
      ]
    }
  },
  {
    "id": "7-13",
    "correct": 3,
    "en": {
      "prompt": "What does CAT stand for?",
      "options": [
        "Computer-Aided Transcription.",
        "Computer-Assisted Terminology.",
        "Content Adaptation Technology.",
        "Computer-Aided Translation."
      ]
    },
    "es": {
      "prompt": "¿Qué significan las siglas CAT?",
      "options": [
        "Computer-Aided Transcription (transcripción asistida por ordenador).",
        "Computer-Assisted Terminology (terminología asistida por ordenador).",
        "Content Adaptation Technology (tecnología de adaptación de contenidos).",
        "Computer-Aided Translation (traducción asistida por ordenador)."
      ]
    }
  },
  {
    "id": "7-17",
    "correct": 1,
    "en": {
      "prompt": "What does Display Filtering let you do?",
      "options": [
        "Exclude comments from the final target document.",
        "Display only certain segments in a document, such as segments with comments or repeated segments.",
        "Remove repeated segments from the project files.",
        "Filter out documents based on their file format in the Files view."
      ]
    },
    "es": {
      "prompt": "¿Qué permite hacer el filtro de visualización?",
      "options": [
        "Excluir comentarios del documento de destino final.",
        "Mostrar solo ciertos segmentos de un documento, como los que tienen comentarios o los que se repiten.",
        "Eliminar los segmentos repetidos de los archivos del proyecto.",
        "Filtrar los documentos por formato de archivo en la vista Archivos."
      ]
    }
  },
  {
    "id": "7-20",
    "correct": 2,
    "en": {
      "prompt": "Which ribbon group lets you insert special characters such as protected spaces and em dashes?",
      "options": [
        "Clipboard.",
        "Segment Actions.",
        "QuickInsert.",
        "Verification."
      ]
    },
    "es": {
      "prompt": "¿En qué grupo de la cinta puedes insertar caracteres especiales, como espacios de no separación y rayas?",
      "options": [
        "Portapapeles.",
        "Acciones de segmento.",
        "QuickInsert.",
        "Verificación."
      ]
    }
  }
];
