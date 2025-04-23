# MapLayr

*MapLayr* for web is a library for displaying interactive maps using WebGL.

# Usage

To load MapLayr into your HTML page, add a `<script>` tag, pointing to the MapLayr script:

```html
<script async src="http://cdn.attractions.io/frameworks/maplayr-web/v0.2/maplayr.js"></script>
```

The library is not large, but the `async` attribute is used anyway to prevent the browser from pausing rendering of the rest of your content while the script is downloaded.

To display a map on your page, you'll need to create a `<div>` element to contain it:

```html
<style>
	#map {
		width: 500px;
		height: 300px;
	}
</style>

<div id="map"></div>
```

You're free to size this container element as desired, the included CSS is just an example. The map will fill the contents of the container, even if the container is resized later.

Before a map can be displayed in the container, your specific map must be loaded. This should be done inside an asynchronous function not before the container has been added to the DOM and the MapLayr script has been made available, for example in the `window`'s `load` event:

```js
addEventListener("load", async () => {
	const map = await maplayr.Map.managed("YOUR_MAP_ID");
});
```

The `Map` provides information to MapLayr about the bounds of the map, where the tiles can be found, and other metadata.

It can also be used to create `MapView`s, which display the map inside a container:

```js
const container = document.getElementById("map");
const mapView = map.attach(container);
``` 

This will immediately cause the interactive map to appear.

## Adding Annotations

Annotations can be added to an `AnnotationLayer`, of which one or more can be added to the map view.

First, create your annotation layer, and add it to the map view:

```js
const layer = new maplayr.AnnotationLayer();
mapView.addLayer(layer);
```

Annotations consist of at least a coordinate and a "factory" function which generates a DOM element representing that annotation. When the annotation is added to the layer, MapLayr will call the function and place the resulting element on top of the map, keeping its position locked to the specified coordinates.

CSS for the annotations:

```css
.annotation {
	padding: 2px 8px;
	border-radius: 8px;
	box-shadow: 0 2px 4px rgb(0 0 0 / 0.5);
	background-color: rgb(43 96 166);
	font-family: sans-serif;
	color: white;
}
```

Creating the annotations and adding them to the layer:

```js
const pointsOfInterest = [{
	"name": "Shipwreck Restaurant",
	"location": new maplayr.Coordinates(36.69427, -6.41905)
},
{
	"name": "Mystical Waters",
	"location": new maplayr.Coordinates(36.69035, -6.40912)
},
{
	"name": "Underwater Kingdom",
	"location": new maplayr.Coordinates(36.69878, -6.41632)
}];

for (const poi of pointsOfInterest) {
	const annotation = new maplayr.Annotation({
		position: poi.location,
		node() {
			const container = document.createElement("div");
			container.className = "annotation";
			container.textContent = poi.name;
			
			return container;
		}
	});
	
	layer.add(annotation);
}
```

The contents of the annotation can be anything, and changes in annotation state can even be animated.

By default, the annotation is positioned such that its very centre is at the specified coordinates. This can be adjusted with the `anchor` property of the annotation, which is an object with an `x` and `y` property representing the relative distance of the annotation's anchor point from its top-left corner. A value of `{ x: 0, y: 0 }` positions the annotation such that its anchor is in the top-left, while a value of `{ x: 1, y: 1 }` positions it at the bottom-right. The default value is `{ x: 0.5, y: 0.5 }`. The property `anchorOffset` adds an additional offset in CSS pixels. The default value is `{ x: 0, y: 0 }`.

## Moving the Map

The map view provides a method, `moveCamera`, which can be used to adjust the properties of the camera. It takes a single object with a number of properties:

- `position`: The coordinates of the camera (which would appear in the centre of the map).
- `heading`: The heading of the camera in degrees relative to true north. A value of 0, for example, orients north upwards, while a value of 90 orients east as upwards.
- `span`: The distance in metres on the map from the top of the frame to the bottom, or from the left of the frame to right: whichever is smaller.
- `insets`: An additional amount of space in CSS pixels around the frame of the map after the span has been taken into account. Specifying a positive number causes the map to zoom out further than what the span by itself would achieve.
- `animated`: If `true`, animates the transition.

All of the parameters are optional. If left out, that part of the camera is unadjusted from its current position.
