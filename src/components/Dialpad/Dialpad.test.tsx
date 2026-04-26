import { describe, it, expect } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Dialpad from './Dialpad'
import { renderWithProviders } from '@/test/test-utils'

describe('Dialpad', () => {
  it('renders all 12 keys', () => {
    renderWithProviders(<Dialpad />)
    const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#']
    keys.forEach((k) => expect(screen.getByLabelText(k)).toBeInTheDocument())
  })

  it('shows entered digits in the display', async () => {
    const user = userEvent.setup()
    renderWithProviders(<Dialpad />)
    await user.click(screen.getByLabelText('5'))
    await user.click(screen.getByLabelText('5'))
    await user.click(screen.getByLabelText('5'))
    expect(screen.getByTestId('dialpad-number').textContent).toBe('555')
  })

  it('backspace removes last digit', async () => {
    const user = userEvent.setup()
    renderWithProviders(<Dialpad />)
    await user.click(screen.getByLabelText('1'))
    await user.click(screen.getByLabelText('2'))
    await user.click(screen.getByLabelText('Backspace'))
    expect(screen.getByTestId('dialpad-number').textContent).toBe('1')
  })

  it('call button is disabled when number is empty', () => {
    renderWithProviders(<Dialpad />)
    expect(screen.getByTestId('call-button')).toBeDisabled()
  })

  it('call button is enabled after entering digits', async () => {
    const user = userEvent.setup()
    renderWithProviders(<Dialpad />)
    await user.click(screen.getByLabelText('9'))
    expect(screen.getByTestId('call-button')).not.toBeDisabled()
  })

  it('initiates a call on button press', async () => {
    const user = userEvent.setup()
    const { store } = renderWithProviders(<Dialpad />)
    await user.click(screen.getByLabelText('5'))
    await user.click(screen.getByLabelText('5'))
    await user.click(screen.getByTestId('call-button'))
    await waitFor(() => {
      expect(store.getState().activeCall.phase).toBe('calling')
    })
  })

  it('clears the display after calling', async () => {
    const user = userEvent.setup()
    renderWithProviders(<Dialpad />)
    await user.click(screen.getByLabelText('1'))
    expect(screen.getByTestId('dialpad-number').textContent).toBe('1')
    await user.click(screen.getByTestId('call-button'))
    await waitFor(() => {
      expect(screen.getByTestId('dialpad-number').textContent).toBe('Enter number')
    })
  })
})
