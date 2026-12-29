/**
 * Represents a point on the map.
 *
 * @remarks
 *
 * A map point is the resulting cartesian point after _projecting_ some coordinates using a map projection.
 *
 * In general, you won't need to use map points. Instead, you should use {@link Coordinates} in most circumstances when interfacing with MapLayr.
 */
declare class MapPoint {
    #private;
    /**
     * The x position of the point.
     *
     * @category Configuring the Properties
     */
    x: number;
    /**
     * The y position of the point.
     *
     * @category Configuring the Properties
     */
    y: number;
    /**
     * Creates a new map point.
     *
     * @param x - The x position.
     * @param y - The y position.
     *
     * @category Creating Map Points
     */
    constructor(x: number, y: number);
}

/**
 * A path on the map.
 *
 * @remarks
 *
 * A path can be broken up into multiple subpaths.
 *
 * Paths are immutable.
 */
declare class Path {
    #private;
    private constructor();
}

/**
 * Base class for map layers.
 *
 * @see {@link AnnotationLayer}
 *
 * @hideconstructor
 */
declare abstract class MapLayer {
    #private;
}

/**
 * A latitude/longitude pair.
 */
declare class Coordinates {
    /**
     * The latitude, in degrees.
     *
     * @category Configuring the Geographic Properties
     */
    latitude: number;
    /**
     * The longitude, in degrees.
     *
     * @category Configuring the Geographic Properties
     */
    longitude: number;
    /**
     * Creates some new coordinates.
     *
     * @param latitude - The latitude in degrees.
     * @param longitude - The longitude in degrees.
     *
     * @category Creating Coordinates
     */
    constructor(latitude: number, longitude: number);
    /**
     * Creates some coordinates relative to these coordinates.
     *
     * @param direction - The direction of the new coordinates from the origin coordinates (in degrees relative to true north).
     * @param distance - The distance of the new coordinates from the origin coordinates (in metres).
     * @returns The new coordinates.
     *
     * @category Deriving Coordinates
     */
    coordinatesBearing(direction: number, distance: number): Coordinates;
    /**
     * Returns the distance (in metres) to some other coordinates.
     *
     * @param other - The other set of coordinates.
     * @returns The distance in metres.
     *
     * @category Comparing Coordinates
     */
    distanceTo(other: Coordinates): number;
}

/**
 * An interface for objects that provide a path.
 *
 * @remarks
 *
 * This interface allows objects to provide a path that can change over time, with subscribers being notified of changes.
 */
interface PathProvider {
    /**
     * The current path, or `null` if no path is available.
     */
    readonly currentPath: Path | null;
    /**
     * Subscribes to path updates.
     *
     * @param callback - The callback to call when the path changes.
     * @returns A function to unsubscribe from the path updates.
     */
    subscribeToPath(callback: (path: Path | null) => void): () => void;
}

/**
 * A drawable path.
 *
 * @remarks
 *
 * The shape can be configured with either a static path or a path provider (such as {@link ReactiveRoute}) for automatic path updates.
 */
declare class Shape {
    #private;
    /**
     * The path that is drawn.
     */
    get path(): Path | null;
    set path(newValue: Path | null);
    /**
     * The current path provider that the shape is subscribed to, or `null` if one isn't set.
     *
     * @remarks
     *
     * Setting the path provider will immediately update the current path. If the path provider is set to `null`, the shape's path will also be cleared. Use {@link clearPathProvider} to clear the path provider without clearing the current path.
     */
    get pathProvider(): PathProvider | null;
    set pathProvider(newValue: PathProvider | null);
    /**
     * Clears the path provider without clearing the current path.
     */
    clearPathProvider(): void;
    /**
     * The colour that is used to stroke the path.
     */
    get strokeColor(): string;
    set strokeColor(newValue: string);
    /**
     * The width of the stroke outline in CSS pixels.
     */
    get strokeWidth(): number;
    set strokeWidth(newValue: number);
    /**
     * Creates a new shape.
     *
     * @param pathOrProvider - The path of the shape, or a path provider. Pass `null` to create a shape with no path that you can update later.
     */
    constructor(pathOrProvider?: null | Path | PathProvider);
}

/**
 * Coordinates along with an accuracy.
 *
 * @remarks
 *
 * MapLayr treats the `Position` type as though it were immutable.
 */
interface Position {
    /**
     * The coordinates of the position.
     */
    coordinates: Coordinates;
    /**
     * The accuracy of the position, in metres.
     *
     * @remarks
     *
     * The accuracy indicates the maximum distance between the reported position and the true location, within which the system has high confidence.
     */
    accuracy: number;
    /**
     * The ID of the building level that the position is on.
     *
     * @remarks
     *
     * A `null` or missing value indicates that the position is outside on the ground.
     */
    levelId?: string | null;
}

/**
 * An interface for objects that provide a position.
 *
 * @remarks
 *
 * This interface allows objects to provide a position that can change over time, with subscribers being notified of changes.
 */
interface PositionProvider {
    /**
     * The current position.
     *
     * @remarks
     *
     * A `null` value indicates that the position is not available.
     */
    readonly currentPosition: Position | null;
    /**
     * Subscribes to position updates.
     *
     * @remarks
     *
     * The callback function is not called until the position provider produces a new position: use {@link currentPosition} to get the current position.
     *
     * @param callback - The callback to call when the position changes.
     * @returns A function to unsubscribe from the position updates.
     */
    subscribeToPosition(callback: (position: Position | null) => void): () => void;
}

/**
 * A user location marker that can be displayed on the map.
 *
 * @remarks
 *
 * The user location marker can be configured with either a static position or a position provider (such as {@link GeolocationPositionProvider}) for automatic location updates. The marker itself implements the {@link PositionProvider} interface, allowing it to be used as a reactive location source for features like {@link ReactiveRoute}.
 *
 * When configured with a position provider, the marker will automatically update its position and notify subscribers when the underlying position changes. When configured with a static position, the position can be updated manually by setting the {@link position} property.
 */
declare class UserLocationMarker implements PositionProvider {
    #private;
    /**
     * Creates a new user location marker.
     *
     * @param positionOrProvider - The position of the marker, or a position provider. Pass `null` to create a marker with no position that you can update later.
     */
    constructor(positionOrProvider?: null | Position | PositionProvider);
    /**
     * The current position that the user location marker is displaying.
     *
     * @remarks
     *
     * If there is no position available, `null` is returned and the user location marker isn't shown. Setting this property will clear the position provider if one is set.
     */
    get position(): Position | null;
    set position(newValue: Position | null);
    /**
     * The current position of the marker.
     *
     * @remarks
     *
     * A `null` value indicates that the position is not available.
     */
    get currentPosition(): Position | null;
    /**
     * The current position provider that the user location marker is subscribed to, or `null` if one isn't set.
     *
     * @remarks
     *
     * Setting the position provider will immediately update the current position. If the position provider is set to `null`, the marker's position will also be cleared. Use {@link clearPositionProvider} to clear the position provider without clearing the current position.
     */
    get positionProvider(): PositionProvider | null;
    set positionProvider(newValue: PositionProvider | null);
    /**
     * Clears the position provider without clearing the current position.
     */
    clearPositionProvider(): void;
    /**
     * The fill color of the marker.
     */
    get fillColor(): string;
    set fillColor(newColor: string);
    /**
     * Subscribes to position updates.
     *
     * @remarks
     *
     * The callback function is not called until the position provider produces a new position: use {@link currentPosition} to get the current position.
     *
     * @param callback - The callback to call when the position changes.
     * @returns A function to unsubscribe from the position updates.
     */
    subscribeToPosition(callback: (position: Position | null) => void): () => void;
}

/**
 * The possible modes for determining the colour transformation phase used by a {@link MapView}.
 */
type ColorTransformationMode = ColorTransformationModeFixed | ColorTransformationModePrefersColorScheme | ColorTransformationModeSolarAltitude | ColorTransformationModeTimeOfDay;
/**
 * The colour transformation phase is a fixed value between 0 (day) and 1 (night).
 */
interface ColorTransformationModeFixed {
    kind: "fixed";
    phase: number;
}
/**
 * The colour transformation phase is driven by the user's preferred colour scheme ({@link https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-color-scheme | `prefers-color-scheme`}).
 *
 * @remarks
 *
 * The map view listens for changes to the user's preferred colour scheme and updates the colour transformation phase accordingly.
 */
interface ColorTransformationModePrefersColorScheme {
    kind: "prefersColorScheme";
    /**
     * The colour transformation phase to use when the user has not specified a preferred colour scheme.
     */
    unspecified: number;
    /**
     * The colour transformation phase to use when the user has specified a light colour scheme.
     */
    light: number;
    /**
     * The colour transformation phase to use when the user has specified a dark colour scheme.
     */
    dark: number;
}
/**
 * The colour transformation phase is calculated from the sun's altitude angle (in radians) at the centre of the map.
 *
 * @remarks
 *
 * Below `min` the phase is 1 (full night); above `max` it is 0 (full day); in between it interpolates linearly. Typical values use ±5° in radians (≈ ±0.0872665).
 */
interface ColorTransformationModeSolarAltitude {
    kind: "solarAltitude";
    /**
     * The solar altitude angle in radians at which the phase becomes 1 (full night).
     */
    min: number;
    /**
     * The solar altitude angle in radians at which the phase becomes 0 (full day).
     */
    max: number;
    /**
     * Optional time source. Called each time the phase is re-evaluated; if omitted, the current wall clock is used and the map re-evaluates the phase every 2 seconds. Supplying this disables the automatic 2-second refresh — set {@link MapView.colorTransformationModeOverride} again whenever the playback time advances.
     */
    now?: () => Date;
}
/**
 * The colour transformation phase is driven by the time of day at a given IANA time zone.
 */
interface ColorTransformationModeTimeOfDay {
    kind: "timeOfDay";
    /**
     * The hour of day (0–24) at which the phase transitions from 1 (night) to 0 (day).
     */
    morning: number;
    /**
     * The hour of day (0–24) at which the phase transitions from 0 (day) to 1 (night).
     */
    evening: number;
    /**
     * The duration of each transition, in hours.
     */
    duration: number;
    /**
     * The IANA time zone identifier (e.g. `"Europe/London"`).
     */
    timeZone: string;
    /**
     * Optional time source. Called each time the phase is re-evaluated; if omitted, the current wall clock is used. Provide this to drive the phase from a playback timeline, a scrubber, or any synthetic clock.
     */
    now?: () => Date;
}

/**
 * The possible modes for determining the intensity of the night-mode lighting effects.
 */
type LightsMode = LightsModeFixed | LightsModeColorTransformationPhaseRange;
/**
 * The lighting effects are partially enabled at a fixed intensity between 0 and 1.
 */
interface LightsModeFixed {
    kind: "fixed";
    intensity: number;
}
/**
 * The lighting effects are applied only when the current colour transformation phase falls within the given range.
 */
interface LightsModeColorTransformationPhaseRange {
    kind: "colorTransformationPhaseRange";
    min: number;
    max: number;
}

/**
 * A value that can vary by locale, such as the name of a building.
 *
 * @remarks
 *
 * The {@link value} property resolves the most appropriate value for the user's preferred languages.
 */
declare class Localized<T> {
    #private;
    private constructor();
    /**
     * The value appropriate for the user's preferred locale, falling back to any available locale if a preferred one isn't available.
     */
    get value(): T;
}

/**
 * A distinct floor or storey within a {@link Building} that can be displayed on the map.
 *
 * @hideconstructor
 */
declare class BuildingLevel {
    #private;
    private constructor();
    /**
     * The unique identifier for this level.
     */
    readonly id: string;
    /**
     * The complete localised display name of the level.
     */
    readonly name: Localized<string>;
    /**
     * A shortened localised display name suitable for compact UI elements.
     */
    readonly abbreviatedName: Localized<string>;
    /**
     * The vertical position of this level relative to ground level, where 0 is the ground floor, positive values are above ground, and negative values are below ground.
     */
    readonly floorNumber: number;
}
/**
 * A multi-level structure on the map that can be focused and explored by users.
 *
 * @remarks
 *
 * Buildings are defined by the map data. Use {@link MapView.showLevel} to display one of a building's levels.
 *
 * @hideconstructor
 */
declare class Building {
    #private;
    private constructor();
    /**
     * The unique identifier for this building.
     */
    readonly id: string;
    /**
     * The localised display name of the building.
     */
    readonly name: Localized<string>;
    /**
     * The collection of floors or storeys that make up this building.
     */
    readonly levels: BuildingLevel[];
}

/**
 * The type of an `addEventListener` or `removeEventListener` that knows the type of each event in `Events`.
 */
interface EventListenerMethod<Events, Options> {
    <Type extends keyof Events>(type: Type, listener: (event: Events[Type]) => void, options?: boolean | Options): void;
    (type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | Options): void;
}

/**
 * A mouse event which occurs on the {@link MapView}.
 */
declare class MapMouseEvent extends MouseEvent {
    private constructor();
    /**
     * The {@link Coordinates} which correspond to the event.
     *
     * @category Map-specific Properties
     */
    coordinates: Coordinates | null;
    /**
     * The {@link MapPoint} which corresponds to the event.
     *
     * @category Map-specific Properties
     */
    mapPoint: MapPoint | null;
}

/**
 * The properties that can be used to adjust the camera.
 */
interface MoveCameraOptions {
    /**
     * The new position of the camera.
     */
    position?: Coordinates | MapPoint;
    /**
     * The new heading of the camera, in degrees relative to true north.
     */
    heading?: number;
    /**
     * The new tilt angle of the camera, in degrees.
     *
     * @remarks
     *
     * A tilt of 0° looks straight down at the map, while larger angles tilt the camera towards the horizon. The value is clamped to the range 0°–45°.
     */
    tilt?: number;
    /**
     * The new span of the camera in metres.
     *
     * @remarks
     *
     * The span adjusts the camera's zoom level such that a circle on the ground with this diameter would fit neatly on the screen. In other words, this is the physical distance between the edges of the screen in the smaller axis.
     *
     * This should not be specified at the same time as the {@link mapSpan} property.
     */
    span?: number;
    /**
     * The new span of the camera in map units.
     *
     * @remarks
     *
     * The span adjusts the camera's zoom level such that a circle on the ground with this diameter would fit neatly on the screen. In other words, this is the distance in map units between the edges of the screen in the smaller axis.
     *
     * This should not be specified at the same time as the {@link span} property.
     */
    mapSpan?: number;
    /**
     * Additional insets around the edges of the map view in CSS pixels after accounting for the span.
     *
     * @remarks
     *
     * If specified, this property will apply an additional factor to the camera's zoom, such that there is an additional margin around the specified span.
     *
     * If neither a {@link span} or {@link mapSpan} is specified, the camera's current span is used, and the camera will zoom out slightly to account for the specified insets.
     */
    insets?: number;
    /**
     * Whether the changes to the camera are animated.
     *
     * @defaultValue `false`
     */
    animated?: boolean;
}
/**
 * The events a {@link MapView} fires, and the type of each.
 */
interface MapViewEventMap {
    camerachange: Event;
    click: MapMouseEvent;
    dblclick: MouseEvent;
    buildingfocus: CustomEvent<{
        building: Building;
    }>;
    buildingunfocus: CustomEvent<{
        building: Building;
    }>;
    leveltransitionstart: Event;
    leveltransitionend: Event;
}
/**
 * An interactive instance of a map attached to the DOM.
 *
 * @remarks
 *
 * Call {@link Map.attach} to create instances of this class.
 *
 * @fires MapView#camerachange - Fired when the camera position, heading, or span changes.
 * @fires MapView#click - Fired when the user clicks on the map. The event is a {@link MapMouseEvent} with map coordinates.
 * @fires MapView#dblclick - Fired when the user double-clicks on the map. The event is a standard MouseEvent.
 * @fires MapView#buildingfocus - Fired when a building enters the camera's area of influence. The event is a CustomEvent whose `detail.building` is the {@link Building}.
 * @fires MapView#buildingunfocus - Fired when a building leaves the camera's area of influence. The event is a CustomEvent whose `detail.building` is the {@link Building}.
 * @fires MapView#leveltransitionstart - Fired when the map starts animating between building levels.
 * @fires MapView#leveltransitionend - Fired when the map finishes animating between building levels.
 */
declare class MapView extends EventTarget {
    private constructor();
    #private;
    /**
     * Calls the listener whenever the map view fires the event. See {@link MapViewEventMap} for its events.
     */
    addEventListener: EventListenerMethod<MapViewEventMap, AddEventListenerOptions>;
    /**
     * Stops calling a listener added with {@link addEventListener}.
     */
    removeEventListener: EventListenerMethod<MapViewEventMap, EventListenerOptions>;
    /**
     * Whether the shift or control key needs to be held down for mouse wheel events to affect the map view.
     *
     * If a mouse wheel event is handled by the map view, MapLayr will prevent the event's default action, stopping the browser window from scrolling. If the host web page contains custom scrolling logic, it is recommended that it checks that the event's `defaultPrevented` property is still `false` before it decides to apply that logic.
     *
     * @category Configuration
     */
    mouseWheelEventsRequireModifierKey: boolean;
    /**
     * Whether the mouse wheel zooms the map.
     *
     * If set to false, and neither the alt nor meta/command keys are held down, mouse wheel events will scroll the map instead of panning the map.
     *
     * If the control key is held down, the map always zooms in regardless of this property.
     *
     * @category Configuration
     */
    mouseWheelZoomsMap: boolean;
    /**
     * Whether the user can tilt the map, by dragging two fingers up or down, or by dragging with the shift or alt key held down.
     *
     * If set to false, the camera can still be tilted with {@link moveCamera}.
     *
     * @category Configuration
     */
    tiltGesturesEnabled: boolean;
    /**
     * Overrides the colour transformation mode configured by the map. Set to `null` to use the map's configured mode.
     *
     * @category Night Mode
     */
    get colorTransformationModeOverride(): ColorTransformationMode | null;
    set colorTransformationModeOverride(value: ColorTransformationMode | null);
    /**
     * Overrides the lights mode configured by the map. Set to `null` to use the map's configured mode.
     *
     * @category Night Mode
     */
    get lightsModeOverride(): LightsMode | null;
    set lightsModeOverride(value: LightsMode | null);
    /**
     * The resolved colour transformation mode: override → map → fixed(0).
     *
     * @category Night Mode
     */
    get colorTransformationMode(): ColorTransformationMode;
    /**
     * The resolved lights mode: override → map → fixed(1).
     *
     * @category Night Mode
     */
    get lightsMode(): LightsMode;
    /**
     * The current colour transformation phase, between 0 (day) and 1 (night), derived from the resolved {@link colorTransformationMode}.
     *
     * @category Night Mode
     */
    get colorTransformationPhase(): number;
    /**
     * Detaches this map view from its container element.
     *
     * @remarks
     *
     * Once a map view is detached, it can no longer be useful and any remaining references to it should be removed to allow the garbage collector to deallocate it.
     *
     * @category Removing from Page
     */
    detach(): void;
    /**
     * Adjusts the camera using the specified options with an optional animation.
     *
     * @param options - The new properties of the camera. A missing property indicates that that property of the camera shouldn't be affected.
     *
     * @category Setting the Camera
     */
    moveCamera(options: MoveCameraOptions): void;
    /**
     * Removes any auxiliary layers being displayed.
     *
     * @remarks
     *
     * This function clears any building levels being displayed, returning the map to showing just the base terrain.
     *
     * @category Buildings
     */
    clearAuxiliaryLayers(): void;
    /**
     * Shows the specified building level inside the map view.
     *
     * @remarks
     *
     * When an upper floor is displayed, that floor and all the floors below it down to the ground floor are stacked on the map. When an underground floor is displayed, only that floor and the ground floor are shown.
     *
     * Pass `null` to stop showing a level, returning the map to the base terrain.
     *
     * @param levelId - The ID of the level to display.
     *
     * @category Buildings
     */
    showLevel(levelId: string | null): void;
    /**
     * The URL of the environment map used to light 3D models.
     *
     * @remarks
     *
     * The environment map is shared by every map and fetched lazily, only when a map provides 3D models. Assign a new value before attaching a map view to serve the file from a different location.
     *
     * @category 3D Models
     */
    static get environmentUrl(): string;
    static set environmentUrl(url: string);
    /**
     * Plays the named animation on every loaded 3D model scene which defines it.
     *
     * @remarks
     *
     * Model animations are authored into the map's 3D scenes and addressed by name. Playing an animation which is already running restarts it. Animations play once; scenes which aren't loaded when the animation is triggered are unaffected.
     *
     * @param name - The name of the animation to play.
     *
     * @category 3D Models
     */
    playAnimation(name: string): void;
    /**
     * The buildings that are in the camera's area of influence.
     *
     * @category Buildings
     */
    get focusedBuildings(): ReadonlySet<Building>;
    /**
     * Adds the given map layer to the map.
     *
     * @remarks
     *
     * The resulting map layer will appear on top of all other map layers.
     *
     * @param mapLayer - The map layer to add to the map view.
     *
     * @category Managing Map Layers
     */
    addLayer(mapLayer: MapLayer): void;
    /**
     * Removes the given map layer from the map view.
     *
     * @param mapLayer - The map layer to remove.
     *
     * @category Managing Map Layers
     */
    removeLayer(mapLayer: MapLayer): void;
    /**
     * The shapes which are drawn on the map.
     *
     * @category Shapes
     */
    get shapes(): Shape[];
    /**
     * Adds the given shape to the map.
     *
     * @remarks
     *
     * The resulting shape will be rendered on the map and updated when the shape's properties change. Shapes are drawn in the order they are added, so later shapes will appear on top.
     *
     * @param shape - The shape to add to the map view.
     *
     * @category Shapes
     */
    addShape(shape: Shape): void;
    /**
     * Removes the given shape from the map view.
     *
     * @param shape - The shape to remove.
     *
     * @category Shapes
     */
    removeShape(shape: Shape): void;
    /**
     * The user location markers which are drawn on the map.
     *
     * @category User Location Markers
     */
    get userLocationMarkers(): UserLocationMarker[];
    /**
     * Adds the given user location marker to the map.
     *
     * @remarks
     *
     * The resulting marker will be rendered on the map and updated when the map view is redrawn. Markers are drawn in the order they are added, so later markers will appear on top.
     *
     * @param marker - The user location marker to add to the map view.
     *
     * @category User Location Markers
     */
    addUserLocationMarker(marker: UserLocationMarker): void;
    /**
     * Removes the given user location marker from the map view.
     *
     * @param marker - The user location marker to remove.
     *
     * @category User Location Markers
     */
    removeUserLocationMarker(marker: UserLocationMarker): void;
    /**
     * The coordinates at the centre of the map view.
     *
     * @category Camera Properties
     */
    get coordinates(): Coordinates;
    /**
     * The map point at the centre of the map view.
     *
     * @category Camera Properties
     */
    get mapPoint(): MapPoint;
    /**
     * The heading of the camera, in degrees relative to true north.
     *
     * @category Camera Properties
     */
    get heading(): number;
    /**
     * The tilt of the camera, in degrees.
     *
     * @remarks
     *
     * A tilt of 0° looks straight down at the map, while larger angles tilt the camera towards the horizon, up to a maximum of 45°.
     *
     * @category Camera Properties
     */
    get tilt(): number;
    /**
     * The span of the map view in metres.
     *
     * @remarks
     *
     * The span represents the physical distance between the edges of the screen in the smaller axis. For example, this would be the distance between the top edge and the bottom edge of the map view for map views which were wider than they were tall.
     *
     * @category Camera Properties
     */
    get span(): number;
    /**
     * The span of the map view in map units.
     *
     * @remarks
     *
     * The map span represents the distance in map units between the edges of the screen in the smaller axis. For example, this would be the distance between the top edge and the bottom edge of the map view for map views which were wider than they were tall.
     *
     * @category Camera Properties
     */
    get mapSpan(): number;
}

/**
 * A latitude and longitude pair, along with an optional level ID to indicate what building level the coordinates correspond to.
 *
 * @remarks
 *
 * As a subclass of {@link Coordinates}, multilevel coordinates can be used anywhere coordinates are accepted.
 */
declare class MultilevelCoordinates extends Coordinates {
    /**
     * The level ID of the coordinates.
     *
     * @remarks
     *
     * If `null`, the coordinates are assumed to be outside on the ground.
     *
     * @category Configuring the Properties
     */
    levelId: string | null;
    /**
     * Creates new multilevel coordinates.
     *
     * @param latitude - The latitude in degrees.
     * @param longitude - The longitude in degrees.
     * @param levelId - The level ID, or `null` for outside on the ground.
     *
     * @category Creating Multilevel Coordinates
     */
    constructor(latitude: number, longitude: number, levelId?: string | null);
}

/**
 * A map point along with an optional level ID to indicate what building level the map point corresponds to.
 *
 * @remarks
 *
 * As a subclass of {@link MapPoint}, multilevel map points can be used anywhere map points are accepted.
 */
declare class MultilevelMapPoint extends MapPoint {
    /**
     * The level ID of the map point.
     *
     * @remarks
     *
     * If `null`, the map point is assumed to be outside on the ground.
     *
     * @category Configuring the Properties
     */
    levelId: string | null;
    /**
     * Creates a new multilevel map point.
     *
     * @param x - The x position.
     * @param y - The y position.
     * @param levelId - The level ID, or `null` for outside on the ground.
     *
     * @category Creating Multilevel Map Points
     */
    constructor(x: number, y: number, levelId?: string | null);
}

/**
 * Route-finding options.
 */
interface RouteOptions {
    /**
     * Routes will avoid paths that have any of the flags declared here.
     */
    avoidFlags?: string[] | Set<string>;
}
/**
 * A path from an origin to a destination.
 */
declare class Route {
    /**
     * The geographic information of the route.
     *
     * @remarks
     *
     * A route's path can be added to a {@link Shape} for display on the map.
     */
    path: Path;
    /**
     * The total distance of the route in metres.
     */
    distance: number;
    /**
     * Creates a new route.
     *
     * @param path - The path of the route.
     * @param distance - The total distance in metres of the route.
     */
    constructor(path: Path, distance: number);
}

/**
 * A reactive route that automatically updates when the origin position changes.
 *
 * @remarks
 *
 * This class manages route calculation and provides notifications when the route changes. Multiple shapes can subscribe to the same reactive route to share calculation results.
 *
 * The route only subscribes to position updates when there are active subscribers, automatically cleaning up when no longer needed.
 */
declare class ReactiveRoute implements PathProvider {
    private constructor();
    #private;
    /**
     * The current route, or null if no route is available.
     */
    get currentRoute(): Route | null;
    /**
     * The current path, or an empty path if no route is available.
     */
    get currentPath(): Path | null;
    /**
     * Subscribe to route updates.
     *
     * @param callback - Called when the route changes
     * @returns Unsubscribe function
     */
    subscribeToRoute(callback: (route: Route | null) => void): () => void;
    /**
     * Subscribe to path updates (PathProvider implementation).
     *
     * @param callback - Called when the path changes
     * @returns Unsubscribe function
     */
    subscribeToPath(callback: (path: Path | null) => void): () => void;
}

/**
 * A location that can be used as the origin or a destination of a route.
 */
type RouteLocation = Coordinates | MapPoint | MultilevelCoordinates | MultilevelMapPoint;
/**
 * A stylised map which can be added to a web page one or more times.
 *
 * You must call the {@link attach} method to actually show an interactive map on a web page.
 */
declare class Map {
    private constructor();
    #private;
    /**
     * Creates a `Map` instance using the given ID.
     */
    static managed(id: string): Promise<Map>;
    /**
     * Creates a {@link MapView} based on this map, adding it to the specified element.
     *
     * @remarks
     *
     * The resulting map view will fill the container element specified, and automatically resize with it.
     *
     * This function can be called multiple times. Note that some browsers (especially on mobile devices) cannot display more than one map view simultaneously.
     *
     * @param element - The element to add the map to.
     * @returns The new {@link MapView} contained within the specified element.
     *
     * @category Adding to Page
     */
    attach(element: HTMLElement): MapView;
    /**
     * The set of buildings on the map, each of which defines a number of levels.
     *
     * @category Buildings
     */
    get buildings(): readonly Building[];
    /**
     * Returns the building and level for the given level ID, or `null` if no building contains a level with that ID.
     *
     * @param levelId - The ID of the level to find.
     *
     * @category Buildings
     */
    buildingAndLevelForLevelId(levelId: string): {
        building: Building;
        level: BuildingLevel;
    } | null;
    /**
     * Calculates the route from one location to one or more destination locations.
     *
     * @remarks
     *
     * The routing information is lazily-downloaded the first time this method is called. Once the download is complete, subsequent routes will be calculated instantaneously.
     *
     * Calculating routes from the same origin with the same options repeatedly has a special optimisation: this allows e.g. finding the distance from the user's location to a list of POIs to perform quite quickly. This optimisation is reset each time the origin or route options changes.
     *
     * @param origin - The starting position of the route as some coordinates or a map point. Multilevel variants can be provided to start the route on a building level.
     * @param destination - The destination of the route as some coordinates or a map point. Multilevel variants can be provided to terminate the route on a building level. An `Iterable` returning multiple instances of these types can be provided instead, which causes the route to terminate at the closest (via the paths) destination.
     * @param options - Optional route options which can be used to customise the final route.
     *
     * @returns {Route} The route between the specified origin and the (closest) destination.
     *
     * @throws Will throw an error if the routing information can't be loaded, or if a route is unavailable for the chosen origin and destination.
     *
     * @category Calculating Routes
     */
    calculateRoute(origin: RouteLocation, destination: RouteLocation | Iterable<RouteLocation>, options?: RouteOptions): Promise<Route>;
    /**
     * Creates a reactive route that automatically updates when the origin position changes.
     *
     * @remarks
     *
     * The reactive route will automatically recalculate when the origin location changes. Multiple shapes can subscribe to the same reactive route to share calculation results.
     *
     * @param origin - The position provider (e.g., user location marker)
     * @param destination - The destination coordinates or map point. Multilevel variants can be provided to terminate the route on a building level. An `Iterable` returning multiple instances of these types can be provided instead, which causes the route to terminate at the closest (via the paths) destination.
     * @param options - Optional route calculation options
     *
     * @returns A reactive route instance
     *
     * @category Calculating Routes
     */
    createReactiveRoute(origin: PositionProvider, destination: RouteLocation | Iterable<RouteLocation>, options?: RouteOptions): ReactiveRoute;
}

/**
 * Options to configure an annotation.
 */
interface AnnotationOptions {
    /**
     * The position of the annotation.
     *
     * @remarks
     *
     * A multilevel variant ({@link MultilevelCoordinates} or {@link MultilevelMapPoint}) binds the annotation to a building level: it is only displayed while that level is being shown via {@link MapView.showLevel}. A plain {@link Coordinates} or {@link MapPoint} belongs to the base map and is hidden while an elevated floor is shown.
     */
    position: Coordinates | MapPoint;
    /**
     * A factory which generates an HTML element to represent the annotation. The element will be added to the DOM.
     *
     * @remarks
     *
     * Nodes may be created lazily by the annotation layer.
     */
    node: () => HTMLElement;
    /**
     * The proportional anchor point of the element.
     *
     * @defaultValue `{ x: 0.5, y: 0.5 }`
     *
     * @see {@link Annotation.anchor}
     */
    anchor?: {
        x: number;
        y: number;
    };
    /**
     * The relative anchor point of the element in CSS pixels.
     *
     * @defaultValue `{ x: 0, y: 0 }`
     *
     * @see {@link Annotation.anchorOffset}
     */
    anchorOffset?: {
        x: number;
        y: number;
    };
}
/**
 * The events an {@link Annotation} fires, and the type of each.
 */
interface AnnotationEventMap {
    click: MouseEvent;
}
/**
 * A single annotation.
 *
 * @fires Annotation#click - Fired when the user clicks on the annotation.
 */
declare class Annotation extends EventTarget {
    #private;
    /**
     * Calls the listener whenever the annotation fires the event. See {@link AnnotationEventMap} for its events.
     */
    addEventListener: EventListenerMethod<AnnotationEventMap, AddEventListenerOptions>;
    /**
     * Stops calling a listener added with {@link addEventListener}.
     */
    removeEventListener: EventListenerMethod<AnnotationEventMap, EventListenerOptions>;
    /**
     * Creates an annotation with the provided options.
     *
     * @param options - The options to apply to the new annotation.
     *
     * @category Creating Annotations
     */
    constructor(options: AnnotationOptions);
    /**
     * The position of the annotation.
     *
     * @remarks
     *
     * The position can be a {@link Coordinates} or {@link MapPoint}, or a multilevel variant to bind the annotation to a building level.
     *
     * Updating this value will affect the annotation on the screen.
     *
     * @category Configuring Annotations
     */
    get position(): Coordinates | MapPoint;
    set position(newValue: Coordinates | MapPoint);
    /**
     * The proportional anchor point of the element.
     *
     * @remarks
     *
     * A value of `{ x: 0, y: 0 }` would render the annotation such that the top-left of its bounding box would be at the specified position.
     *
     * Updating this value will affect the annotation on the screen.
     *
     * @category Configuring Layout
     */
    get anchor(): {
        x: number;
        y: number;
    };
    set anchor(newValue: {
        x: number;
        y: number;
    });
    /**
     * The relative anchor point of the element in CSS pixels.
     *
     * @remarks
     *
     * The anchor offset is applied additionally to the {@link anchor}.
     *
     * Updating this value will affect the annotation on the screen.
     *
     * @category Configuring Layout
     */
    get anchorOffset(): {
        x: number;
        y: number;
    };
    set anchorOffset(newValue: {
        x: number;
        y: number;
    });
}

/**
 * A map layer which displays annotations.
 */
declare class AnnotationLayer extends MapLayer {
    #private;
    /**
     * Creates an annotation layer.
     *
     * @category Creating Annotation Layers
     */
    constructor();
    /**
     * Adds the given annotation(s) to the layer.
     *
     * @param annotations - One or more annotations to add.
     *
     * @category Managing Annotations
     */
    add(...annotations: Annotation[]): void;
    /**
     * Removes the given annotation(s) from the map view.
     *
     * @param annotations - One or more annotations to remove.
     *
     * @category Managing Annotations
     */
    remove(...annotations: Annotation[]): void;
}

/**
 * A position provider that uses the browser's Geolocation API to provide the user's current location.
 */
declare class GeolocationPositionProvider implements PositionProvider {
    #private;
    /**
     * Creates a new geolocation position provider.
     *
     * @param options - Options for the geolocation API. Defaults to high accuracy with a 10-second timeout.
     */
    constructor(options?: PositionOptions);
    /**
     * The current position from the geolocation API.
     */
    get currentPosition(): Position | null;
    /**
     * Subscribes to position updates from the geolocation API.
     *
     * @param callback - The callback to call when the position changes.
     * @returns A function to unsubscribe from the position updates.
     */
    subscribeToPosition(callback: (position: Position | null) => void): () => void;
}

export { Annotation, AnnotationLayer, Building, BuildingLevel, Coordinates, GeolocationPositionProvider, Map, MapLayer, MapMouseEvent, MapPoint, MapView, MultilevelCoordinates, MultilevelMapPoint, Path, ReactiveRoute, Route, Shape, UserLocationMarker };
export type { AnnotationEventMap, AnnotationOptions, ColorTransformationMode, ColorTransformationModeFixed, ColorTransformationModePrefersColorScheme, ColorTransformationModeSolarAltitude, ColorTransformationModeTimeOfDay, LightsMode, LightsModeColorTransformationPhaseRange, LightsModeFixed, MapViewEventMap, MoveCameraOptions, PathProvider, Position, PositionProvider, RouteLocation, RouteOptions };
export as namespace maplayr;
