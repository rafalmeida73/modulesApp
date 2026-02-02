import { ViewProps } from "react-native";

export type DataEventPayload = {
  data: any;
};

export type GalaxiesViewProps = {
  greeting?: string;
} & ViewProps;
