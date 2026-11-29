import { render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Confirm, Draft, Pending } from "@/components/review/markers";
import { FlowDiagram } from "@/components/mdx/flow-diagram";

afterEach(() => {
  vi.unstubAllEnvs();
});

function productionMode() {
  vi.stubEnv("NODE_ENV", "production");
  vi.stubEnv("CONTENT_PREVIEW", "");
}

describe("review markers in preview", () => {
  it("shows open questions, drafts and facts to confirm", () => {
    render(
      <>
        <Pending>What drove the improvement?</Pending>
        <Draft>
          <p>Drafted wording</p>
        </Draft>
        <p>
          Built for <Confirm note="Client name">a large bank</Confirm>.
        </p>
      </>,
    );
    expect(screen.getByRole("complementary", { name: "Open question" })).toHaveTextContent(
      "What drove the improvement?",
    );
    expect(screen.getByRole("region", { name: "Draft wording" })).toHaveTextContent("Drafted wording");
    expect(screen.getByText(/To confirm: Client name/)).toBeInTheDocument();
  });
});

describe("review markers in production", () => {
  it("removes open questions and drafts, and keeps confirmed text plain", () => {
    productionMode();
    const { container } = render(
      <>
        <Pending>Hidden question</Pending>
        <Draft>
          <p>Hidden draft</p>
        </Draft>
        <p>
          Built for <Confirm>a large bank</Confirm>.
        </p>
      </>,
    );
    expect(screen.queryByText("Hidden question")).not.toBeInTheDocument();
    expect(screen.queryByText("Hidden draft")).not.toBeInTheDocument();
    expect(container).toHaveTextContent("Built for a large bank.");
    expect(container).not.toHaveTextContent(/to confirm|TBC/i);
  });
});

describe("FlowDiagram", () => {
  const lanes = [
    { label: "Client", nodes: [{ label: "ChatGPT" }] },
    { label: "Server", nodes: [{ label: "MCP server" }, { label: "Next.js", pending: true }] },
  ];

  it("renders every lane as accessible text and labels itself as an illustration", () => {
    render(<FlowDiagram title="Flow" description="ChatGPT calls an MCP server." lanes={lanes} />);
    expect(screen.getByRole("figure", { name: "Flow" })).toBeInTheDocument();
    expect(screen.getByText("MCP server")).toBeInTheDocument();
    expect(screen.getByText(/Conceptual illustration/)).toBeInTheDocument();
  });

  it("omits unconfirmed nodes when pending content is hidden", () => {
    render(<FlowDiagram title="Flow" description="d" lanes={lanes} showPending={false} />);
    expect(screen.queryByText("Next.js")).not.toBeInTheDocument();
  });
});
