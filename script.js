document.addEventListener('DOMContentLoaded', () => {
    // -------------------------------------------------------------------------
    // DOM Element Definitions
    // -------------------------------------------------------------------------
    const appLoader = document.getElementById('app-loader');
    const imageLoader = document.getElementById('image-loader');
    const themeToggleBtn = document.getElementById('theme-toggle-btn');
    const themeIcon = document.getElementById('theme-icon');
    const fullscreenToggleBtn = document.getElementById('fullscreen-toggle-btn');
    const fullscreenIcon = document.getElementById('fullscreen-icon');

    const uploadBtn = document.getElementById('upload-btn');
    const imageUpload = document.getElementById('image-upload');
    const imageUrlInput = document.getElementById('image-url-input');
    const loadUrlBtn = document.getElementById('load-url-btn');
    const cropBtn = document.getElementById('crop-btn');
    const resizeBtn = document.getElementById('resize-btn');
    const rotateBtn = document.getElementById('rotate-btn');
    const brightnessBtn = document.getElementById('brightness-btn');
    const contrastBtn = document.getElementById('contrast-btn');
    const saturationBtn = document.getElementById('saturation-btn');
    const grayscaleBtn = document.getElementById('grayscale-btn');
    const blurBtn = document.getElementById('blur-btn');
    const exposureBtn = document.getElementById('exposure-btn');
    const hueBtn = document.getElementById('hue-btn');
    const opacityBtn = document.getElementById('opacity-btn');
    const invertBtn = document.getElementById('invert-btn');
    const sepiaBtn = document.getElementById('sepia-btn');
    const undoBtn = document.getElementById('undo-btn');
    const redoBtn = document.getElementById('redo-btn');
    const downloadBtn = document.getElementById('download-btn');
    const aboutBtn = document.getElementById('about-btn');
    const aboutModal = document.getElementById('about-modal');
    const closeAbout = document.getElementById('close-about');

    const brightnessSlider = document.getElementById('brightness-slider');
    const brightnessValue = document.getElementById('brightness-value');
    const contrastSlider = document.getElementById('contrast-slider');
    const contrastValue = document.getElementById('contrast-value');
    const saturationSlider = document.getElementById('saturation-slider');
    const saturationValue = document.getElementById('saturation-value');
    const grayscaleSlider = document.getElementById('grayscale-slider');
    const grayscaleValue = document.getElementById('grayscale-value');
    const blurSlider = document.getElementById('blur-slider');
    const blurValue = document.getElementById('blur-value');
    const exposureSlider = document.getElementById('exposure-slider');
    const exposureValue = document.getElementById('exposure-value');
    const hueSlider = document.getElementById('hue-slider');
    const hueValue = document.getElementById('hue-value');
    const opacitySlider = document.getElementById('opacity-slider');
    const opacityValue = document.getElementById('opacity-value');
    const invertSlider = document.getElementById('invert-slider');
    const invertValue = document.getElementById('invert-value');
    const sepiaSlider = document.getElementById('sepia-slider');
    const sepiaValue = document.getElementById('sepia-value');

    const brightnessControls = document.getElementById('brightness-controls');
    const contrastControls = document.getElementById('contrast-controls');
    const saturationControls = document.getElementById('saturation-controls');
    const grayscaleControls = document.getElementById('grayscale-controls');
    const blurControls = document.getElementById('blur-controls');
    const exposureControls = document.getElementById('exposure-controls');
    const hueControls = document.getElementById('hue-controls');
    const opacityControls = document.getElementById('opacity-controls');
    const invertControls = document.getElementById('invert-controls');
    const sepiaControls = document.getElementById('sepia-controls');

    const rotateControls = document.getElementById('rotate-controls');
    const rotateLeftBtn = document.getElementById('rotate-left-btn');
    const rotateRightBtn = document.getElementById('rotate-right-btn');

    const resizeModal = document.getElementById('resize-modal');
    const resizeWidthInput = document.getElementById('resize-width');
    const resizeHeightInput = document.getElementById('resize-height');
    const resizeAspectRatioCheckbox = document.getElementById('resize-aspect-ratio');
    const cancelResizeBtn = document.getElementById('cancel-resize-btn');
    const applyResizeBtn = document.getElementById('apply-resize-btn');

    const cropControls = document.getElementById('crop-controls');
    const applyCropBtn = document.getElementById('apply-crop-btn');
    const cancelCropBtn = document.getElementById('cancel-crop-btn');
    let cropRect = null;

    const downloadFormatSelect = document.getElementById('download-format');
    const qualityControls = document.getElementById('quality-controls');
    const qualitySlider = document.getElementById('quality-slider');
    const qualityValue = document.getElementById('quality-value');

    const toolButtons = document.querySelectorAll('.tool-btn');

    // -------------------------------------------------------------------------
    // State Variables
    // -------------------------------------------------------------------------
    let history = [];
    let historyIndex = -1;
    let activeTool = null;
    let originalWidth = 0; // For resize aspect ratio
    let originalHeight = 0; // For resize aspect ratio
    let debouncedSaveState; // Will be assigned after saveState is defined

    // -------------------------------------------------------------------------
    // Canvas Initialization
    // -------------------------------------------------------------------------
    const canvas = new fabric.Canvas('canvas', {
        backgroundColor: '#f3f4f6',
        selection: false
    });

    // -------------------------------------------------------------------------
    // Helper Functions
    // -------------------------------------------------------------------------

    function debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => { clearTimeout(timeout); func(...args); };
            clearTimeout(timeout); timeout = setTimeout(later, wait);
        };
    }

    function updateSliderBackground(slider) {
        if (!slider) return;
        try {
            const min = parseFloat(slider.min);
            const max = parseFloat(slider.max);
            const value = parseFloat(slider.value);
            if (isNaN(min) || isNaN(max) || isNaN(value)) return; // Check for valid numbers
            const percentage = ((value - min) / (max - min)) * 100;
            const trackColor = getComputedStyle(document.documentElement).getPropertyValue('--slider-track-color').trim() || '#e5e7eb';
            const progressColor = getComputedStyle(document.documentElement).getPropertyValue('--slider-progress-color').trim() || '#14b8a6';
            slider.style.background = `linear-gradient(to right, ${progressColor} ${percentage}%, ${trackColor} ${percentage}%)`;
        } catch (e) {
            console.error("Error updating slider background:", e);
        }
    }

    // Corrected Filter Application Logic
    function applyOrUpdateFilter(filterClass, options, defaultValue, optionKey, isBinary = false) { // Added isBinary flag
        const image = canvas.getObjects()[0];
        if (!image || !(image instanceof fabric.Image)) return;

        const filterValue = options[optionKey];
        const filterType = filterClass.prototype.type;
        image.filters = image.filters || [];
        image.filters = image.filters.filter(f => f); // Clean null/undefined

        const findType = (filterType === 'ColorMatrix' && options.type) ? options.type : filterType;
        let existingFilterIndex = image.filters.findIndex(f => f.type === findType);
        let existingFilter = existingFilterIndex !== -1 ? image.filters[existingFilterIndex] : null;

        // Determine if the filter should be considered 'default' (i.e., removed)
        let isDefault = false; // Initialize
        if (isBinary) {
            isDefault = filterValue <= 0; // Binary filters are default if value is 0 or less
        } else {
            isDefault = filterValue === defaultValue; // Value filters are default if they match the default value
        }
        // Removed the incorrect isDefaultCheck logic

        if (isDefault) {
            if (existingFilter) {
                image.filters.splice(existingFilterIndex, 1);
            }
        } else {
            if (existingFilter) {
                if (filterType === 'ColorMatrix') {
                    existingFilter.matrix = options.matrix; // Directly update matrix
                } else {
                    existingFilter.setOptions(options);
                }
            } else {
                 const FilterClassConstructor = fabric.Image.filters[filterType];
                 if (FilterClassConstructor) {
                    const newFilter = new FilterClassConstructor(options);
                    if (options.type && filterType === 'ColorMatrix') {
                        newFilter.type = options.type; // Assign custom type
                    }
                    image.filters.push(newFilter);
                } else {
                    console.error(`Filter class ${filterType} not found.`);
                }
            }
        }

        try {
            image.applyFilters();
            canvas.renderAll();
        } catch (e) {
            console.error("Error applying filters:", e, image.filters);
            // Attempt to recover by cleaning filters again?
            image.filters = image.filters.filter(f => f);
            try {
                 image.applyFilters();
                 canvas.renderAll();
            } catch (e2) {
                 console.error("Error applying filters even after cleaning:", e2);
            }
        }
    }

    // -------------------------------------------------------------------------
    // Filter Slider Handlers
    // -------------------------------------------------------------------------

    function handleBrightnessChange(event) {
        const slider = event.target; const value = parseFloat(slider.value);
        if (brightnessValue) brightnessValue.textContent = `${(value * 100).toFixed(0)}%`;
        applyOrUpdateFilter(fabric.Image.filters.Brightness, { brightness: value }, 0, 'brightness');
        updateSliderBackground(slider); if(debouncedSaveState) debouncedSaveState();
    }
    function handleContrastChange(event) {
        const slider = event.target; const value = parseFloat(slider.value);
        if (contrastValue) contrastValue.textContent = `${(value * 100).toFixed(0)}%`;
        applyOrUpdateFilter(fabric.Image.filters.Contrast, { contrast: value }, 0, 'contrast');
        updateSliderBackground(slider); if(debouncedSaveState) debouncedSaveState();
    }
    function handleSaturationChange(event) {
        const slider = event.target; const value = parseFloat(slider.value);
        if (saturationValue) saturationValue.textContent = `${(value * 100).toFixed(0)}%`;
        applyOrUpdateFilter(fabric.Image.filters.Saturation, { saturation: value }, 0, 'saturation');
        updateSliderBackground(slider); if(debouncedSaveState) debouncedSaveState();
    }
    function handleGrayscaleChange(event) {
        const slider = event.target; const value = parseFloat(slider.value);
        if (grayscaleValue) grayscaleValue.textContent = `${Math.round(value * 100)}%`; // Value is 0 or 1
        // Use standard Grayscale filter (binary on/off)
        applyOrUpdateFilter(fabric.Image.filters.Grayscale, { value: value }, 0, 'value', true); // Pass true for isBinary
        updateSliderBackground(slider); if(debouncedSaveState) debouncedSaveState();
    }
    function handleBlurChange(event) {
        const slider = event.target; const value = parseFloat(slider.value);
        if (blurValue) blurValue.textContent = value.toFixed(2);
        applyOrUpdateFilter(fabric.Image.filters.Blur, { blur: value }, 0, 'blur');
        updateSliderBackground(slider); if(debouncedSaveState) debouncedSaveState();
    }
    function handleExposureChange(event) {
        const slider = event.target; const value = parseFloat(slider.value);
        if (exposureValue) exposureValue.textContent = `${(value * 100).toFixed(0)}%`;
        applyOrUpdateFilter(fabric.Image.filters.Brightness, { brightness: value }, 0, 'brightness');
        updateSliderBackground(slider); if(debouncedSaveState) debouncedSaveState();
    }
    function handleHueChange(event) {
        const slider = event.target; const value = parseFloat(slider.value);
        const degrees = Math.round(value * 180); if (hueValue) hueValue.textContent = `${degrees}°`;
        applyOrUpdateFilter(fabric.Image.filters.HueRotation, { rotation: value }, 0, 'rotation');
        updateSliderBackground(slider); if(debouncedSaveState) debouncedSaveState();
    }
    function handleOpacityChange(event) {
        const slider = event.target; const value = parseFloat(slider.value);
        const image = canvas.getObjects()[0]; if (opacityValue) opacityValue.textContent = `${Math.round(value * 100)}%`;
        if (image) { image.set({ opacity: value }); canvas.renderAll(); updateSliderBackground(slider); if(debouncedSaveState) debouncedSaveState(); }
    }
    function handleInvertChange(event) {
        const slider = event.target; const value = parseFloat(slider.value);
        if (invertValue) invertValue.textContent = `${Math.round(value * 100)}%`; // Value is 0 or 1
        // Use standard Invert filter (binary on/off)
        applyOrUpdateFilter(fabric.Image.filters.Invert, { value: value }, 0, 'value', true); // Pass true for isBinary
        updateSliderBackground(slider); if(debouncedSaveState) debouncedSaveState();
    }
    function handleSepiaChange(event) {
        const slider = event.target; const value = parseFloat(slider.value);
        if (sepiaValue) sepiaValue.textContent = `${Math.round(value * 100)}%`; // Value is 0 or 1
        // Use standard Sepia filter (binary on/off)
        applyOrUpdateFilter(fabric.Image.filters.Sepia, { value: value }, 0, 'value', true); // Pass true for isBinary
        updateSliderBackground(slider); if(debouncedSaveState) debouncedSaveState();
    }

    // -------------------------------------------------------------------------
    // Slider Event Handler Map (Define AFTER handlers)
    // -------------------------------------------------------------------------
    const sliderEventHandlers = {
        'brightness-slider': handleBrightnessChange, 'contrast-slider': handleContrastChange,
        'saturation-slider': handleSaturationChange, 'grayscale-slider': handleGrayscaleChange,
        'blur-slider': handleBlurChange, 'exposure-slider': handleExposureChange,
        'hue-slider': handleHueChange, 'opacity-slider': handleOpacityChange,
        'invert-slider': handleInvertChange, 'sepia-slider': handleSepiaChange,
    };

    // -------------------------------------------------------------------------
    // Slider Initialization and Reset (Define AFTER map)
    // -------------------------------------------------------------------------
    function initializeSliderBackgrounds() {
        const sliders = document.querySelectorAll('input[type="range"].custom-slider');
        sliders.forEach(slider => {
            updateSliderBackground(slider);
            const handler = sliderEventHandlers[slider.id];
            if (handler) {
                // Simulate event only to update initial text display, DO NOT apply filter here
                const mockEvent = { target: slider };
                const value = parseFloat(slider.value);
                const valueSpan = document.getElementById(slider.id.replace('-slider', '-value'));
                if (valueSpan) {
                     if (slider.id === 'opacity-slider') { valueSpan.textContent = `${Math.round(value * 100)}%`; }
                     else if (slider.id === 'blur-slider') { valueSpan.textContent = value.toFixed(2); }
                     else if (slider.id === 'hue-slider') { valueSpan.textContent = `${Math.round(value * 180)}°`; }
                     else if (['grayscale-slider', 'invert-slider', 'sepia-slider'].includes(slider.id)) { valueSpan.textContent = `${Math.round(value * 100)}%`; }
                     else { valueSpan.textContent = `${(value * 100).toFixed(0)}%`; } // Brightness, Contrast, Saturation, Exposure
                }
            }
        });
    }

    function resetAllSliders() {
        // console.log("Resetting all sliders to default values."); // Less verbose
        const sliders = document.querySelectorAll('input[type="range"].custom-slider');
        sliders.forEach(slider => {
            let defaultValue = 0;
            let defaultText = '0%';
            if (slider.id === 'opacity-slider') { defaultValue = 1; defaultText = '100%'; }
            else if (slider.id === 'blur-slider') { defaultText = '0.00'; }
            else if (slider.id === 'hue-slider') { defaultText = '0°'; }

            slider.value = defaultValue;
            const valueSpanId = slider.id.replace('-slider', '-value');
            const valueSpan = document.getElementById(valueSpanId);
            if (valueSpan) valueSpan.textContent = defaultText;
            updateSliderBackground(slider);
        });

        const image = canvas.getObjects()[0];
        if (image) {
             image.filters = [];
             image.set({ opacity: 1 });
             // Apply filters needs to happen *after* potential filter additions in handlers called by slider value change
             // Let's apply here, assuming handlers won't run if value is default
             image.applyFilters();
        }
        canvas.renderAll();
    }

    // -------------------------------------------------------------------------
    // State Management (Define AFTER helpers it uses like debounce)
    // -------------------------------------------------------------------------
    function saveState() {
        if (historyIndex < history.length - 1) {
            history = history.slice(0, historyIndex + 1);
        }
        const state = canvas.toObject(['selectable', 'evented', 'hasControls', 'hasBorders', 'opacity']);
        history.push(state);
        historyIndex++;
        updateUndoRedoButtons();
    }

    debouncedSaveState = debounce(saveState, 300); // Assign debounced function now

    function loadState() {
        if (historyIndex < 0 || historyIndex >= history.length) { return; }
        const state = history[historyIndex];
        canvas.clear();
        canvas.loadFromJSON(state, () => {
            canvas.forEachObject(obj => {
                obj.set({ selectable: false, evented: false, hasControls: false, hasBorders: false, opacity: obj.opacity });
            });
            canvas.renderAll(); // Render objects first
            updateUndoRedoButtons();
            updateSlidersToMatchState(state); // Update sliders AFTER objects are loaded and rendered
        });
    }

    function updateSlidersToMatchState(state) {
        const imageState = state.objects && state.objects[0];
        if (!imageState) return;

        const sliders = document.querySelectorAll('input[type="range"].custom-slider');
        const activeFiltersInState = {};

        // Process filters from state
        if (imageState.filters && Array.isArray(imageState.filters)) {
            imageState.filters.forEach(filterState => {
                if (!filterState) return; // Skip null/undefined filters
                let sliderId = null; let value = null; let textValue = null;
                const type = filterState.type;
                activeFiltersInState[type] = true;

                try { // Add try-catch for safety when accessing filter properties
                    switch (type) {
                        case 'Brightness':
                            value = filterState.brightness; textValue = `${(value * 100).toFixed(0)}%`;
                            // Check if exposure slider exists and has this value - crude check
                            if (exposureSlider && exposureSlider.value == value) {
                                sliderId = 'exposure-slider';
                            } else {
                                sliderId = 'brightness-slider';
                            }
                            break;
                        case 'Contrast': sliderId = 'contrast-slider'; value = filterState.contrast; textValue = `${(value * 100).toFixed(0)}%`; break;
                        case 'Saturation': sliderId = 'saturation-slider'; value = filterState.saturation; textValue = `${(value * 100).toFixed(0)}%`; break;
                        case 'Grayscale': sliderId = 'grayscale-slider'; value = 1; textValue = '100%'; break; // Binary: If present, value is 1
                        case 'Sepia': sliderId = 'sepia-slider'; value = 1; textValue = '100%'; break; // Binary: If present, value is 1
                        case 'Blur': sliderId = 'blur-slider'; value = filterState.blur; textValue = value.toFixed(2); break;
                        case 'HueRotation': sliderId = 'hue-slider'; value = filterState.rotation; textValue = `${Math.round(value * 180)}°`; break;
                        case 'Invert': sliderId = 'invert-slider'; value = 1; textValue = '100%'; break; // Binary: If present, value is 1
                        // Removed cases for custom ColorMatrix types
                    }
                } catch (e) { console.error("Error processing filter state:", filterState, e); }

                if (sliderId && value !== null) {
                    const slider = document.getElementById(sliderId);
                    const valueSpan = document.getElementById(sliderId.replace('-slider', '-value'));
                    if (slider) slider.value = value;
                    if (valueSpan && textValue !== null) valueSpan.textContent = textValue;
                    if (slider) updateSliderBackground(slider);
                }
            });
        }

        // Process opacity from state
        const opacityValueState = (imageState.opacity !== undefined) ? imageState.opacity : 1;
        if (opacitySlider) {
            opacitySlider.value = opacityValueState;
            if (opacityValue) opacityValue.textContent = `${Math.round(opacityValueState * 100)}%`;
            updateSliderBackground(opacitySlider);
        }
        activeFiltersInState['Opacity'] = (opacityValueState !== 1);

        // Reset sliders for filters/properties NOT found in the state
        sliders.forEach(slider => {
            const filterType = slider.id.split('-')[0];
            let stateFilterType = filterType.charAt(0).toUpperCase() + filterType.slice(1);
            let isActive = false;

            // Map slider type to filter type name used in Fabric state
            if (filterType === 'hue') stateFilterType = 'HueRotation';
            else if (filterType === 'opacity') stateFilterType = 'Opacity'; // Check against activeFiltersInState['Opacity'] later
            else if (filterType === 'exposure') stateFilterType = 'Brightness'; // Exposure uses Brightness filter
            // Grayscale, Sepia, Invert use their own simple types now, check directly
            else if (filterType === 'grayscale') stateFilterType = 'Grayscale';
            else if (filterType === 'sepia') stateFilterType = 'Sepia';
            else if (filterType === 'invert') stateFilterType = 'Invert';
            // Brightness, Contrast, Saturation, Blur use their capitalized names

            isActive = activeFiltersInState[stateFilterType];

            // Special check for exposure vs brightness
            if (filterType === 'exposure' && activeFiltersInState['Brightness'] && slider.value != document.getElementById('brightness-slider')?.value) { isActive = true; }
            else if (filterType === 'brightness' && activeFiltersInState['Brightness'] && slider.value != document.getElementById('exposure-slider')?.value) { isActive = true; }

            if (!isActive) {
                 let defaultValue = 0; let defaultText = '0%';
                 if (slider.id === 'opacity-slider') { defaultValue = 1; defaultText = '100%'; }
                 else if (slider.id === 'blur-slider') { defaultText = '0.00'; }
                 else if (slider.id === 'hue-slider') { defaultText = '0°'; }

                 slider.value = defaultValue;
                 const valueSpan = document.getElementById(slider.id.replace('-slider', '-value'));
                 if (valueSpan) valueSpan.textContent = defaultText;
                 updateSliderBackground(slider);
            }
        });
    }

    function undoAction() { if (historyIndex > 0) { historyIndex--; loadState(); } else { console.log("Cannot undo further."); } }
    function redoAction() { if (historyIndex < history.length - 1) { historyIndex++; loadState(); } else { console.log("Cannot redo further."); } }
    function updateUndoRedoButtons() { if (undoBtn) undoBtn.disabled = historyIndex <= 0; if (redoBtn) redoBtn.disabled = historyIndex >= history.length - 1; }

    // -------------------------------------------------------------------------
    // Image Loading
    // -------------------------------------------------------------------------
    function handleImageUpload(e) {
        const file = e.target.files[0]; if (!file) return;
        if (imageLoader) imageLoader.classList.remove('hidden');
        const reader = new FileReader();
        reader.onload = function(f) {
            fabric.Image.fromURL(f.target.result, function(img, isError) {
                if (isError || !img) { if (imageLoader) imageLoader.classList.add('hidden'); Swal.fire({ icon: 'error', title: 'Image Load Error', text: 'Could not load the image data.' }); console.error("Fabric.js image loading error from file data."); return; }
                canvas.clear(); history = []; historyIndex = -1; canvas.setBackgroundColor('#f3f4f6', canvas.renderAll.bind(canvas));
                const maxWidth = canvas.width * 0.9; const maxHeight = canvas.height * 0.9; let scale = 1;
                if (img.width > maxWidth || img.height > maxHeight) { scale = Math.min(maxWidth / img.width, maxHeight / img.height); }
                img.scale(scale); img.set({ originX: 'center', originY: 'center', selectable: false, evented: false, hasControls: false, hasBorders: false });
                canvas.add(img); canvas.centerObject(img);
                resetAllSliders(); // Reset sliders AFTER image is added
                saveState(); // Save the initial state *after* resetting sliders
                canvas.renderAll();
                if (imageLoader) imageLoader.classList.add('hidden'); // Hide loader directly
            }, { crossOrigin: 'anonymous' });
        };
        reader.onerror = function(error) { console.error("FileReader error:", error); if (imageLoader) imageLoader.classList.add('hidden'); Swal.fire({ icon: 'error', title: 'File Read Error', text: 'Could not read the selected file.' }); };
        reader.readAsDataURL(file); e.target.value = null;
    }

    function loadImageFromUrl() {
        const imageUrl = imageUrlInput ? imageUrlInput.value.trim() : null; if (!imageUrl) { Swal.fire({ icon: 'warning', title: 'Missing URL', text: 'Please enter an image URL.' }); return; }
        if (imageLoader) imageLoader.classList.remove('hidden');
        fabric.Image.fromURL(imageUrl, function(img, isError) {
            if (isError || !img) { if (imageLoader) imageLoader.classList.add('hidden'); console.error("Error loading image from URL:", imageUrl); Swal.fire({ icon: 'error', title: 'Load Error', text: 'Could not load image from the provided URL. Check the URL and ensure it allows cross-origin access.'}); return; }
            canvas.clear(); history = []; historyIndex = -1; canvas.setBackgroundColor('#f3f4f6', canvas.renderAll.bind(canvas));
            const maxWidth = canvas.width * 0.9; const maxHeight = canvas.height * 0.9; let scale = 1;
            if (img.width > maxWidth || img.height > maxHeight) { scale = Math.min(maxWidth / img.width, maxHeight / img.height); }
            img.scale(scale); img.set({ originX: 'center', originY: 'center', selectable: false, evented: false, hasControls: false, hasBorders: false });
            canvas.add(img); canvas.centerObject(img);
            resetAllSliders(); // Reset sliders AFTER image is added
            saveState(); // Save the initial state *after* resetting sliders
            canvas.renderAll();
            if (imageLoader) imageLoader.classList.add('hidden'); // Hide loader directly
            if (imageUrlInput) imageUrlInput.value = '';
        }, { crossOrigin: 'anonymous' });
    }

    // -------------------------------------------------------------------------
    // Tool Activation & Deactivation
    // -------------------------------------------------------------------------
    function activateTool(tool) {
        const imageObject = canvas.getObjects()[0];
        const isFilterTool = ['brightness', 'contrast', 'saturation', 'grayscale', 'blur', 'exposure', 'hue', 'opacity', 'invert', 'sepia'].includes(tool);
        if (isFilterTool && !imageObject) { Swal.fire({ icon: 'warning', title: 'No Image', text: 'Please upload an image first to apply filters.' }); return; }
        const toolControlsId = `${tool}-controls`; const toolControlsElement = document.getElementById(toolControlsId); const currentBtn = document.getElementById(`${tool}-btn`);
        if (activeTool === tool) { deactivateCurrentTool(); return; }
        deactivateCurrentTool(); activeTool = tool; if (currentBtn) { currentBtn.classList.add('active'); }
        let setupSuccessful = false;
        switch(tool) {
            case 'crop': setupSuccessful = setupCropTool(); break;
            case 'resize': setupSuccessful = setupResizeTool(); break;
            case 'rotate': setupSuccessful = setupRotateTool(); break;
            case 'brightness': case 'contrast': case 'saturation': case 'grayscale': case 'blur': case 'exposure': case 'hue': case 'opacity': case 'invert': case 'sepia':
                if (toolControlsElement) { toolControlsElement.classList.remove('hidden'); const slider = toolControlsElement.querySelector('input[type="range"]'); if (slider) updateSliderBackground(slider); setupSuccessful = true; }
                else { console.error(`Controls element with ID ${toolControlsId} not found.`); } break;
            default: console.log(`Tool '${tool}' activation not implemented.`); activeTool = null; if (currentBtn) currentBtn.classList.remove('active'); return;
        }
        if (!setupSuccessful && !isFilterTool) { console.log(`Setup failed for tool: ${tool}`); activeTool = null; if (currentBtn) currentBtn.classList.remove('active'); }
    }

    function deactivateCurrentTool() {
        if (!activeTool) return;
        const toolControlsId = `${activeTool}-controls`; const toolControlsElement = document.getElementById(toolControlsId); const currentBtn = document.getElementById(`${activeTool}-btn`);
        if (toolControlsElement) { toolControlsElement.classList.add('hidden'); }
        switch(activeTool) { case 'rotate': break; case 'resize': break; case 'crop': cancelCrop(); break; }
        if (currentBtn) { currentBtn.classList.remove('active'); } activeTool = null;
    }

    // -------------------------------------------------------------------------
    // Tool Implementations (Crop, Resize, Rotate)
    // -------------------------------------------------------------------------
    // Note: originalWidth and originalHeight are declared in the State Variables section now
    function setupCropTool() { const imageObject = canvas.getObjects()[0]; if (!imageObject) { Swal.fire({ icon: 'warning', title: 'No Image', text: 'Please upload an image first.' }); return false; } if (cropControls) { cropControls.classList.remove('hidden'); } imageObject.set({ selectable: false, evented: false }); if (!cropRect) { cropRect = new fabric.Rect({ fill: 'rgba(0,0,0,0.3)', stroke: 'white', strokeWidth: 1, left: canvas.width / 4, top: canvas.height / 4, width: canvas.width / 2, height: canvas.height / 2, selectable: true, hasControls: true, lockRotation: true, isCropRect: true }); canvas.add(cropRect); } cropRect.set({ visible: true }); canvas.setActiveObject(cropRect); canvas.renderAll(); return true; }
    function applyCrop() { const imageObject = canvas.getObjects()[0]; if (!imageObject || !cropRect) { Swal.fire({ icon: 'error', title: 'Crop Error', text: 'Cannot apply crop.' }); cancelCrop(); return; } const imgLeft = imageObject.left; const imgTop = imageObject.top; const imgScaleX = imageObject.scaleX; const imgScaleY = imageObject.scaleY; const cropLeft = cropRect.left; const cropTop = cropRect.top; const cropWidth = cropRect.getScaledWidth(); const cropHeight = cropRect.getScaledHeight(); const cropX = (cropLeft - imgLeft) / imgScaleX; const cropY = (cropTop - imgTop) / imgScaleY; const finalCropWidth = cropWidth / imgScaleX; const finalCropHeight = cropHeight / imgScaleY; imageObject.set({ cropX: cropX, cropY: cropY, width: finalCropWidth, height: finalCropHeight }); canvas.centerObject(imageObject); imageObject.setCoords(); cancelCrop(); saveState(); canvas.renderAll(); }
    function cancelCrop() { if (cropRect) { canvas.remove(cropRect); cropRect = null; } if (cropControls) { cropControls.classList.add('hidden'); } const imageObject = canvas.getObjects()[0]; if (imageObject) { imageObject.set({ selectable: false, evented: false }); } const cropBtn = document.getElementById('crop-btn'); if (cropBtn && cropBtn.classList.contains('active')) { cropBtn.classList.remove('active'); } if (activeTool === 'crop') { activeTool = null; } canvas.renderAll(); }
    function setupResizeTool() { const imageObject = canvas.getObjects()[0]; if (!imageObject) { Swal.fire({ icon: 'warning', title: 'No Image', text: 'Please upload an image first.' }); return false; } if (resizeModal && resizeWidthInput && resizeHeightInput) { originalWidth = imageObject.getScaledWidth(); originalHeight = imageObject.getScaledHeight(); resizeWidthInput.value = Math.round(originalWidth); resizeHeightInput.value = Math.round(originalHeight); resizeModal.classList.remove('hidden'); return true; } return false; }
    function applyResize() { const imageObject = canvas.getObjects()[0]; const newWidth = parseInt(resizeWidthInput.value, 10); const newHeight = parseInt(resizeHeightInput.value, 10); if (!imageObject) { Swal.fire({ icon: 'error', title: 'Error', text: 'No image found to resize.' }); cancelResize(); return; } if (isNaN(newWidth) || isNaN(newHeight) || newWidth <= 0 || newHeight <= 0) { Swal.fire({ icon: 'error', title: 'Invalid Input', text: 'Please enter valid positive numbers for width and height.' }); return; } imageObject.scaleToWidth(newWidth); imageObject.scaleToHeight(newHeight); canvas.centerObject(imageObject); imageObject.setCoords(); canvas.renderAll(); saveState(); cancelResize(); }
    function cancelResize() { if (resizeModal) { resizeModal.classList.add('hidden'); } const resizeBtn = document.getElementById('resize-btn'); if (resizeBtn) { resizeBtn.classList.remove('active'); } activeTool = null; }
    function handleResizeInput(event) { if (!resizeAspectRatioCheckbox || !resizeAspectRatioCheckbox.checked) { return; } const changedInput = event.target; const newValue = parseInt(changedInput.value, 10); if (isNaN(newValue) || newValue <= 0 || originalWidth <= 0 || originalHeight <= 0) { return; } const aspectRatio = originalWidth / originalHeight; if (changedInput === resizeWidthInput) { resizeHeightInput.value = Math.round(newValue / aspectRatio); } else if (changedInput === resizeHeightInput) { resizeWidthInput.value = Math.round(newValue * aspectRatio); } }
    function setupRotateTool() { const imageObject = canvas.getObjects()[0]; if (!imageObject) { Swal.fire({ icon: 'warning', title: 'No Image', text: 'Please upload an image first.' }); return false; } if (rotateControls) { rotateControls.classList.remove('hidden'); return true; } return false; }
    function rotateImage(angle) { const imageObject = canvas.getObjects()[0]; if (!imageObject) { Swal.fire({ icon: 'warning', title: 'No Image', text: 'Please upload an image first.' }); return; } const currentAngle = imageObject.angle || 0; imageObject.rotate(currentAngle + angle); canvas.centerObject(imageObject); imageObject.setCoords(); canvas.renderAll(); saveState(); }

    // -------------------------------------------------------------------------
    // Download
    // -------------------------------------------------------------------------
    function handleFormatChange() { const selectedFormat = downloadFormatSelect ? downloadFormatSelect.value : 'png'; if (qualityControls && qualitySlider && qualityValue) { if (selectedFormat === 'jpeg' || selectedFormat === 'webp') { qualityControls.classList.remove('hidden'); const currentValue = parseFloat(qualitySlider.value); qualityValue.textContent = `${Math.round(currentValue * 100)}%`; } else { qualityControls.classList.add('hidden'); } } }
    function handleQualityChange(event) { const value = parseFloat(event.target.value); if (qualityValue) { qualityValue.textContent = `${Math.round(value * 100)}%`; } }
    function downloadImage() { const imageObject = canvas.getObjects()[0]; if (!imageObject) { Swal.fire({ icon: 'warning', title: 'No Image', text: 'Please upload an image first.' }); return; } const format = downloadFormatSelect ? downloadFormatSelect.value : 'png'; let quality = 1.0; if (format === 'jpeg' || format === 'webp') { quality = qualitySlider ? parseFloat(qualitySlider.value) : 0.9; } const fileExtension = format === 'jpeg' ? 'jpg' : format; const bound = imageObject.getBoundingRect(); const dataURL = canvas.toDataURL({ format: format, quality: quality, left: bound.left, top: bound.top, width: bound.width, height: bound.height }); const link = document.createElement('a'); link.download = `edited-image.${fileExtension}`; link.href = dataURL; document.body.appendChild(link); link.click(); document.body.removeChild(link); }

    // -------------------------------------------------------------------------
    // Fullscreen Handling
    // -------------------------------------------------------------------------
    function toggleFullScreen() { if (!document.fullscreenElement) { document.documentElement.requestFullscreen().catch(err => { Swal.fire({ icon: 'error', title: 'Fullscreen Error', text: `Could not enter full-screen mode: ${err.message}` }); }); } else { if (document.exitFullscreen) { document.exitFullscreen(); } } }
    function updateFullscreenIcon() { if (fullscreenIcon) { fullscreenIcon.textContent = document.fullscreenElement ? 'fullscreen_exit' : 'fullscreen'; } }
    document.addEventListener('fullscreenchange', updateFullscreenIcon);

    // -------------------------------------------------------------------------
    // Theme Handling
    // -------------------------------------------------------------------------
    function applyTheme(theme) { if (theme === 'dark') { document.documentElement.classList.add('dark'); if (themeIcon) themeIcon.textContent = 'dark_mode'; localStorage.setItem('theme', 'dark'); } else { document.documentElement.classList.remove('dark'); if (themeIcon) themeIcon.textContent = 'light_mode'; localStorage.setItem('theme', 'light'); } }
    function toggleTheme() { const currentTheme = localStorage.getItem('theme') || 'light'; const newTheme = currentTheme === 'light' ? 'dark' : 'light'; applyTheme(newTheme); }
    const initialTheme = localStorage.getItem('theme') || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    applyTheme(initialTheme);

    // -------------------------------------------------------------------------
    // Initial Setup Calls
    // -------------------------------------------------------------------------
    updateUndoRedoButtons();
    initializeSliderBackgrounds(); // Call AFTER handlers and map are defined

    // -------------------------------------------------------------------------
    // Add Event Listeners
    // -------------------------------------------------------------------------
    if (uploadBtn) uploadBtn.addEventListener('click', () => imageUpload.click());
    if (imageUpload) imageUpload.addEventListener('change', handleImageUpload);
    if (loadUrlBtn) loadUrlBtn.addEventListener('click', loadImageFromUrl);
    if (cropBtn) cropBtn.addEventListener('click', () => activateTool('crop'));
    if (resizeBtn) resizeBtn.addEventListener('click', () => activateTool('resize'));
    if (rotateBtn) rotateBtn.addEventListener('click', () => activateTool('rotate'));
    if (brightnessBtn) brightnessBtn.addEventListener('click', () => activateTool('brightness'));
    if (contrastBtn) contrastBtn.addEventListener('click', () => activateTool('contrast'));
    if (saturationBtn) saturationBtn.addEventListener('click', () => activateTool('saturation'));
    if (grayscaleBtn) grayscaleBtn.addEventListener('click', () => activateTool('grayscale'));
    if (blurBtn) blurBtn.addEventListener('click', () => activateTool('blur'));
    if (exposureBtn) exposureBtn.addEventListener('click', () => activateTool('exposure'));
    if (hueBtn) hueBtn.addEventListener('click', () => activateTool('hue'));
    if (opacityBtn) opacityBtn.addEventListener('click', () => activateTool('opacity'));
    if (invertBtn) invertBtn.addEventListener('click', () => activateTool('invert'));
    if (sepiaBtn) sepiaBtn.addEventListener('click', () => activateTool('sepia'));
    if (undoBtn) undoBtn.addEventListener('click', undoAction);
    if (redoBtn) redoBtn.addEventListener('click', redoAction);
    if (downloadBtn) downloadBtn.addEventListener('click', downloadImage);
    if (aboutBtn) aboutBtn.addEventListener('click', () => aboutModal.classList.remove('hidden'));
    if (closeAbout) closeAbout.addEventListener('click', () => aboutModal.classList.add('hidden'));
    if (brightnessSlider) brightnessSlider.addEventListener('input', handleBrightnessChange);
    if (contrastSlider) contrastSlider.addEventListener('input', handleContrastChange);
    if (saturationSlider) saturationSlider.addEventListener('input', handleSaturationChange);
    if (grayscaleSlider) grayscaleSlider.addEventListener('input', handleGrayscaleChange);
    if (blurSlider) blurSlider.addEventListener('input', handleBlurChange);
    if (exposureSlider) exposureSlider.addEventListener('input', handleExposureChange);
    if (hueSlider) hueSlider.addEventListener('input', handleHueChange);
    if (opacitySlider) opacitySlider.addEventListener('input', handleOpacityChange);
    if (invertSlider) invertSlider.addEventListener('input', handleInvertChange);
    if (sepiaSlider) sepiaSlider.addEventListener('input', handleSepiaChange);
    if (rotateLeftBtn) rotateLeftBtn.addEventListener('click', () => rotateImage(-90));
    if (rotateRightBtn) rotateRightBtn.addEventListener('click', () => rotateImage(90));
    if (applyResizeBtn) applyResizeBtn.addEventListener('click', applyResize);
    if (cancelResizeBtn) cancelResizeBtn.addEventListener('click', cancelResize);
    if (resizeWidthInput) resizeWidthInput.addEventListener('input', handleResizeInput);
    if (resizeHeightInput) resizeHeightInput.addEventListener('input', handleResizeInput);
    if (resizeAspectRatioCheckbox) resizeAspectRatioCheckbox.addEventListener('change', handleResizeInput);
    if (applyCropBtn) applyCropBtn.addEventListener('click', applyCrop);
    if (cancelCropBtn) cancelCropBtn.addEventListener('click', cancelCrop);
    if (downloadFormatSelect) downloadFormatSelect.addEventListener('change', handleFormatChange);
    if (qualitySlider) qualitySlider.addEventListener('input', handleQualityChange);
    if (themeToggleBtn) themeToggleBtn.addEventListener('click', toggleTheme);
    if (fullscreenToggleBtn) fullscreenToggleBtn.addEventListener('click', toggleFullScreen);

    // Hide app loader (moved to top, but ensure it's hidden if somehow still visible)
    if (appLoader) appLoader.style.display = 'none';

}); // End of DOMContentLoaded