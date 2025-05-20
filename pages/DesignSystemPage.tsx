import React from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { ScrollArea } from "../components/ui/scroll-area";
import { ColorSwatch } from "../components/design-system/ColorSwatch";
import { TypographyShowcase } from "../components/design-system/Typography";
import { ComponentShowcase } from "../components/design-system/ComponentShowcase";

export function DesignSystemPage() {
  return (
    <Tabs defaultValue="colors" className="space-y-6">
      <TabsList className="grid grid-cols-3 md:w-[400px]">
        <TabsTrigger value="colors">Colors</TabsTrigger>
        <TabsTrigger value="typography">Typography</TabsTrigger>
        <TabsTrigger value="components">Components</TabsTrigger>
      </TabsList>

      {/* Colors */}
      <TabsContent value="colors" className="space-y-6">
        <div>
          <h2>Color Palette</h2>
          <p className="text-muted-foreground">
            Forest-inspired color palette with earthy greens and natural tones
          </p>
        </div>

        <div className="space-y-8">
          <div className="space-y-4">
            <h3>Main Colors</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
              <ColorSwatch color="var(--primary)" name="Primary" hex="#303C04" />
              <ColorSwatch color="var(--secondary)" name="Secondary" hex="#4A5D0C" />
              <ColorSwatch color="var(--accent)" name="Accent" hex="#7a8b38" />
              <ColorSwatch color="var(--muted)" name="Muted" hex="#e8eedb" />
              <ColorSwatch color="var(--destructive)" name="Destructive" hex="#9b2c2c" />
            </div>
          </div>

          <div className="space-y-4">
            <h3>Background Colors</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
              <ColorSwatch color="var(--background)" name="Background" hex="#f8f9f3" />
              <ColorSwatch color="var(--card)" name="Card" hex="#ffffff" />
              <ColorSwatch color="var(--popover)" name="Popover" hex="#ffffff" />
              <ColorSwatch color="var(--input-background)" name="Input" hex="#f3f5eb" />
            </div>
          </div>

          <div className="space-y-4">
            <h3>Text Colors</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
              <ColorSwatch color="var(--foreground)" name="Foreground" hex="#1a2101" />
              <ColorSwatch color="var(--card-foreground)" name="Card Text" hex="#1a2101" />
              <ColorSwatch color="var(--muted-foreground)" name="Muted Text" hex="#5a6851" />
              <ColorSwatch color="var(--accent-foreground)" name="Accent Text" hex="#ffffff" />
            </div>
          </div>

          <div className="space-y-4">
            <h3>Chart Colors</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
              <ColorSwatch color="var(--chart-1)" name="Chart 1" hex="#303C04" />
              <ColorSwatch color="var(--chart-2)" name="Chart 2" hex="#4A5D0C" />
              <ColorSwatch color="var(--chart-3)" name="Chart 3" hex="#7a8b38" />
              <ColorSwatch color="var(--chart-4)" name="Chart 4" hex="#a9bd6e" />
              <ColorSwatch color="var(--chart-5)" name="Chart 5" hex="#5d4037" />
            </div>
          </div>
        </div>
      </TabsContent>

      {/* Typography */}
      <TabsContent value="typography" className="space-y-6">
        <div>
          <h2>Typography</h2>
          <p className="text-muted-foreground">
            Consistent typography with clear hierarchy for forest-themed applications
          </p>
        </div>

        <TypographyShowcase />
      </TabsContent>

      {/* Components */}
      <TabsContent value="components" className="space-y-6">
        <div>
          <h2>Components</h2>
          <p className="text-muted-foreground">
            A collection of UI components styled with our forest design system
          </p>
        </div>

        <ScrollArea className="h-[calc(100vh-200px)] pr-4">
          <ComponentShowcase />
        </ScrollArea>
      </TabsContent>
    </Tabs>
  );
}