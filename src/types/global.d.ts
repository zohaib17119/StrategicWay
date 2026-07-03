export interface ILocation {
    type: "Point",
    coordinates: [number, number],
    formattedAddress: string | null,
    street: string | null,
    zipcode: string | null,
    city: string | null,
    state: string | null,
    country: string | null,
}


export interface IImageDimension {
    width: number,
    height: number
}

declare global {
  interface Window {
    tinymce: any;
  }
}