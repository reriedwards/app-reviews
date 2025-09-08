import { Suspense } from "react";
import "./app.css";
import Page from "./components/page/Page";

import { ReviewContextProvider } from "./context/reviewContext";
import { ErrorBoundary } from "./components/error/ErrorBoundary";
import PageFilters from "./components/page/PageFilters";
import PageHeader from "./components/page/PageHeader";
import ReviewList from "./components/review/ReviewList";

export default function Home() {
  return (
    <Page>
      <ReviewContextProvider>
        <Suspense>
          <PageHeader />
          <PageFilters />
          <ErrorBoundary>
            <ReviewList />
          </ErrorBoundary>
        </Suspense>
      </ReviewContextProvider>
    </Page>
  );
}
