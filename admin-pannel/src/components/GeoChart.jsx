import { ResponsiveChoropleth } from "@nivo/geo";
import { tokens } from "../config/theme";
import { useTheme } from "@mui/material";
import { geoFeatures } from "../data/MockGeoFeatures";
import { geoData } from "../data/MockGeoValues";
const GeoChart = ({ isDashboard = false }) => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  return (
    <ResponsiveChoropleth /* or Choropleth for fixed dimensions */
      data={geoData}
      features={geoFeatures.features}
      margin={{ top: 0, right: 0, bottom: 0, left: 0 }}
      colors="nivo"
      domain={[0, 1000000]}
      unknownColor={colors.grey[600]}
      label="properties.name"
      projectionScale={isDashboard ? 40 : 150}
      projectionTranslation={isDashboard ? [0.49, 0.6] : [0.5, 0.5]}
      projectionRotation={[0, 0, 0]}
      valueFormat=".2s"
      enableGraticule={true}
      graticuleLineColor="#dddddd"
      borderWidth={0.5}
      borderColor="#152538"
      legends={
        isDashboard
          ? []
          : [
              {
                anchor: "bottom-left",
                direction: "column",
                justify: true,
                translateX: 20,
                translateY: -100,
                itemsSpacing: 0,
                itemWidth: 94,
                itemHeight: 18,
                itemDirection: "left-to-right",
                itemTextColor: "#444444",
                itemOpacity: 0.85,
                symbolSize: 18,
              },
            ]
      }
    />
  );
};
export default GeoChart;
