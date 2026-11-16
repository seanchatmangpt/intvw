import { useState } from "react";
import { VerticalContainer } from "./seancn/index.js";

/*
Input

Form
Prompt*
Put a donut next to the flour.
Image URL*
https://v3.fal.media/files/rabbit/rmgBxhwGYb2d3pl3x9sKf_output.png
Choose...
Hint: Drag and drop image files from your computer, images from web pages, paste from clipboard (Ctrl/Cmd+V), or provide a URL. Accepted file types: jpg, jpeg, png, webp, gif, avif


Additional Settings

Less
Seed
random

Guidance scale (CFG)
3.5

Sync Mode

Note: When sync_mode is true the media will be returned as a Base64 URI and the output data won't be available in the request history.

Num Images
1

Output Format

jpeg
Safety Tolerance
API only

2
This property is only available through API calls.

Enhance Prompt

Aspect Ratio

Select the Aspect Ratio
Reset
Sign in to run
 */

export default function App() {
  const [data, setData] = useState([
    {
      id: 1234,
      name: "example",
      basicSettings: {
        resolution: {
          type: "range",
          label: "Resolution",
          default: 5,
          min: 0,
          max: 10,
        },
        aspectRatio: {
          type: "select",
          default: "16x9",
          options: ["1x1", "4x3", "16x9"],
          label: "Aspect Ratio",
        },
      },

      advancedSettings: {
        add_metadata: {
          label: "Add Metadata?",
          type: "checkbox",
          default: true,
        },
        seed: {
          type: "number",
          default: 0,
          label: "Random Seed",
        },
      },
    },
    {
      id: 433,
      name: "sample",
      basicSettings: {
        quality: {
          type: "range",
          label: "Quality",
          default: 7,
          min: 1,
          max: 10,
        },
        format: {
          type: "select",
          default: "png",
          options: ["jpg", "png", "bmp"],
          label: "File Format",
        },
      },
    },
  ]);
  const [runValues, setRunValues] = useState({
    basicSettings: {},
    advancedSettings: {},
  });

  const onSubmit = (e) => {
    e.preventDefault();
    console.log("handleBasic", e, e.target.value);
  };

  return (
    <>
      <VerticalContainer>
        <form action={} onSubmit={(e) => onSubmit(e)}>
          {/*<Preview data={data} />*/}
          <OptionsList obj={data[0].basicSettings} />
          <OptionsList obj={data[0].advancedSettings} />
          <input type="submit" value="Submit" />
        </form>
      </VerticalContainer>
    </>
  );
}

function Preview({ data }) {
  const [resolution, setResolution] = useState(5);

  const handleResolution = (e) => {
    console.log("handleResolution", e.target.value);
  };
  return (
    <>
      <div>{JSON.stringify(data)}</div>
      <input
        type="range"
        value={resolution}
        onChange={(e) => handleResolution(e)}
      />
      {resolution}
    </>
  );
}

function OptionsList({ obj, handler }) {
  return (
    <>
      {Object.entries(obj).map((row, idx) => {
        const [key, value] = row;
        console.log(value);
        return (
          <div key={key}>
            {value.type === "select" ? (
              <select>
                {value.options.map((optionValue, idx) => (
                  <option key={idx} value={optionValue}>
                    {optionValue}
                  </option>
                ))}
              </select>
            ) : (
              <input type={value.type} />
            )}
          </div>
        );
      })}
    </>
  );
}
