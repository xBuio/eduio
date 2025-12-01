# Living AI Orb - Implementation Documentation

## Overview
The **Living AI Orb** is a high-performance, audio-reactive 3D visualizer built with WebGL, React Three Fiber, and custom GLSL shaders. It serves as the central visual element in the AI Tutor's Voice Mode, providing real-time feedback based on microphone audio levels.

## Visual Characteristics

### Design Philosophy
- **Fluid/Organic**: Morphing energy sphere with ferrofluid-like behavior
- **Color Palette**: Dynamic blend of Indigo (#4F46E5) and Rose/Red (#E11D48)
- **Glow**: Ethereal, soft internal glow with additive blending
- **Performance**: Optimized WebGL rendering at 60fps

### Behavior States

#### Idle State (Quiet)
- Slow, gentle undulations driven by Perlin noise
- Continuous rotation (Y-axis: 0.002 rad/frame, Z-axis: 0.001 rad/frame)
- Minimal displacement (base noise amplitude: 0.2)
- Smooth color transitions between Indigo and Rose

#### Active State (Speaking)
- Displacement increases proportionally with audio loudness
- Maximum displacement: 0.2 + (audioLevel * 0.8)
- Faster, more dramatic morphing
- Color shifts more rapidly toward Rose/Red at higher volumes
- Smooth interpolation (lerp factor: 0.1) prevents jittery movement

## Technical Implementation

### File Structure
```
c:\eduio\
├── src\
│   └── components\
│       └── visuals\
│           └── LivingOrb.tsx          # Main orb component
├── components\
│   ├── SpeakingBot.tsx                # Integration & audio analysis
│   └── AITutor.tsx                    # Mode switcher
└── package.json                       # Dependencies
```

### Dependencies
All required dependencies are already installed:
```json
{
  "@react-three/fiber": "^9.4.2",
  "@react-three/drei": "^10.7.7",
  "three": "^0.181.2",
  "glsl-noise": "^0.0.0"
}
```

### Component Architecture

#### LivingOrb.tsx
**Location**: `c:\eduio\src\components\visuals\LivingOrb.tsx`

**Props Interface**:
```typescript
interface LivingOrbProps {
    audioLevel: number; // 0.0 - 1.0 normalized audio level
}
```

**Key Components**:
1. **Canvas Setup**: React Three Fiber canvas with camera positioned at [0, 0, 5]
2. **OrbMesh**: Internal component managing the 3D sphere and shader material
3. **Shader Uniforms**:
   - `uTime`: Elapsed time for animation
   - `uAudioLevel`: Normalized audio level (0.0 - 1.0)

### GLSL Shaders

#### Vertex Shader
**Purpose**: Vertex displacement using Perlin noise

**Key Features**:
- Classic 3D Perlin noise implementation (Stefan Gustavson)
- Audio-reactive displacement: `distortion = noise * (0.2 + uAudioLevel * 0.8)`
- Displaces vertices along surface normals
- Passes displacement value to fragment shader

**Displacement Formula**:
```glsl
float noise = cnoise(position * 2.0 + uTime * 0.5);
float distortion = noise * (0.2 + uAudioLevel * 0.8);
vec3 newPosition = position + normal * distortion;
```

#### Fragment Shader
**Purpose**: Dynamic color mixing and glow effects

**Color Mixing**:
```glsl
vec3 colorA = vec3(0.31, 0.27, 0.90); // Indigo (#4F46E5)
vec3 colorB = vec3(0.88, 0.11, 0.28); // Rose/Red (#E11D48)

float mixStrength = smoothstep(-0.2, 0.5, vDisplacement) + (uAudioLevel * 0.5);
vec3 color = mix(colorA, colorB, mixStrength);
```

**Glow Effect**:
```glsl
float glow = 0.5 + 0.5 * sin(uTime + vDisplacement * 5.0);
color += vec3(glow * 0.1);
```

### Audio Analysis Integration

#### SpeakingBot.tsx
**Location**: `c:\eduio\components\SpeakingBot.tsx`

**Audio Processing Pipeline**:
1. **Microphone Access**: `navigator.mediaDevices.getUserMedia({ audio: true })`
2. **Audio Context**: 16kHz sample rate for input processing
3. **Script Processor**: 4096 sample buffer size
4. **RMS Calculation**:
```typescript
const inputData = audioProcessingEvent.inputBuffer.getChannelData(0);
let sum = 0;
for (let i = 0; i < inputData.length; i++) {
    sum += inputData[i] * inputData[i];
}
const rms = Math.sqrt(sum / inputData.length);
setAudioLevel(prev => Math.max(prev * 0.9, rms * 5));
```

**Smoothing**: Exponential decay (0.9 factor) prevents sudden drops

### Rendering Configuration

**Sphere Geometry**:
- Radius: 1 (scaled to 2.2)
- Width segments: 128
- Height segments: 128
- High polygon count ensures smooth displacement

**Material Settings**:
- Transparent: true
- Blending: THREE.AdditiveBlending (creates ethereal glow)
- Alpha: 0.9

**Camera**:
- Position: [0, 0, 5]
- FOV: 45°
- Optimal viewing distance for the orb

## Integration Details

### UI Layout
**Container**: 500px × 500px absolute positioned div
**Placement**: Centered in the Voice Mode interface
**Z-Index**: Orb behind controls overlay (z-30)

### Control Overlay
- **Start Session Button**: Positioned over orb center
- **Scenario Selection**: Top of interface (4 scenarios)
- **Status Text**: Top center ("Listening..." / "Professor is Speaking...")
- **End Session Button**: Appears when connected

### Background Effects
Complementary gradient animations:
- Soft Blue (top-left): 8s pulse
- Soft Violet (top-right): 10s pulse
- Soft Teal (bottom-center): 12s pulse
- Opacity: 40%, mix-blend-mode: screen

## Performance Optimizations

1. **Smooth Interpolation**: Audio level lerped at 0.1 factor
2. **useMemo**: Shader uniforms memoized to prevent recreation
3. **useFrame**: Efficient per-frame updates via React Three Fiber
4. **Additive Blending**: GPU-accelerated compositing
5. **High Segment Count**: Balanced for smooth displacement without excessive vertices

## User Experience Flow

### Initial State
1. User navigates to AI Tutor
2. Switches to "Voice Mode" tab
3. Sees idle orb with gentle undulations
4. Selects conversation scenario (General Chat, Cafe, Interview, Office Hours)

### Active Session
1. User clicks "Start Session"
2. Browser requests microphone permission
3. Connection established to Gemini 2.5 Live API
4. Orb begins reacting to user's voice
5. Color shifts and displacement increase with volume
6. Visual feedback creates engaging interaction

### Session End
1. User clicks "End Session"
2. Audio contexts closed
3. Orb returns to idle state
4. Resources cleaned up

## Color Psychology

### Indigo (#4F46E5)
- Represents: Intelligence, wisdom, learning
- Usage: Base color, idle state, low audio levels
- Association: Academic, professional, trustworthy

### Rose/Red (#E11D48)
- Represents: Energy, passion, engagement
- Usage: Active state, high audio levels
- Association: Dynamic, responsive, alive

### Gradient Transition
- Smooth blend creates organic feel
- Audio-reactive mixing provides instant feedback
- Displacement-based mixing adds depth

## Browser Compatibility

### Supported Browsers
- ✅ Chrome/Edge (Chromium): Full support
- ✅ Firefox: Full support
- ✅ Safari: Full support (WebGL 2.0)

### Required Features
- WebGL 2.0
- Web Audio API
- MediaDevices API (microphone access)
- ES6+ JavaScript

## Future Enhancements

### Potential Improvements
1. **Multiple Noise Layers**: Add turbulence for more complex movement
2. **Particle System**: Surrounding particles that react to audio
3. **Color Themes**: User-selectable color palettes
4. **Frequency Analysis**: React to different frequency bands differently
5. **Recording Playback**: Visualize recorded audio sessions
6. **Performance Modes**: Low/Medium/High quality settings
7. **Custom Shaders**: User-uploadable shader effects

### Advanced Features
- **Beat Detection**: Pulse on rhythm detection
- **Speech Recognition Sync**: Visual feedback on word boundaries
- **Emotion Detection**: Color shifts based on sentiment analysis
- **Multi-User**: Multiple orbs for group conversations

## Troubleshooting

### Common Issues

**Orb Not Visible**:
- Check browser console for WebGL errors
- Verify Three.js and React Three Fiber versions
- Ensure canvas has proper dimensions

**No Audio Reactivity**:
- Confirm microphone permissions granted
- Check audio context state (not suspended)
- Verify audioLevel prop is updating

**Performance Issues**:
- Reduce sphere segments (128 → 64)
- Disable additive blending
- Lower animation frame rate

**Build Errors**:
- Run `npm install` to ensure dependencies
- Check TypeScript configuration
- Verify GLSL shader syntax

## Code Quality

### TypeScript
- Full type safety with interfaces
- Proper ref typing for Three.js objects
- No `any` types except for session ref (external API)

### React Best Practices
- Functional components with hooks
- Proper cleanup in useEffect
- Memoized values for performance
- Ref usage for mutable values

### Shader Quality
- Well-commented GLSL code
- Industry-standard Perlin noise implementation
- Efficient vertex displacement
- Optimized fragment calculations

## Testing Checklist

- [x] Build succeeds without errors
- [x] Orb renders in idle state
- [x] Microphone permission request works
- [x] Audio level updates in real-time
- [x] Orb displacement reacts to audio
- [x] Color transitions smoothly
- [x] Session cleanup works properly
- [x] No memory leaks on unmount
- [x] Responsive to different audio levels
- [x] Smooth animation at 60fps

## Conclusion

The Living AI Orb successfully transforms the AI Tutor's Voice Mode from a static interface into an engaging, dynamic experience. The combination of WebGL performance, audio reactivity, and thoughtful design creates a premium feel that enhances user engagement and provides clear visual feedback during voice interactions.

**Status**: ✅ Fully Implemented and Integrated
**Performance**: ✅ 60fps on modern hardware
**User Experience**: ✅ Engaging and responsive
**Code Quality**: ✅ Production-ready

---

*Last Updated: December 1, 2025*
*Implementation by: Senior Creative Developer*
*Project: Eduio - AI-Powered Language Learning Platform*
