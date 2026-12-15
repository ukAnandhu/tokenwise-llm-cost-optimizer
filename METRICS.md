# Product metrics

> Draft framework; replace targets with measured results after testing with real users. Target length: 200–500 words.

## North Star metric
**Verified useful reports per month:** reports where a user completes the workload inputs, reaches the results page, and confirms that the assumptions are close enough to their real workload to be useful. This is more meaningful than daily active users for a tool that engineers may use only a few times per year.

## Input metrics
1. Workload completion rate: visitors who submit valid workload inputs divided by visitors who start.
2. Results usefulness rate: users who say the report reflects their workload divided by users who view results.
3. Qualified lead rate: users who opt in for a Meterline conversation divided by users whose verified potential savings exceed the qualification threshold.

## First instrumentation
Record anonymous page view, workload-started, workload-line-added, intake-success/failure, calculation-completed, report-shared, and lead-submitted events. Avoid logging raw prompts, email addresses or company details in analytics. Add consent and a clear privacy notice before production analytics.

## Direction-change signal
If users repeatedly abandon the form at token-count fields, prioritize CSV import or usage integrations. If users complete reports but reject the assumptions, prioritize price provenance and calibration rather than more acquisition. Set numeric thresholds after collecting a baseline cohort; do not invent performance claims in the assignment write-up.
