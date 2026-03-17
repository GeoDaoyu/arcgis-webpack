import Map from "@arcgis/core/Map";
import SceneView from "@arcgis/core/views/SceneView";
import "@arcgis/core/assets/esri/themes/light/main.css";
import "./styles.css";

const map = new Map({});

const view = new SceneView({
  container: "viewDiv",
  map: map,
  center: [116.397428, 39.90923],
  zoom: 12,
});
