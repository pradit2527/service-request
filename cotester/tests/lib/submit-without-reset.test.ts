// @cotester-generated
// @cotester-version: 2

import { submitWithoutReset } from '../../../src/lib/submit-without-reset';
import * as mocks from '../../mocks/lib/submit-without-reset.mock';

// @testgen-sig:submitWithoutReset(action:(formData:FormData)=>void):(event:FormEvent<HTMLFormElement>)=>void
describe('submitWithoutReset', () => {
  test('handles valid (formdata: formdata) => void', () => {
    // Arrange
    const action =
      mocks.submitWithoutResetMocks['handles valid (formdata: formdata) => void'].action;

    // Act
    const result = submitWithoutReset(action as any);

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });

  test('handles minimal (formdata: formdata) => void', () => {
    // Arrange
    const action =
      mocks.submitWithoutResetMocks['handles minimal (formdata: formdata) => void'].action;

    // Act
    const result = submitWithoutReset(action as any);

    // Assert
    expect(result).toBeDefined();
    // expect(result).toEqual({ id: 1 });
  });
});
