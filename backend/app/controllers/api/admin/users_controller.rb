module Api
  module Admin
    class UsersController < BaseController
      def index
        @users = User.ordered
      end

      def verify
        @user = User.find(params[:id])
        return render json: { error: "User is already verified" }, status: :unprocessable_content if @user.verified?

        @user.update!(verified_at: Time.current)
      end
    end
  end
end
