
import React, { useState } from 'react';
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Checkbox } from "../ui/checkbox";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Badge } from "../ui/badge";
import { Separator } from "../ui/separator";
import { Switch } from "../ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../ui/card";
import { ForestSwitch } from "./ForestSwitch";
import { ForestInput } from "./ForestInput";
import { ForestSelect, ForestSelectItem } from "./ForestSelect";
import { Chip } from "./Chip";
import { ChipGroup } from "./ChipGroup";
import { Store, Warehouse, Home, Car, Briefcase } from "lucide-react";

export const ComponentShowcase: React.FC = () => {
  const [checked, setChecked] = useState(false);
  const [switchOn, setSwitchOn] = useState(false);
  const [selectedChip, setSelectedChip] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const categoryOptions = [
    { id: 'retail', label: 'Retail', icon: <Store size={18} /> },
    { id: 'manufacturing', label: 'Manufacturing', icon: <Warehouse size={18} /> },
    { id: 'service', label: 'Service', icon: <Briefcase size={18} /> },
    { id: 'transport', label: 'Transport', icon: <Car size={18} /> },
    { id: 'realty', label: 'Real Estate', icon: <Home size={18} /> },
  ];

  return (
    <div className="space-y-12">
      {/* Form Controls */}
      <div className="space-y-4">
        <h3>Form Controls</h3>
        <Separator />
        
        <div className="space-y-8">
          {/* Input Fields */}
          <div className="space-y-2">
            <h4>Input Fields</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-4">
                <div>
                  <h5 className="mb-2 text-sm text-muted-foreground">Standard Input</h5>
                  <div className="space-y-2">
                    <Label htmlFor="default">Default Input</Label>
                    <Input id="default" placeholder="Enter text here" />
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <div>
                  <h5 className="mb-2 text-sm text-muted-foreground">Disabled Input</h5>
                  <div className="space-y-2">
                    <Label htmlFor="disabled">Disabled Input</Label>
                    <Input id="disabled" placeholder="Disabled input" disabled />
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6">
              <h5 className="mb-2">Forest Input with Internal Label</h5>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="mb-2 text-xs text-muted-foreground">Default State - Hover to see shadow effect</h5>
                  <ForestInput
                    label="Email Address"
                    placeholder="john@example.com"
                  />
                </div>
                
                <div>
                  <h5 className="mb-2 text-xs text-muted-foreground">Focus State - Click to see white background</h5>
                  <ForestInput
                    label="Password"
                    type="password"
                    required
                    placeholder="Enter your password"
                  />
                </div>
                
                <div>
                  <h5 className="mb-2 text-xs text-muted-foreground">Disabled State</h5>
                  <ForestInput
                    label="Disabled Input"
                    disabled
                    placeholder="This input is disabled"
                  />
                </div>
                
                <div>
                  <h5 className="mb-2 text-xs text-muted-foreground">Error State</h5>
                  <ForestInput
                    label="With Error"
                    error="This field is required"
                    placeholder="Enter a value"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Select / Dropdown */}
          <div className="space-y-2">
            <h4>Dropdown</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h5 className="mb-2 text-sm text-muted-foreground">Standard Select</h5>
                <div className="max-w-xs">
                  <Label htmlFor="standard-select" className="mb-1 block">Tree Type</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select an option" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pine">Pine</SelectItem>
                      <SelectItem value="oak">Oak</SelectItem>
                      <SelectItem value="maple">Maple</SelectItem>
                      <SelectItem value="birch">Birch</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div>
                <h5 className="mb-2 text-sm text-muted-foreground">Disabled Select</h5>
                <div className="max-w-xs">
                  <Label htmlFor="disabled-select" className="mb-1 block">Tree Type (Disabled)</Label>
                  <Select disabled>
                    <SelectTrigger>
                      <SelectValue placeholder="Select is disabled" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pine">Pine</SelectItem>
                      <SelectItem value="oak">Oak</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
              
            <div className="mt-6">
              <h5 className="mb-2">Forest Select with Internal Label</h5>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="mb-2 text-xs text-muted-foreground">Default State - Hover to see shadow effect</h5>
                  <ForestSelect label="Tree Species" placeholder="Select a tree species">
                    <ForestSelectItem value="pine">Pine</ForestSelectItem>
                    <ForestSelectItem value="oak">Oak</ForestSelectItem>
                    <ForestSelectItem value="maple">Maple</ForestSelectItem>
                    <ForestSelectItem value="birch">Birch</ForestSelectItem>
                  </ForestSelect>
                </div>
                
                <div>
                  <h5 className="mb-2 text-xs text-muted-foreground">Required Field</h5>
                  <ForestSelect 
                    label="Forest Region" 
                    placeholder="Select a region"
                    required
                  >
                    <ForestSelectItem value="boreal">Boreal Forest</ForestSelectItem>
                    <ForestSelectItem value="temperate">Temperate Forest</ForestSelectItem>
                    <ForestSelectItem value="tropical">Tropical Forest</ForestSelectItem>
                    <ForestSelectItem value="mediterranean">Mediterranean Forest</ForestSelectItem>
                  </ForestSelect>
                </div>
                
                <div>
                  <h5 className="mb-2 text-xs text-muted-foreground">Disabled State</h5>
                  <ForestSelect 
                    label="Select Option" 
                    placeholder="This select is disabled"
                    disabled
                  >
                    <ForestSelectItem value="option1">Option 1</ForestSelectItem>
                    <ForestSelectItem value="option2">Option 2</ForestSelectItem>
                  </ForestSelect>
                </div>
                
                <div>
                  <h5 className="mb-2 text-xs text-muted-foreground">Error State</h5>
                  <ForestSelect
                    label="Plant Type"
                    placeholder="Select a plant type"
                    error="This field is required"
                  >
                    <ForestSelectItem value="tree">Tree</ForestSelectItem>
                    <ForestSelectItem value="shrub">Shrub</ForestSelectItem>
                    <ForestSelectItem value="grass">Grass</ForestSelectItem>
                    <ForestSelectItem value="flower">Flower</ForestSelectItem>
                  </ForestSelect>
                </div>
              </div>
            </div>
          </div>

          {/* Checkbox */}
          <div className="space-y-2">
            <h4>Checkbox</h4>
            <div className="flex items-center space-x-2">
              <Checkbox id="terms" checked={checked} onCheckedChange={setChecked} className="text-[14px]" />
              <Label htmlFor="terms">Accept terms and conditions</Label>
            </div>
          </div>

          {/* Radio Button */}
          <div className="space-y-2">
            <h4>Radio Button</h4>
            <RadioGroup defaultValue="option-one">
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="option-one" id="option-one" className="bg-[rgba(252,252,252,0)]" />
                <Label htmlFor="option-one">Evergreen</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="option-two" id="option-two" />
                <Label htmlFor="option-two">Deciduous</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="option-three" id="option-three" disabled />
                <Label htmlFor="option-three" className="text-muted-foreground">Disabled option</Label>
              </div>
            </RadioGroup>
          </div>

          {/* Switch */}
          <div className="space-y-2">
            <h4>Switch</h4>
            <div className="space-y-4">
              {/* Forest Switch with both labels inside */}
              <div className="flex items-center space-x-2">
                <ForestSwitch
                  id="forest-switch"
                  checked={switchOn}
                  onCheckedChange={setSwitchOn}
                  onText="ON"
                  offText="OFF"
                />
                <Label htmlFor="forest-switch">Forest Switch with both labels inside</Label>
              </div>
              
              {/* Forest Switch variants */}
              <div className="flex items-center space-x-4">
                <div className="flex flex-col items-center gap-2">
                  <ForestSwitch
                    id="forest-switch-on"
                    checked={true}
                    onText="ON"
                    offText="OFF"
                  />
                  <span className="text-xs text-muted-foreground">Always On</span>
                </div>
                
                <div className="flex flex-col items-center gap-2">
                  <ForestSwitch
                    id="forest-switch-off"
                    checked={false}
                    onText="ON" 
                    offText="OFF"
                  />
                  <span className="text-xs text-muted-foreground">Always Off</span>
                </div>
                
                <div className="flex flex-col items-center gap-2">
                  <ForestSwitch
                    id="forest-switch-disabled"
                    checked={switchOn}
                    disabled
                    onText="ON"
                    offText="OFF"
                  />
                  <span className="text-xs text-muted-foreground">Disabled</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Badges and Chips */}
      <div className="space-y-4">
        <h3>Badges & Chips</h3>
        <Separator />

        <div className="space-y-4">
          <div className="space-y-2">
            <h4>Badges</h4>
            <div className="flex flex-wrap gap-2">
              <Badge>Default</Badge>
              <Badge variant="secondary">Secondary</Badge>
              <Badge variant="outline">Outline</Badge>
              <Badge variant="destructive">Destructive</Badge>
            </div>
          </div>

          <div className="space-y-2">
            <h4>Interactive Chips</h4>
            <div className="space-y-6">
              <div className="space-y-2">
                <h5 className="text-sm text-muted-foreground">Single Chips</h5>
                <div className="flex flex-wrap gap-2">
                  <Chip 
                    label="Default" 
                    isSelected={selectedChip === 'default'}
                    onClick={() => setSelectedChip(selectedChip === 'default' ? null : 'default')}
                  />
                  <Chip 
                    label="With Icon" 
                    icon={<Store size={16} />}
                    isSelected={selectedChip === 'withIcon'}
                    onClick={() => setSelectedChip(selectedChip === 'withIcon' ? null : 'withIcon')}
                  />
                  <Chip 
                    label="No Check" 
                    showCheckmark={false}
                    isSelected={selectedChip === 'noCheck'}
                    onClick={() => setSelectedChip(selectedChip === 'noCheck' ? null : 'noCheck')}
                  />
                  <Chip 
                    label="Small"
                    size="sm"
                    isSelected={selectedChip === 'small'}
                    onClick={() => setSelectedChip(selectedChip === 'small' ? null : 'small')}
                  />
                  <Chip 
                    label="Large"
                    size="lg" 
                    isSelected={selectedChip === 'large'}
                    onClick={() => setSelectedChip(selectedChip === 'large' ? null : 'large')}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <h5 className="text-sm text-muted-foreground">Chip Group</h5>
                <ChipGroup
                  options={categoryOptions}
                  value={selectedCategory}
                  onChange={setSelectedCategory}
                  size="md"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Buttons */}
      <div className="space-y-4">
        <h3>Buttons</h3>
        <Separator />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <h4>Variants</h4>
            <div className="flex flex-wrap gap-2">
              <Button>Default</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="link">Link</Button>
              <Button variant="destructive">Destructive</Button>
            </div>
          </div>

          <div className="space-y-2">
            <h4>Sizes</h4>
            <div className="flex flex-wrap items-center gap-2">
              <Button size="sm">Small</Button>
              <Button>Default</Button>
              <Button size="lg">Large</Button>
              <Button size="icon" className="h-10 w-10">+</Button>
            </div>
          </div>
        </div>
      </div>

      {/* Cards */}
      <div className="space-y-4">
        <h3>Cards</h3>
        <Separator />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card>
            <CardHeader>
              <CardTitle>Card Title</CardTitle>
              <CardDescription>Card description text</CardDescription>
            </CardHeader>
            <CardContent>
              <p>Card content goes here. This is a simple card component.</p>
            </CardContent>
            <CardFooter className="flex justify-end">
              <Button variant="outline" className="mr-2">Cancel</Button>
              <Button>Submit</Button>
            </CardFooter>
          </Card>
        </div>
      </div>

      {/* Tabs */}
      <div className="space-y-4">
        <h3>Tabs</h3>
        <Separator />

        <Tabs defaultValue="trees">
          <TabsList>
            <TabsTrigger value="trees">Trees</TabsTrigger>
            <TabsTrigger value="plants">Plants</TabsTrigger>
            <TabsTrigger value="animals">Animals</TabsTrigger>
          </TabsList>
          <TabsContent value="trees" className="p-4 border rounded-lg mt-2">
            <h4>Forest Trees</h4>
            <p>Oak, Pine, Maple, and Birch are common forest trees.</p>
          </TabsContent>
          <TabsContent value="plants" className="p-4 border rounded-lg mt-2">
            <h4>Forest Plants</h4>
            <p>Ferns, mosses, and wildflowers are common forest plants.</p>
          </TabsContent>
          <TabsContent value="animals" className="p-4 border rounded-lg mt-2">
            <h4>Forest Animals</h4>
            <p>Deer, squirrels, and birds are common forest animals.</p>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};
