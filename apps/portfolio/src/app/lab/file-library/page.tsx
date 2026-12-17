import { FileLibrary } from "@/components/lab/file-library/file-library";
import { ExperimentPage, experimentMetadata } from "@/components/lab/experiment-page";
import { GridArtifacts } from "@/components/lab/remix/grid-artifacts";

export const metadata = experimentMetadata("file-library");

export default function FileLibraryPage() {
  return (
    <ExperimentPage slug="file-library" remix={<GridArtifacts />}>
      <section aria-labelledby="library-demo">
        <h2 id="library-demo" className="sr-only">File library demo</h2>
        <FileLibrary />
      </section>
    </ExperimentPage>
  );
}
