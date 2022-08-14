import { useState } from "react";
import Tag from ".";
import Container from "../container";

export default {
  Default: <Tag>Tag</Tag>,

  Removable: () => {
    const [tags, setTags] = useState(["One", "Two", "Three"]);

    return (
      <Container row>
        {tags.map((tag) => (
          <Tag
            id={tag}
            key={tag}
            onRemove={(id) => setTags(tags.filter((t) => t !== id))}
          >
            {tag}
          </Tag>
        ))}
      </Container>
    );
  },
};
