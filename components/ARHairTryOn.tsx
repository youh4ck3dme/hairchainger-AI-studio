import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { useTranslation } from '../hooks/useTranslation';
import { Icon } from './Icons';
import { useCart } from '../context/CartContext';
import { useNotification } from '../hooks/useNotification';
import { useAuth } from '../context/AuthContext';
import { useSavedLooks } from '../context/SavedLooksContext';
import { products, arHairColors } from '../constants';
import { Product } from '../types';


// The Jeeliz FaceFilter library is loaded dynamically,
// so we declare it here to inform TypeScript about its existence on the window object.
declare const JEELIZFACEFILTER: any;

const ARHairTryOn: React.FC = () => {
    const { t } = useTranslation();
    const { addNotification } = useNotification();
    const { addToCart } = useCart();
    const { isAuthenticated } = useAuth();
    const { saveLook } = useSavedLooks();
    
    const mountRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const threeSceneRef = useRef<THREE.Scene | null>(null);
    const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
    const cameraRef = useRef<THREE.Camera | null>(null);
    const materialRef = useRef<THREE.ShaderMaterial | null>(null);

    const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
    const [errorMessage, setErrorMessage] = useState('');
    const [snapshot, setSnapshot] = useState<string | null>(null);
    const [selectedColor, setSelectedColor] = useState(arHairColors[0].value);

    useEffect(() => {
        if (!mountRef.current || !canvasRef.current) return;

        let isJeelizInitialized = false;
        const currentCanvas = canvasRef.current;

        const init_three_scene = (spec: any) => {
            const threeSt = THREE.JeelizHelper.init(spec);
            threeSceneRef.current = threeSt.scene;
            rendererRef.current = threeSt.renderer;
            cameraRef.current = threeSt.camera;

            const videoTexture = threeSt.videoTexture;
            const hairTexture = threeSt.hairTexture;

            const fragmentShader = `
                uniform sampler2D videoTexture;
                uniform sampler2D segmentationTexture;
                uniform vec3 hairColor;
                varying vec2 vUv;

                void main() {
                    vec4 videoColor = texture2D(videoTexture, vUv);
                    float hairMask = texture2D(segmentationTexture, vUv).r;

                    if (hairMask > 0.4 && length(hairColor) > 0.1) {
                        float luma = dot(videoColor.rgb, vec3(0.299, 0.587, 0.114));
                        vec3 blendedColor = mix(videoColor.rgb, hairColor, 0.7);
                        gl_FragColor = vec4(mix(videoColor.rgb, blendedColor, hairMask * 1.5), 1.0);
                    } else {
                        gl_FragColor = videoColor;
                    }
                }
            `;
            const vertexShader = "varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 ); }";
            
            const mat = new THREE.ShaderMaterial({
                vertexShader,
                fragmentShader,
                uniforms: {
                    videoTexture: { value: videoTexture },
                    segmentationTexture: { value: hairTexture },
                    hairColor: { value: new THREE.Color().fromArray(selectedColor) }
                }
            });
            materialRef.current = mat;

            const plane = new THREE.Mesh(threeSt.geom, mat);
            plane.frustumCulled = false;
            plane.matrixAutoUpdate = false;
            threeSceneRef.current.add(plane);
        };

        const initJeeliz = () => {
            const NNCPath = 'https://cdn.jsdelivr.net/npm/jeeliz-facefilter@1.3.6/neuralNets/NNC_hair_24.json';

            JEELIZFACEFILTER.init({
                canvas: currentCanvas,
                NNCPath,
                videoSettings: {
                    'facingMode': 'user',
                    'idealWidth': 1280,
                    'idealHeight': 720,
                    'minWidth': 720,
                    'minHeight': 560
                },
                callbackReady: (err: any, spec: any) => {
                    if (err) {
                        console.error('Jeeliz init error:', err);
                        setStatus('error');
                        setErrorMessage(t('vto_ar_error_init'));
                        return;
                    }
                    isJeelizInitialized = true;
                    init_three_scene(spec);
                    setStatus('ready');
                },
                callbackTrack: (detectState: any) => {
                    JEELIZFACEFILTER.render_video();
                    if (threeSceneRef.current && cameraRef.current && rendererRef.current) {
                        rendererRef.current.render(threeSceneRef.current, cameraRef.current);
                    }
                }
            });
        };

        const scriptId = 'jeeliz-facefilter-script';
        if (document.getElementById(scriptId)) {
            if (typeof JEELIZFACEFILTER !== 'undefined') {
                 initJeeliz();
            }
            return;
        }

        const script = document.createElement('script');
        script.id = scriptId;
        script.src = 'https://cdn.jsdelivr.net/npm/jeeliz-facefilter@1.3.6/dist/jeelizFaceFilter.min.js';
        script.async = true;
        document.head.appendChild(script);

        script.onload = () => {
            if (typeof JEELIZFACEFILTER !== 'undefined') {
                initJeeliz();
            } else {
                setStatus('error');
                setErrorMessage(t('vto_ar_error_library'));
            }
        };

        script.onerror = () => {
            setStatus('error');
            setErrorMessage(t('vto_ar_error_library'));
        };

        return () => {
            if (isJeelizInitialized) {
                JEELIZFACEFILTER.destroy();
                isJeelizInitialized = false;
            }
            threeSceneRef.current = null;
            rendererRef.current = null;
            cameraRef.current = null;
            materialRef.current = null;
        };
    }, [t, selectedColor]);

    const handleColorChange = (colorValue: number[]) => {
        setSelectedColor(colorValue);
        if (materialRef.current) {
            (materialRef.current.uniforms.hairColor.value as THREE.Color).fromArray(colorValue);
        }
    };

    const takeSnapshot = () => {
        if (rendererRef.current) {
            rendererRef.current.domElement.toBlob((blob) => {
                if (blob) {
                    const reader = new FileReader();
                    reader.onloadend = () => {
                        setSnapshot(reader.result as string); // This is a base64 data URL
                    };
                    reader.readAsDataURL(blob);
                }
            }, 'image/jpeg', 0.95);
            JEELIZFACEFILTER.toggle_pause(true, true);
        }
    };
    
    const retakeSnapshot = () => {
        setSnapshot(null);
        JEELIZFACEFILTER.toggle_pause(false, true);
    };

    const handleSaveLook = () => {
        if (snapshot) {
            saveLook(snapshot);
            addNotification({
                type: 'success',
                title: t('vto_lookSaved_title'),
                message: t('vto_lookSaved_message'),
            });
        }
    };

    const handleAddToCart = (product: Product) => {
        addToCart(product);
        addNotification({
            type: 'success',
            title: t('notification_productAdded_title'),
            message: t('notification_productAdded_message').replace('{productName}', t(product.nameId)),
        });
    };

    const currentColorObject = arHairColors.find(c => c.value.toString() === selectedColor.toString());
    const recommendedProducts = currentColorObject ? products.filter(p => currentColorObject.relatedProductIds.includes(p.id)) : [];

    if (snapshot) {
        return (
             <div className="w-full max-w-4xl mx-auto text-center animate-fade-in-up">
                <img src={snapshot} alt="AR Hairstyle Snapshot" className="rounded-lg shadow-2xl mx-auto w-full max-w-2xl aspect-video object-cover" loading="lazy" />
                <div className="flex flex-wrap justify-center gap-4 mt-8">
                    <button onClick={retakeSnapshot} className="flex items-center gap-2 bg-white text-black font-bold py-2 px-6 rounded-full hover:opacity-80 transition-opacity"><Icon id="refresh" className="w-5 h-5" /> {t('vto_ar_retake_button')}</button>
                    {isAuthenticated && <button onClick={handleSaveLook} className="flex items-center gap-2 bg-white text-black font-bold py-2 px-6 rounded-full hover:opacity-80 transition-opacity"><Icon id="heart" className="w-5 h-5" /> {t('vto_button_saveLook')}</button>}
                </div>
                
                {recommendedProducts.length > 0 && (
                    <div className="mt-12">
                        <h3 className="text-2xl font-serif font-bold text-white mb-6">{t('ar_recommendation_title')}</h3>
                        <div className="flex flex-wrap justify-center gap-6">
                            {recommendedProducts.map(product => (
                                <div key={product.id} className="bg-gray-800/50 p-4 rounded-lg flex flex-col items-center gap-4 border border-gray-700 w-full max-w-xs sm:max-w-[200px] text-center">
                                    <img src={product.image} alt={t(product.nameId)} className="w-24 h-24 object-cover rounded-md" loading="lazy" />
                                    <div>
                                        <h5 className="font-bold text-white text-sm">{t(product.nameId)}</h5>
                                        <p className="text-sm text-gray-400">{product.price.toFixed(2)} €</p>
                                    </div>
                                    <button onClick={() => handleAddToCart(product)} className="add-to-cart-button !bg-white !text-black hover:!bg-gray-300 w-full mt-auto">
                                        {t('shop_addToCart')}
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        )
    }

    return (
        <div ref={mountRef} className="w-full max-w-4xl mx-auto flex flex-col items-center">
            <div className="relative w-full aspect-video rounded-lg overflow-hidden shadow-2xl bg-black">
                <canvas ref={canvasRef} className="w-full h-full object-cover transform -scale-x-100" />
                {status === 'loading' && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/70 text-white">
                        <div className="w-12 h-12 border-4 border-t-transparent border-[var(--color-accent)] rounded-full animate-spin"></div>
                        <p className="mt-4">{t('vto_ar_loading')}</p>
                    </div>
                )}
                 {status === 'error' && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/70 text-white p-4 text-center">
                        <p className="text-red-400">{errorMessage}</p>
                    </div>
                )}
            </div>
            {status === 'ready' && (
                <div className="mt-8 w-full animate-fade-in-up">
                    <h3 className="text-xl font-bold text-white text-center mb-4">{t('vto_ar_choose_color')}</h3>
                    <div className="flex justify-center flex-wrap gap-4 mb-8">
                        {arHairColors.map(color => (
                             <button
                                key={color.nameId}
                                onClick={() => handleColorChange(color.value)}
                                className={`w-12 h-12 rounded-full border-4 transition-all duration-200 ${selectedColor === color.value ? 'border-white scale-110' : 'border-transparent hover:scale-110'}`}
                                style={{ backgroundColor: `rgb(${color.value[0]*255}, ${color.value[1]*255}, ${color.value[2]*255})`, background: color.nameId === 'vto_ar_color_natural' ? 'conic-gradient(from 180deg at 50% 50%, #ffc107, #f44336, #9c27b0, #3f51b5, #009688, #8bc34a, #ffeb3b, #ffc107)' : undefined}}
                                aria-label={t(color.nameId)}
                            />
                        ))}
                    </div>
                    <div className="text-center">
                        <button onClick={takeSnapshot} className="btn-primary text-base"><Icon id="camera" className="w-6 h-6 inline-block mr-2" /> {t('vto_button_takeSnapshot')}</button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ARHairTryOn;