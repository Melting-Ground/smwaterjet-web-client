export interface RouteType {
  path: string;
  label: string;
}
export type RouteCategoryType = {
  title: string;
  directLink?: boolean;
  routes: RouteType[];
};
