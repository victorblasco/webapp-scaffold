class Auth::PasswordChanger
  class InvalidCurrentPassword < StandardError; end

  attr_reader :user, :current_password, :new_password

  def initialize(user:, current_password:, new_password:)
    @user = user
    @current_password = current_password
    @new_password = new_password
  end

  def change!
    raise InvalidCurrentPassword unless user.authenticate(current_password)

    user.update!(password: new_password)
  end
end
