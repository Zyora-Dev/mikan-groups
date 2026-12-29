/** A field people never see or reach. Scripts that fill in every input give
 *  themselves away, and their message goes to the spam list. */
export function FormTrap() {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] size-px overflow-hidden">
      <label>Leave this empty<input type="text" name="confirm_ref" tabIndex={-1} autoComplete="off" /></label>
    </div>
  );
}
