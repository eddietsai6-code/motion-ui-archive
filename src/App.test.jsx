import { render, screen } from '@testing-library/react';
import { within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App.jsx';

describe('App', () => {
  it('renders the archive headline', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: /记录\s*动效/ })).toBeInTheDocument();
  });

  it('renders the visual shell navigation and status band', () => {
    render(<App />);
    expect(screen.getByRole('navigation', { name: /主导航/ })).toBeInTheDocument();
    const status = screen.getByRole('contentinfo', { name: /档案状态/ });
    expect(status).toBeInTheDocument();
    expect(within(status).getByText('素材记录')).toBeInTheDocument();
    expect(within(status).getAllByText('10')).toHaveLength(2);
    expect(within(status).getByText('11')).toBeInTheDocument();
  });

  it('filters patterns by search input', async () => {
    const user = userEvent.setup();

    render(<App />);

    await user.type(screen.getByPlaceholderText(/首屏、悬停、React/), '弹窗');

    expect(screen.getByText('聚焦详情弹窗')).toBeInTheDocument();
    expect(screen.queryByText('磁吸行动按钮')).not.toBeInTheDocument();
    expect(screen.getByText('筛到 1 个模式')).toBeInTheDocument();
  });

  it('filters patterns by category and selected tags', async () => {
    const user = userEvent.setup();

    render(<App />);

    await user.click(screen.getByRole('button', { name: '首屏' }));
    expect(screen.getByText('分层标题首屏')).toBeInTheDocument();
    expect(screen.queryByText('磁吸行动按钮')).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: '3D' }));
    expect(screen.getByText('分层标题首屏')).toBeInTheDocument();
    expect(screen.getByText('筛到 1 个模式')).toBeInTheDocument();
  });

  it('resets active filters', async () => {
    const user = userEvent.setup();

    render(<App />);

    await user.type(screen.getByPlaceholderText(/首屏、悬停、React/), '弹窗');
    await user.click(screen.getByRole('button', { name: /重置筛选/ }));

    expect(screen.getByText('磁吸行动按钮')).toBeInTheDocument();
    expect(screen.getByText('筛到 10 个模式')).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/首屏、悬停、React/)).toHaveValue('');
  });

  it('opens and closes the pattern detail modal', async () => {
    const user = userEvent.setup();

    render(<App />);

    await user.click(screen.getAllByRole('button', { name: /查看模式/ })[0]);

    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: '复用笔记' })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /关闭模式详情/ }));

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('closes the pattern detail modal with Escape', async () => {
    const user = userEvent.setup();

    render(<App />);

    await user.click(screen.getAllByRole('button', { name: /查看模式/ })[0]);
    await user.keyboard('{Escape}');

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('switches code snippet tabs', async () => {
    const user = userEvent.setup();

    render(<App />);

    await user.click(screen.getAllByRole('button', { name: /查看模式/ })[0]);
    await user.click(screen.getByRole('tab', { name: 'CSS' }));

    expect(screen.getByText(/magnetic-cta/)).toBeInTheDocument();
  });
});
