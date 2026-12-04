# Dotfiles

- `install.py` inits submodules and symlinks the entries of its `links` map
  into `~`, asking before replacing anything. A new dotfile must be added to
  that map. `.zshrc` and `.gitconfig` hardcode `~/.dotfiles`.
- Submodules: `zsh/antidote` (zsh plugins listed in `zsh/plugins.txt`) and
  `.tmux/fingers`.
- Neovim requires 0.12 and the tree-sitter CLI. Plugins are managed by
  `vim.pack`; commit `nvim/nvim-pack-lock.json` with any plugin change.
- When a mapping changes in `nvim/init.lua`, update `nvim/CHEATSHEET.md` and
  run `make` in `nvim/` to regenerate `CHEATSHEET.pdf`.
- `libinput-gestures.conf` maps 4-finger horizontal swipes to tmux
  next/previous window. Prerequisites: `sudo apt install libinput-tools`,
  install https://github.com/bulletmark/libinput-gestures
  (`sudo ./libinput-gestures-setup install`), `sudo gpasswd -a $USER input`
  then log out/in, then `libinput-gestures-setup autostart start`.
  GNOME Shell reacts to any swipe with 3+ fingers, so the
  `gnome-shell/no-4finger-swipe@tonio` extension swallows 4-finger swipes
  and leaves 3-finger ones to GNOME (enable it in `enabled-extensions` of
  `org.gnome.shell`, then log out/in; bump `shell-version` in its `metadata.json` on GNOME upgrades).
