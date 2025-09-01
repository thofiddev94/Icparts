declare module "@glidejs/glide/dist/glide.esm" {
    interface GlideBreakpoints {
      [key: number]: Partial<GlideOptions>;
    }
  
    export interface GlideOptions {
      type?: "slider" | "carousel";
      startAt?: number;
      perView?: number;
      focusAt?: number | "center";
      gap?: number;
      autoplay?: number | boolean;
      hoverpause?: boolean;
      keyboard?: boolean;
      bound?: boolean;
      swipeThreshold?: number | boolean;
      dragThreshold?: number | boolean;
      perTouch?: number | boolean;
      touchRatio?: number;
      touchAngle?: number;
      animationDuration?: number;
      rewind?: boolean;
      rewindDuration?: number;
      animationTimingFunc?: string;
      direction?: "ltr" | "rtl";
      breakpoints?: GlideBreakpoints;
      peek?: number | { before: number; after: number };
    }
  
    const Glide: {
      new (selector: string | Element, options?: Partial<GlideOptions>): {
        mount(): void;
        destroy(): void;
        go(pattern: string): void;
        on(event: string, callback: Function): void;
        off(event: string): void;
      };
    };
  
    export default Glide;
  }
  